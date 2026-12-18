#!/usr/bin/env python3
"""Python runner and input validator for res-competitor-intelligence-dossier."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
  "id": "458",
  "slug": "res-competitor-intelligence-dossier",
  "title": "Ethical Competitive Intelligence Gathering and Strategic Positioning Maps",
  "description": "Builds structured, ethical competitive intelligence dossiers from public sources and translates findings into actionable positioning maps, moat assessments, and battlecards.",
  "category": "Research, Learning & Critical Thinking",
  "language": "en",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Focal Company & Product",
      "detail": "Your product, target ICP, pricing model, and core differentiators."
    },
    {
      "field": "Competitor Set",
      "detail": "3-7 direct, indirect, or substitute competitors to profile."
    },
    {
      "field": "Decision Context",
      "detail": "Intended use: product roadmap, sales enablement, pricing strategy, or board review."
    },
    {
      "field": "Key Comparison Dimensions",
      "detail": "Priority axes such as pricing, deployment speed, enterprise security, or ecosystem."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Define Competitive Tiering",
      "actions": [
        "Categorize competitors into Direct (same ICP & solution), Indirect (different approach, same job-to-be-done), and Substitutes (status quo/spreadsheets).",
        "Select 3-5 priority rivals for deep profiling."
      ]
    },
    {
      "stepTitle": "Collect Public Multi-Signal Intelligence",
      "actions": [
        "Gather product docs, changelogs, pricing pages, public filings, and press releases.",
        "Analyze public customer reviews (G2, TrustRadius, app stores) and open job postings to infer roadmap investments and pain points."
      ]
    },
    {
      "stepTitle": "Assess Moats, Economics, and Vulnerabilities",
      "actions": [
        "Evaluate each rival's moat type (network effects, switching costs, data advantage, distribution, brand).",
        "Identify structural vulnerabilities they cannot easily fix without cannibalizing existing revenue."
      ]
    },
    {
      "stepTitle": "Build Strategic Positioning Map",
      "actions": [
        "Plot competitors on 2x2 strategic axes that reflect genuine buyer trade-offs (not vanity metrics).",
        "Highlight underserved white-space quadrants and crowding risks."
      ]
    },
    {
      "stepTitle": "Synthesize Battlecards and Watchlist",
      "actions": [
        "Create concise win/loss battlecards: where we win, where they win, objection handling, and landmine questions.",
        "Set up ongoing monitoring triggers (pricing changes, key hires, major releases)."
      ]
    }
  ],
  "rules": [
    "Ethical Boundary Rule: Never misrepresent identity, induce breach of NDA, or scrape behind authenticated paywalls.",
    "Review Sample Rule: Require >= 15 recent customer reviews before generalizing a competitor's product weakness.",
    "Non-Vanity Axis Rule: Positioning maps must place at least one competitor in each quadrant or explain why a quadrant is empty."
  ],
  "pitfalls": [
    "Obsessing over feature-by-feature parity tables while ignoring distribution, pricing, and switching costs.",
    "Taking competitor marketing copy at face value without checking documentation or user reviews.",
    "Ignoring 'do nothing' or internal spreadsheets as the largest real-world competitor."
  ],
  "checklist": [
    "Ethical public-source dossier per priority competitor.",
    "2x2 strategic positioning map with white-space commentary.",
    "Sales and product battlecards with verified strengths, weaknesses, and landmine questions.",
    "Ongoing competitive signal monitoring checklist."
  ]
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
