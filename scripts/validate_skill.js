#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const SKILL_SPEC = {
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
};

function buildTemplate() {
  const tpl = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    tpl[item.field] = "";
  }
  return tpl;
}

function validateInput(payload) {
  const present = [];
  const missing = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const val = payload[item.field];
    if (val === undefined || val === null || String(val).trim() === "") missing.push(item.field);
    else present.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const score = total > 0 ? Math.round((present.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, readinessPercent: score, presentFields: present, missingFields: missing };
}

function renderFullPlaybook(payload) {
  const val = validateInput(payload || {});
  const out = [
    `# Playbook: [${SKILL_SPEC.id}] ${SKILL_SPEC.title}`,
    `Ready: ${val.ready} (${val.readinessPercent}%)`,
    "",
    "## Steps",
  ];
  SKILL_SPEC.workflowSteps.forEach((s, i) => {
    out.push(`${i + 1}. ${s.stepTitle}`);
    s.actions.forEach((a) => out.push(`   - ${a}`));
  });
  out.push("", "## Rules");
  SKILL_SPEC.rules.forEach((r) => out.push(`- ${r}`));
  return out.join("\n");
}

function main() {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const target = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(target, JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
    console.log("Created template:", target);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const result = validateInput(JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")));
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  if (args.includes("--checklist")) {
    SKILL_SPEC.checklist.forEach((item, i) => console.log(`${i + 1}. [ ] ${item}`));
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    requiredFields: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (require.main === module) {
  main();
}

module.exports = { SKILL_SPEC, buildTemplate, validateInput };
