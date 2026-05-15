#!/bin/bash
set -e

REPO_URL="https://github.com/ronaldsheaks/Pittsburgh-Planning-Story-Map.git"

git init
git branch -M main
git add .
git commit -m "Deploy Pittsburgh planning story map"
git remote remove origin 2>/dev/null || true
git remote add origin "$REPO_URL"
git push -u origin main

echo "Done. Then enable GitHub Pages: Settings > Pages > Deploy from branch > main > /root."
echo "Site URL: https://ronaldsheaks.github.io/Pittsburgh-Planning-Story-Map/"
