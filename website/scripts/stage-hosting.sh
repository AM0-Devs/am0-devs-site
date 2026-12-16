#!/bin/sh
set -eu

cd "$(dirname "$0")/.."
output=.firebase-public
rm -rf "$output"
mkdir "$output"
node scripts/build-site.mjs "$output"
cp brand.css style.css app-ads.txt "$output/"
cp -R brand "$output/"

for app in okulnet resvasyon sprout tiltmatch tiltmatch-premium tiltmatch-tournament blok-bulmaca last-hope am0-engine; do
  mkdir "$output/$app"
  cp "$app"/*.html "$output/$app/"
done
