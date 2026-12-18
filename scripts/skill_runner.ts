import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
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

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
