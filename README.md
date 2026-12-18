# Ethical Competitive Intelligence Gathering and Strategic Positioning Maps (Thu thập thông tin đối thủ có đạo đức và lập bản đồ định vị)

> **Category / Danh mục:** Research, Learning & Critical Thinking | **Repository:** `vbc-official/res-competitor-intelligence-dossier` | **License:** MIT

- **EN:** Builds structured, ethical competitive intelligence dossiers from public sources and translates findings into actionable positioning maps, moat assessments, and battlecards.
- **VI:** **Thu thập thông tin đối thủ có đạo đức và lập bản đồ định vị** - Xây dựng hồ sơ phân tích đối thủ cạnh tranh từ nguồn công khai hợp chuẩn để chuyển hóa thành bản đồ định vị, đánh giá lợi thế phòng thủ và tài liệu battlecard.

---

## 1. Overview & Core Capabilities / Tổng quan & Chức năng

This bilingual SEO skill equips AI agents and practitioners with a complete, repeatable execution workflow for **Ethical Competitive Intelligence Gathering and Strategic Positioning Maps** (**Thu thập thông tin đối thủ có đạo đức và lập bản đồ định vị**):
1. **Input Schema Enforcement / Kiểm tra đầu vào:** Validates 4 required input fields before execution begins.
2. **Structured 5-Step Workflow / Quy trình 5 bước chuẩn:** Guides execution from discovery and standards checks through final deliverable generation.
3. **Guardrails & Quality Gate / Kiểm soát chất lượng:** Enforces domain rules, highlights common failure modes, and provides a 4-item verification checklist.

## 2. When to Use & Sample Prompts / Khi nào sử dụng & Câu lệnh mẫu

- Entering a crowded market or refreshing product positioning and sales battlecards.
- Evaluating a competitor's recent pricing shift, funding round, or product launch.
- Identifying underserved white-space segments where incumbents are structurally weak.

**Sample Prompts (EN / VI):**
- *"Use `res-competitor-intelligence-dossier` to execute Ethical Competitive Intelligence Gathering and Strategic Positioning Maps for my current project."*
- *"Áp dụng skill `res-competitor-intelligence-dossier` (Thu thập thông tin đối thủ có đạo đức và lập bản đồ định vị) cho dự án hiện tại và xuất checklist nghiệm thu."*
- *"Generate the required input template and verification checklist for Ethical Competitive Intelligence Gathering and Strategic Positioning Maps."*

## 3. Core Principles & Standards / Nguyên tắc & Tiêu chuẩn

- Strictly Ethical Sourcing: Use only public, lawful sources (filings, pricing pages, job postings, customer reviews, patents, changelogs); never use deception or confidential leaks.
- Evidence Over Hearsay: Distinguish verified capabilities and pricing from marketing claims and sales rumors.
- Strategic Asymmetry: Focus on where competitors are structurally constrained (legacy tech, channel conflict, margin model), not just feature checklists.

## 4. Required Inputs / Dữ liệu đầu vào

| Input Field | Requirement & Format |
| :--- | :--- |
| **Focal Company & Product** | Your product, target ICP, pricing model, and core differentiators. |
| **Competitor Set** | 3-7 direct, indirect, or substitute competitors to profile. |
| **Decision Context** | Intended use: product roadmap, sales enablement, pricing strategy, or board review. |
| **Key Comparison Dimensions** | Priority axes such as pricing, deployment speed, enterprise security, or ecosystem. |

**Sample JSON Payload (`input.json`):**
```json
{
  "Focal Company & Product": "<Your product, target ICP, pricing model, and cor>",
  "Competitor Set": "<3-7 direct, indirect, or substitute competitors >",
  "Decision Context": "<Intended use: product roadmap, sales enablement,>",
  "Key Comparison Dimensions": "<Priority axes such as pricing, deployment speed,>"
}
```

## 5. Step-by-Step Workflow / Quy trình thực hiện từng bước

### Step 1: Define Competitive Tiering
  - Categorize competitors into Direct (same ICP & solution), Indirect (different approach, same job-to-be-done), and Substitutes (status quo/spreadsheets).
  - Select 3-5 priority rivals for deep profiling.

### Step 2: Collect Public Multi-Signal Intelligence
  - Gather product docs, changelogs, pricing pages, public filings, and press releases.
  - Analyze public customer reviews (G2, TrustRadius, app stores) and open job postings to infer roadmap investments and pain points.

### Step 3: Assess Moats, Economics, and Vulnerabilities
  - Evaluate each rival's moat type (network effects, switching costs, data advantage, distribution, brand).
  - Identify structural vulnerabilities they cannot easily fix without cannibalizing existing revenue.

### Step 4: Build Strategic Positioning Map
  - Plot competitors on 2x2 strategic axes that reflect genuine buyer trade-offs (not vanity metrics).
  - Highlight underserved white-space quadrants and crowding risks.

### Step 5: Synthesize Battlecards and Watchlist
  - Create concise win/loss battlecards: where we win, where they win, objection handling, and landmine questions.
  - Set up ongoing monitoring triggers (pricing changes, key hires, major releases).

## 6. Rules, Formulas & Guardrails / Quy tắc & Định mức kiểm soát

- Ethical Boundary Rule: Never misrepresent identity, induce breach of NDA, or scrape behind authenticated paywalls.
- Review Sample Rule: Require >= 15 recent customer reviews before generalizing a competitor's product weakness.
- Non-Vanity Axis Rule: Positioning maps must place at least one competitor in each quadrant or explain why a quadrant is empty.

## 7. Common Pitfalls & Verification Checklist / Lỗi thường gặp & Checklist nghiệm thu

### Common Pitfalls to Avoid
- [!] Obsessing over feature-by-feature parity tables while ignoring distribution, pricing, and switching costs.
- [!] Taking competitor marketing copy at face value without checking documentation or user reviews.
- [!] Ignoring 'do nothing' or internal spreadsheets as the largest real-world competitor.

### Verification Checklist
- [ ] Ethical public-source dossier per priority competitor.
- [ ] 2x2 strategic positioning map with white-space commentary.
- [ ] Sales and product battlecards with verified strengths, weaknesses, and landmine questions.
- [ ] Ongoing competitive signal monitoring checklist.

## 8. Installation & Repository Layout / Hướng dẫn Cài đặt & Cấu trúc Kho

### Quick Install / Cài đặt nhanh
```bash
git clone https://github.com/vbc-official/res-competitor-intelligence-dossier.git
```

- **Antigravity Plugin:** Copy this repository into `%USERPROFILE%\.gemini\config\plugins\res-competitor-intelligence-dossier` (Windows) or `~/.gemini/config/plugins/res-competitor-intelligence-dossier` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** Copy `skills/res-competitor-intelligence-dossier/` into `.agents/skills/res-competitor-intelligence-dossier` or `.claude/skills/res-competitor-intelligence-dossier`.

### Repository Layout / Cấu trúc tệp
```text
res-competitor-intelligence-dossier/
├── SKILL.md                              # Bilingual EN/VI agent instruction specification
├── skills/res-competitor-intelligence-dossier/SKILL.md         # Plugin-compatible skill path
├── plugin.json                           # Antigravity plugin manifest
├── README.md                             # Bilingual EN/VI user & SEO guide
└── assets/icon.svg
```

## License / Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
