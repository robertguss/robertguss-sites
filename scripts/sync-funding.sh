#!/usr/bin/env bash
set -euo pipefail

FUNDING_CONTENT=$'github: [robertguss]\ncustom: ["https://robertguss.com/sponsors"]\n'

REPOS=(
  "robertguss/rain"
  "robertguss/mist"
  "robertguss/drain"
  "robertguss/raindb"
  "robertguss/rainkv"
  "robertguss/mo"
  "robertguss/dana"
  "robertguss/trusted-ts"
  "robertguss/keel"
  "robertguss/recon"
  "robertguss/codeknife"
  "robertguss/mirage"
  "robertguss/homebrew-tap"
)

command -v gh >/dev/null 2>&1 || { echo "gh CLI required" >&2; exit 2; }

for repo in "${REPOS[@]}"; do
  branch="$(gh api "repos/$repo" --jq '.default_branch' 2>/dev/null || true)"
  if [[ -z "$branch" ]]; then
    echo "SKIP $repo (unable to read repo)"
    continue
  fi
  if gh api "repos/$repo/contents/.github/FUNDING.yml?ref=$branch" >/dev/null 2>&1; then
    echo "OK   $repo (already present)"
    continue
  fi
  b64="$(printf '%s' "$FUNDING_CONTENT" | base64 | tr -d '\n')"
  if gh api -X PUT "repos/$repo/contents/.github/FUNDING.yml" \
    -f "message=chore: add GitHub Sponsors FUNDING.yml" \
    -f "content=$b64" \
    -f "branch=$branch" >/dev/null 2>&1; then
    echo "ADD  $repo (.github/FUNDING.yml pushed to $branch)"
  else
    echo "FAIL $repo"
  fi
done
