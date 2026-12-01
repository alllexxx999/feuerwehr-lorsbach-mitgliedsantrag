#!/bin/bash
# ============================================================
# Build-Skript: erzeugt GitHub-Version und Server-Version
# Verwendung:
#   chmod +x build.sh
#   ./build.sh
#
# Ergebnis:
#   dist/github/   → für GitHub Pages (main-Branch)
#   dist/server/   → als ZIP für Server-Upload
# ============================================================

set -e

ASSETS="feuerwehr_helm_aexte.png wappen_hofheim_bw.png wappen_feuerwehr_lorsbach_hd_transparent.png"

echo "🔨 Erstelle Build-Verzeichnisse ..."
rm -rf dist
mkdir -p dist/github dist/server

# ---------- GITHUB-VERSION ----------
echo "📄 Generiere GitHub-Version (DEPLOY_TARGET='github') ..."
sed "s/const DEPLOY_TARGET  = '[^']*'/const DEPLOY_TARGET  = 'github'/" index.html > dist/github/index.html
for f in $ASSETS; do
  [ -f "$f" ] && cp "$f" dist/github/
done
echo "   → dist/github/ bereit"

# ---------- SERVER-VERSION ----------
echo "📄 Generiere Server-Version (DEPLOY_TARGET='server') ..."
sed "s/const DEPLOY_TARGET  = '[^']*'/const DEPLOY_TARGET  = 'server'/" index.html > dist/server/index.html
cp send-mail.php dist/server/
cp test-mail.php dist/server/
for f in $ASSETS; do
  [ -f "$f" ] && cp "$f" dist/server/
done
echo "   → dist/server/ bereit"

# ---------- SERVER-ZIP ----------
echo "📦 Erstelle Server-ZIP ..."
(cd dist && zip -r ../ff-lorsbach-server.zip server/)
echo "   → ff-lorsbach-server.zip erstellt"

# ---------- GITHUB PAGES DEPLOYMENT ----------
echo ""
echo "🚀 Für GitHub Pages: Folgende Befehle ausführen:"
echo "   git checkout main"
echo "   cp dist/github/index.html index.html"
echo "   git add index.html"
echo "   git commit -m 'Deploy GitHub Pages version'"
echo "   git push origin main"
echo "   git checkout -"
echo ""
echo "✅ Build abgeschlossen!"
