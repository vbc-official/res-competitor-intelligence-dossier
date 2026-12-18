#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="458"
SKILL_SLUG="res-competitor-intelligence-dossier"
REPO_URL="https://github.com/vbc-official/res-competitor-intelligence-dossier.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Focal Company & Product" "Your product, target ICP, pricing model, and core differentiators."
  printf '  - %s: %s\n' "Competitor Set" "3-7 direct, indirect, or substitute competitors to profile."
  printf '  - %s: %s\n' "Decision Context" "Intended use: product roadmap, sales enablement, pricing strategy, or board review."
  printf '  - %s: %s\n' "Key Comparison Dimensions" "Priority axes such as pricing, deployment speed, enterprise security, or ecosystem."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Ethical public-source dossier per priority competitor."
  printf '%s\n' "2. [ ] 2x2 strategic positioning map with white-space commentary."
  printf '%s\n' "3. [ ] Sales and product battlecards with verified strengths, weaknesses, and landmine questions."
  printf '%s\n' "4. [ ] Ongoing competitive signal monitoring checklist."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
