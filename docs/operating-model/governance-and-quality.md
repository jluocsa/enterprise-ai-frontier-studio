---
title: 02 · Governance, Evidence & Adoption Signals
description: Evidence tagging standards, automated verification gates, dual-agent ARB review controls, and outcome-focused adoption signals.
---

# 02 · Governance, Evidence & Adoption Signals

<PageBrief
  stepLabel="OPERATING MODEL · 02"
  readTime="3 min read"
  problem="Architecture documentation loses trust when opinions blur into product SLAs, sample code goes untested, or sensitive identifiers slip into shared pages."
  takeaway="Every page enforces 4 explicit source tags ([M], [Arch], [Agree], [Validate]) and passes automated local verification (npm run verify) plus 3-gate architecture review."
  csaUse="Verify every product specification directly against linked Microsoft Learn pages while treating [Agree] thresholds as recommended SLO baselines."
/>

High-trust architecture guidance requires strict separation between **verified platform specifications**, **reference design patterns**, and **proposed operational thresholds**—paired with automated CI verification and outcome tracking.

<div class="arch-diagram">
  <svg viewBox="0 0 760 150" role="img" aria-labelledby="gov-title gov-desc" font-family="Segoe UI, Inter, -apple-system, sans-serif">
    <title id="gov-title">Four-Tier Evidence and Three-Gate Governance Flow</title>
    <desc id="gov-desc">Shows Draft Contribution tagged with [M], [Arch], [Agree], and [Validate] passing Gate 1 Automated Sanitization and Verification, Gate 2 Architecture Review Board Check, and Gate 3 IP Prior-Art Clearance to publish as a Production-Ready Reference Asset.</desc>
    <defs><marker id="gov-arr" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8Z" fill="#0f766e"/></marker></defs>
    <rect x="8" y="18" width="136" height="92" rx="6" fill="#edf3fb" stroke="#5b87b2" stroke-width="1.4"/>
    <text x="16" y="37" font-size="9.2" font-weight="700" fill="#183e62">1. Tagged Draft</text>
    <text x="16" y="53" font-size="8.2" fill="#334e68">[M] Learn facts vs.</text>
    <text x="16" y="66" font-size="8.2" fill="#334e68">[Arch] patterns &amp;</text>
    <text x="16" y="79" font-size="8.2" fill="#334e68">[Agree] target SLOs</text>
    <text x="16" y="98" font-size="7.8" font-weight="700" fill="#1d4ed8">[Source Discipline]</text>
    <path d="M144 64 H162" stroke="#0f766e" stroke-width="1.7" marker-end="url(#gov-arr)"/>
    <rect x="166" y="18" width="134" height="92" rx="6" fill="#edf3fb" stroke="#5b87b2" stroke-width="1.4"/>
    <text x="174" y="37" font-size="9.2" font-weight="700" fill="#183e62">2. Gate 1: Verify</text>
    <text x="174" y="53" font-size="8.2" fill="#334e68">Sanitization, Python</text>
    <text x="174" y="66" font-size="8.2" fill="#334e68">CLIs, Studio tests,</text>
    <text x="174" y="79" font-size="8.2" fill="#334e68">KQL, XML &amp; links</text>
    <text x="174" y="98" font-size="7.8" font-weight="700" fill="#1d4ed8">[npm run verify]</text>
    <path d="M300 64 H318" stroke="#0f766e" stroke-width="1.7" marker-end="url(#gov-arr)"/>
    <rect x="322" y="18" width="134" height="92" rx="6" fill="#edf3fb" stroke="#5b87b2" stroke-width="1.4"/>
    <text x="330" y="37" font-size="9.2" font-weight="700" fill="#183e62">3. Gate 2: ARB</text>
    <text x="330" y="53" font-size="8.2" fill="#334e68">Independent review</text>
    <text x="330" y="66" font-size="8.2" fill="#334e68">checks Learn links,</text>
    <text x="330" y="79" font-size="8.2" fill="#334e68">math &amp; guardrails</text>
    <text x="330" y="98" font-size="7.8" font-weight="700" fill="#1d4ed8">[Read-Only Critic]</text>
    <path d="M456 64 H474" stroke="#0f766e" stroke-width="1.7" marker-end="url(#gov-arr)"/>
    <rect x="478" y="18" width="130" height="92" rx="6" fill="#fff7eb" stroke="#d97706" stroke-width="1.4"/>
    <text x="486" y="37" font-size="9.2" font-weight="700" fill="#92400e">4. Gate 3: IP Screen</text>
    <text x="486" y="53" font-size="8.2" fill="#334e68">Holds active patent</text>
    <text x="486" y="66" font-size="8.2" fill="#334e68">disclosures prior to</text>
    <text x="486" y="79" font-size="8.2" fill="#334e68">any public commit</text>
    <text x="486" y="98" font-size="7.8" font-weight="700" fill="#b45309">[Prior-Art Safe]</text>
    <path d="M608 64 H626" stroke="#0f766e" stroke-width="1.7" marker-end="url(#gov-arr)"/>
    <rect x="630" y="18" width="122" height="92" rx="6" fill="#eaf4f5" stroke="#0f766e" stroke-width="1.5"/>
    <text x="638" y="37" font-size="9.2" font-weight="700" fill="#115e59">5. Trusted Asset</text>
    <text x="638" y="53" font-size="8.2" fill="#334e68">Verified timestamp,</text>
    <text x="638" y="66" font-size="8.2" fill="#334e68">zero telemetry &amp;</text>
    <text x="638" y="79" font-size="8.2" fill="#334e68">reusable MIT kits</text>
    <text x="638" y="98" font-size="7.8" font-weight="700" fill="#0f766e">[Production-Ready]</text>
    <text x="10" y="136" font-size="8.4" fill="#526c80">Automated verification + read-only architecture review keeps every playbook accurate, sanitized, and safe to reuse.</text>
  </svg>
