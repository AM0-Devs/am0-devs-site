#!/bin/sh
set -eu

usage() {
  printf '%s\n' 'Kullanım: sh scripts/publish.sh <pages-entry|github-org> [--push]' >&2
  exit 2
}

case "$#" in 1|2) ;; *) usage ;; esac
target=$1
mode=${2-}
case "$mode" in ''|--push) ;; *) usage ;; esac

case "$target" in
  pages-entry) repository=am0-devs.github.io ;;
  github-org) repository=.github ;;
  *) usage ;;
esac

cd "$(dirname "$0")/.."
if [ -n "$(git status --porcelain)" ]; then
  printf '%s\n' 'Yayın kontrolünden önce çalışma dizinindeki değişiklikleri commit edin.' >&2
  exit 1
fi

if [ "$target" = pages-entry ]; then
  cmp website/app-ads.txt pages-entry/app-ads.txt || {
    printf '%s\n' 'İki yayındaki app-ads.txt içeriği eşleşmeli.' >&2
    exit 1
  }
fi

remote="https://github.com/AM0-Devs/$repository.git"
revision=$(git subtree split --quiet --prefix="$target" HEAD)
remote_head=$(git ls-remote --exit-code "$remote" refs/heads/main)
published=${remote_head%%[[:space:]]*}
if ! git cat-file -e "$published^{commit}" 2>/dev/null; then
  git fetch --quiet --no-tags --no-write-fetch-head "$remote" "$published"
fi

if [ "$published" = "$revision" ]; then
  printf '%s zaten güncel.\n' "$repository"
  exit 0
fi

if ! git merge-base --is-ancestor "$published" "$revision"; then
  printf '%s/main yayından önce monorepoya alınmalı. README dosyasındaki yayın adımlarına bakın.\n' "$repository" >&2
  exit 1
fi

printf '%s/main için değişiklikler:\n' "$repository"
git diff --stat "$published" "$revision"

if [ "$mode" = --push ]; then
  git push "$remote" "$revision:refs/heads/main"
fi
