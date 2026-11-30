#!/usr/bin/env bash
set -euo pipefail

# Idempotently ensures .github/FUNDING.yml exists on all flagship and high-star
# repositories. Safe to re-run once dirty local working trees are committed.

FUNDING_CONTENT=$'github: [robertguss]\ncustom: ["https://robertguss.com/sponsors"]\n'

REPOS=(
  "robertguss/mo"
  "robertguss/modb"
  "robertguss/mobrowse"
  "robertguss/vellum"
  "robertguss/arvo"
  "robertguss/motet"
  "robertguss/mosh"
  "robertguss/dana"
  "robertguss/trusted-ts"
  "robertguss/recon"
  "robertguss/codeknife"
  "robertguss/keel-stack"
  "robertguss/runkeel"
  "robertguss/fetchkeel"
  "robertguss/dapkeel"
  "robertguss/datakeel"
  "robertguss/loadkeel"
  "robertguss/sqlkeel"
  "robertguss/statkeel"
  "robertguss/mapkeel"
  "robertguss/pgkeel"
  "robertguss/litekeel"
  "robertguss/maskkeel"
  "robertguss/sheetkeel"
  "robertguss/auditkeel"
  "robertguss/scorekeel"
  "robertguss/driftkeel"
  "robertguss/evalkeel"
  "robertguss/textkeel"
  "robertguss/feakeel"
  "robertguss/homebrew-tap"
  "robertguss/Astro-Theme-Creek"
  "robertguss/claude-code-toolkit"
  "robertguss/bmad_automated"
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
