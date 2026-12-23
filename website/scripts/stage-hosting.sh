#!/bin/sh
set -eu

# Yayın klasörünü (.firebase-public) kurar: Firebase Hosting ve gh-pages yalnız bu klasörü yayımlar.
# Buraya yalnız sitenin sunduğu dosyalar girer; kaynak (scripts/, styles/), notlar (*.md) ve ayar dosyaları girmez.
cd "$(dirname "$0")/.."
output=.firebase-public
rm -rf "$output"
mkdir "$output"
node scripts/build-site.mjs "$output"
cp brand.css style.css app-ads.txt "$output/"

# brand/: yalnız bilinen varlık türleri (betik, görsel, yazı tipi ve lisansı). Yedek, taslak ya da gizli dosya
# klasörde unutulsa da yayına gitmez.
find brand -type f ! -name '.*' \( -name '*.js' -o -name '*.css' -o -name '*.svg' -o -name '*.png' -o -name '*.jpg' -o -name '*.webp' -o -name '*.woff2' -o -path 'brand/*/OFL-*.txt' -o -path 'brand/languages/LICENSE' \) | while IFS= read -r file; do
  mkdir -p "$output/$(dirname "$file")"
  cp "$file" "$output/$file"
done

for app in okulnet optik-net resvasyon solma sprout tiltmatch tiltmatch-premium tiltmatch-tournament blok-bulmaca block-splash last-hope am0-engine; do
  mkdir "$output/$app"
  cp "$app"/*.html "$output/$app/"
done

# firebase.json'daki Content-Security-Policy satır içi betiklere yalnız karmasıyla izin verir. Sayfalardaki satır içi
# betik değiştiyse (scripts/ui.mjs: themeScript) karma da güncellenmeli; yoksa tarayıcı betiği çalıştırmaz.
node -e '
const fs = require("node:fs"), path = require("node:path"), crypto = require("node:crypto");
const [output, config] = process.argv.slice(1);
const policy = fs.readFileSync(config, "utf8");
const missing = new Set();
for (const file of fs.readdirSync(output, { recursive: true })) {
  if (!file.endsWith(".html")) continue;
  for (const [, attrs, code] of fs.readFileSync(path.join(output, file), "utf8").matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/g)) {
    if (/\ssrc=/.test(attrs)) continue;
    const hash = "sha256-" + crypto.createHash("sha256").update(code).digest("base64");
    if (!policy.includes(hash)) missing.add(hash);
  }
}
if (missing.size) {
  console.error("firebase.json CSP script-src içinde eksik satır içi betik karması:\n  " + [...missing].map((hash) => `\u0027${hash}\u0027`).join("\n  "));
  process.exit(1);
}' "$output" firebase.json
