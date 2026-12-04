#!/bin/sh
set -eu

cd "$(dirname "$0")/.."
output=.firebase-public
rm -rf "$output"
mkdir "$output"
cp index.html site.css style.css sprout.png app-ads.txt "$output/"

for app in okulnet resvasyon sprout tiltmatch-premium tiltmatch-tournament; do
  mkdir "$output/$app"
  cp "$app"/*.html "$output/$app/"
done