</div>

## 1. Four-Tier Evidence Discipline

Every technical claim, table, and code block across this hub uses four explicit tags:

| Tag | Meaning | Verification Requirement |
| :--- | :--- | :--- |
| <span class="ev-badge ev-m">[M]</span> **Microsoft Learn Verified** | Published Azure OpenAI in Microsoft Foundry Models or OpenAI platform specification (e.g., PTU-M breakpoint boundaries, `12h` cache-write billing date, `reasoning.context` defaults, normalized token weights). | Must cite an authoritative URL on the playbook's `Sources` page with an explicit `Last verified` date. |
| <span class="ev-badge ev-arch">[Arch]</span> **Reference Architecture Pattern** | Recommended reference architecture pattern for enterprise runtimes, context assembly, APIM failover, or CI/CD quality pipelines. | Must document trade-offs, preconditions, and do/avoid boundaries. |
| <span class="ev-badge ev-agree">[Agree]</span> **Recommended Gate SLO** | Proposed release threshold (e.g., `&ge;80%` repeat cache hit rate, `&ge;60%` cached input share, `&ge;10:1` read/write ratio). | Presented transparently as a recommended target for release sign-off—never disguised as a hard platform limit. |
| <span class="ev-badge ev-val">[Validate]</span> **Subscription Empirical Check** | Behavior that depends on regional rollout state, quota tier, or endpoint configuration. | Paired with a reproducible probe (e.g., the 2-pass cache hit probe or regional quota check). Never references unpublished roadmaps. |

## 2. Three-Gate Pre-Publication Verification

Every release in this repository runs a deterministic local and review-gated pipeline (`npm run verify` plus the privilege-separated reviewer specification in `.github/agents/hub-arb-reviewer.agent.md`):

1. **Automated Verification & Sanitization (`npm run verify`):**
   - `scripts/check-sanitized.mjs` scans source files (plus optional gitignored local denylists in `.sanitize-local.txt`) to block customer identifiers, internal email addresses, restricted banners, and raw Azure subscription GUIDs.
   - `npm run check:kits` executes all 4 MIT Python CLI self-tests (`pcr_lint.py`, `agent_release_gate.py`, `bcp_snapshot_gate.py`, `data_readiness_gate.py`) and KQL workbook regression tests (`scripts/check-kql-kits.test.mjs`).
   - `npm run check:studio`, `npm run docs:build`, `npm run check:links`, and `npm run check:apim` validate all 6 Vue Decision Studio calculators, Pacific verification timestamps, internal site links, and 24 APIM XML contract mutations.
2. **Independent Architecture Review (ARB Gate):** Every change is reviewed against live Microsoft Learn citations, exact formula parity across calculators and prose, and zero regressions before merge. (Enterprise teams adopting this repository internally can optionally add `.github/CODEOWNERS` and `.github/pull_request_template.md` using the [64-point cutover checklists](/papers/migration-readiness-checklist).)
3. **IP & Prior-Art Clearance:** Confirmation that published content synthesizes public platform capabilities + reusable architectural patterns and never discloses confidential client artifacts or un-cleared invention disclosures.

## 3. Provenance & Maintainer Accountability

- **Explicit Metadata Headers:** Every playbook chapter and white paper surfaces its track, validation category, verification standard, maintainers, and `Last verified` Pacific timestamp via `<PlaybookMeta />`.
- **Zero-Telemetry Static Delivery:** The live documentation and 6 browser-native Decision Studio calculators run strictly client-side with zero backend API calls and zero third-party analytics trackers.
- **Reusable Open-Source Licensing:** Architecture prose and diagrams are licensed under **CC BY 4.0**, while all 8 executable engineering kits (`docs/public/kits/`) and `action.yml` are licensed under **MIT** for direct drop-in adoption.

## 4. Outcome-Oriented Adoption Metrics (What We Measure—and What We Don't)

::: warning Outcome Metrics Over Vanity Traffic
Page views, generic downloads, and social impressions do **not** prove architectural impact. Track adoption through concrete delivery and engineering outcomes.
:::

| Outcome Metric | What High-Impact Reuse Looks Like |
| :--- | :--- |
| **1. Architecture Design Sessions (ADS) Accelerated** | Count of architecture reviews where the playbook's decision matrices (`Scope × Volatility` prefix order, PTU calculator, APIM spillover) compressed design sign-off from weeks to a single working session. |
| **2. Pre-Cutover Regressions Prevented** | Count of model migrations (`gpt-4.x` / `o3-mini` &rarr; `gpt-5.6` / `gpt-6` / `gpt-6.1` / `gpt-6.2`) where `PCR001–006` linting or the 2-pass DeepEval / KQL gate caught `0%` cache hits or PTU under-sizing *before* production cutover. |
| **3. Repeatable Readiness Engagements Scoped** | Number of structured 2–3 week production readiness engagements scoped directly from the [Repeatable Delivery Blueprint](/operating-model/delivery-scoping). |
| **4. Independent Team Reuse** | Number of platform engineering and architecture teams adopting the MIT Python CLIs, APIM XML policy, KQL workbooks, or Decision Studio calculators across independent workloads. |
| **5. Upstream Product & Learn Contributions** | Count of engineering briefs actioned or Azure Architecture Center / Microsoft Learn documentation improvements contributed back upstream. |
