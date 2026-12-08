#!/bin/sh
set -eu

cd "$(dirname "$0")/.."
[ -z "$(git status --porcelain)" ] || {
  printf '%s\n' 'Yayımdan önce değişiklikleri commit edin.' >&2
  exit 1
}

source_commit=$(git rev-parse HEAD)
remote=https://github.com/AM0-Devs/am0-devs-site.git
remote_branch=refs/heads/gh-pages
remote_head=$(git ls-remote "$remote" "$remote_branch")
parent=${remote_head%%[[:space:]]*}
git_dir=$(git rev-parse --absolute-git-dir)
publish_tmp=$(mktemp -d)
trap 'rm -rf "$publish_tmp"' EXIT
trap 'exit 1' HUP INT TERM

git archive "$source_commit" website > "$publish_tmp/source.tar"
tar -xf "$publish_tmp/source.tar" -C "$publish_tmp"
sh "$publish_tmp/website/scripts/stage-hosting.sh"
public="$publish_tmp/website/.firebase-public"
touch "$public/.nojekyll"
tree=$(cd "$public" && export GIT_INDEX_FILE="$publish_tmp/index" &&
  git --git-dir="$git_dir" --work-tree="$public" add -f -- . &&
  git --git-dir="$git_dir" write-tree)

if [ -n "$parent" ]; then
  if ! git cat-file -e "$parent^{commit}" 2>/dev/null; then
    git fetch --quiet --no-tags --no-write-fetch-head "$remote" "$parent"
  fi
  if [ "$(git rev-parse "$parent^{tree}")" = "$tree" ]; then
    printf '%s\n' 'GitHub Pages yayını zaten güncel.'
    exit 0
  fi
  set -- -p "$parent"
else
  set --
fi

revision=$(git commit-tree "$tree" "$@" -m "Publish AM0 Devs site from $source_commit")
git push "$remote" "$revision:$remote_branch"
