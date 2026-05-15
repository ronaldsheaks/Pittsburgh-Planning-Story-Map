const chapterCards = Array.from(document.querySelectorAll(".chapter-card"));
const activeHero = document.getElementById("activeHero");
const activeTitle = document.getElementById("activeTitle");
const activeNumber = document.getElementById("activeNumber");
const progressBar = document.getElementById("progressBar");
const topbar = document.querySelector(".topbar");

const appDataUrl = "data/storymap_narratives.json";

function updateProgress() {
  const doc = document.documentElement;
  const scrollTop = doc.scrollTop || document.body.scrollTop;
  const height = doc.scrollHeight - doc.clientHeight;
  const pct = height > 0 ? (scrollTop / height) * 100 : 0;
  progressBar.style.width = `${pct}%`;
  topbar.classList.toggle("scrolled", scrollTop > 48);
}

function setActiveChapter(card) {
  chapterCards.forEach(c => c.classList.toggle("active", c === card));
  const nextImage = card.dataset.image;
  if (!nextImage || activeHero.getAttribute("src") === nextImage) return;

  activeHero.classList.add("switching");
  setTimeout(() => {
    activeHero.src = nextImage;
    activeTitle.textContent = card.dataset.title;
    activeNumber.textContent = card.dataset.number;
    activeHero.onload = () => activeHero.classList.remove("switching");
  }, 160);
}

const observer = new IntersectionObserver((entries) => {
  const visible = entries
    .filter(entry => entry.isIntersecting)
    .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

  if (visible) setActiveChapter(visible.target);
}, {
  threshold: [0.25, 0.45, 0.65],
  rootMargin: "-15% 0px -30% 0px"
});

chapterCards.forEach(card => observer.observe(card));
window.addEventListener("scroll", updateProgress, { passive: true });
updateProgress();

function niceConceptName(name) {
  return name.replace("/", " / ").replace(/\b\w/g, char => char.toUpperCase());
}

function renderConceptBars(concepts) {
  const container = document.getElementById("conceptBars");
  if (!container) return;
  const max = Math.max(...concepts.map(d => d.document_count || d.total_count || 1));
  container.innerHTML = concepts.map((d, i) => {
    const value = d.document_count || d.total_count || 0;
    const width = Math.max(5, (value / max) * 100);
    return `
      <div class="bar-row" style="--i:${i}">
        <div class="bar-label">${niceConceptName(d.concept)}</div>
        <div class="bar-track"><div class="bar-fill" data-width="${width}"></div></div>
        <div class="bar-value">${value}</div>
      </div>
    `;
  }).join("");

  requestAnimationFrame(() => {
    container.querySelectorAll(".bar-fill").forEach(bar => {
      bar.style.width = `${bar.dataset.width}%`;
    });
  });
}

function renderCorrelations(correlations) {
  const container = document.getElementById("correlationList");
  if (!container) return;
  container.innerHTML = correlations.map(item => `
    <div class="correlation-item">
      <strong>${niceConceptName(item.concept_a)} + ${niceConceptName(item.concept_b)}</strong>
      <span>${item.co_document_count} shared docs</span>
    </div>
  `).join("");
}

function renderPhraseCloud(phrases) {
  const container = document.getElementById("phraseCloud");
  if (!container) return;
  const top = phrases.slice(0, 30);
  const max = Math.max(...top.map(p => p.total_count || 1));
  const min = Math.min(...top.map(p => p.total_count || 1));
  container.innerHTML = top.map((p, i) => {
    const normalized = (p.total_count - min) / Math.max(1, max - min);
    const size = 14 + normalized * 24;
    const opacity = 0.7 + normalized * 0.3;
    return `<span class="phrase" style="font-size:${size}px; opacity:${opacity}; order:${(i * 7) % 31}" title="${p.total_count} mentions across ${p.document_count} documents">${p.phrase}</span>`;
  }).join("");
}

async function loadData() {
  try {
    const response = await fetch(appDataUrl);
    const data = await response.json();
    renderConceptBars(data.conceptCounts || []);
    renderCorrelations(data.conceptCorrelations || []);
    renderPhraseCloud(data.phrases || []);
  } catch (error) {
    console.warn("Could not load story map data. If opening locally, use a simple local server for JSON fetch.", error);
    // Fallback preview data so the app still looks complete if opened directly from file://
    renderConceptBars([
      { concept: "zoning/land use", document_count: 65 },
      { concept: "mobility/access", document_count: 65 },
      { concept: "governance/process", document_count: 56 },
      { concept: "equity", document_count: 39 },
      { concept: "climate/resilience", document_count: 39 },
      { concept: "parks/open space", document_count: 35 },
      { concept: "public engagement", document_count: 34 },
      { concept: "cultural heritage", document_count: 33 }
    ]);
    renderCorrelations([
      { concept_a: "equity", concept_b: "climate/resilience", co_document_count: 34 },
      { concept_a: "zoning/land use", concept_b: "governance/process", co_document_count: 47 },
      { concept_a: "mobility/access", concept_b: "zoning/land use", co_document_count: 47 },
      { concept_a: "climate/resilience", concept_b: "energy", co_document_count: 27 }
    ]);
    renderPhraseCloud([
      { phrase: "public art", total_count: 410, document_count: 18 },
      { phrase: "open space", total_count: 208, document_count: 18 },
      { phrase: "zoning code", total_count: 86, document_count: 24 },
      { phrase: "complete streets", total_count: 58, document_count: 9 },
      { phrase: "stormwater management", total_count: 49, document_count: 13 },
      { phrase: "affordable housing", total_count: 43, document_count: 12 },
      { phrase: "public engagement", total_count: 41, document_count: 15 },
      { phrase: "neighborhood plan", total_count: 40, document_count: 10 },
      { phrase: "climate action", total_count: 37, document_count: 8 },
      { phrase: "historic preservation", total_count: 31, document_count: 8 }
    ]);
  }
}

document.querySelectorAll(".mini-button").forEach(button => {
  button.addEventListener("click", () => {
    const target = button.dataset.target;
    if (target === "phrases") {
      const phrases = Array.from(document.querySelectorAll(".phrase"));
      phrases.forEach((phrase, i) => {
        phrase.style.order = (Math.floor(Math.random() * 60) + i) % 60;
      });
    } else {
      const section = button.closest(".data-card");
      section.animate([
        { transform: "translateY(0)" },
        { transform: "translateY(-5px)" },
        { transform: "translateY(0)" }
      ], { duration: 450, easing: "cubic-bezier(.2,.7,.2,1)" });
    }
  });
});

loadData();
