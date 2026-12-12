<div align="center">

<a href="https://jluocsa.github.io/enterprise-ai-frontier-studio/">
  <img src="./docs/public/og-card.png" alt="Enterprise AI Frontier Studio — Field Architecture Incubation & CSA Workbench for Microsoft Foundry: ADS Sizing Calculators, Cross-Service Cutover Blueprints & MIT CI Gates" width="100%" />
</a>

# Enterprise AI Frontier Studio

### Field Architecture Incubation &amp; CSA Workbench for Microsoft Foundry: ADS Sizing Calculators, Cross-Service Cutover Blueprints &amp; MIT CI Gates

[![Live Site](https://img.shields.io/badge/Live_Site-jluocsa.github.io-0078D4?style=for-the-badge&logo=microsoftazure&logoColor=white)](https://jluocsa.github.io/enterprise-ai-frontier-studio/)
[![Decision Studio](https://img.shields.io/badge/Decision_Studio-6_Live_Simulators-0284C7?style=for-the-badge)](https://jluocsa.github.io/enterprise-ai-frontier-studio/studio/)
[![Blueprints](https://img.shields.io/badge/Blueprints-5_Tracks_%C2%B7_39_Chapters-0F766E?style=for-the-badge)](https://jluocsa.github.io/enterprise-ai-frontier-studio/playbooks/)
[![Reference Architectures](https://img.shields.io/badge/Architectures-4_Enterprise_Topologies-7C3AED?style=for-the-badge)](https://jluocsa.github.io/enterprise-ai-frontier-studio/architectures/)
[![MIT Kits & Gates](https://img.shields.io/badge/MIT_Kits-8_Kits_%C2%B7_64_Gates-D97706?style=for-the-badge)](https://jluocsa.github.io/enterprise-ai-frontier-studio/papers/engineering-kits)

[![GitHub Release](https://img.shields.io/github/v/release/jluocsa/enterprise-ai-frontier-studio?style=flat-square&color=0078D4)](https://github.com/jluocsa/enterprise-ai-frontier-studio/releases)
[![Last Commit](https://img.shields.io/github/last-commit/jluocsa/enterprise-ai-frontier-studio?style=flat-square&color=7C3AED)](https://github.com/jluocsa/enterprise-ai-frontier-studio/commits/main)
[![License: MIT & CC BY 4.0](https://img.shields.io/badge/License-MIT_%2F_CC_BY_4.0-1D4ED8?style=flat-square)](./LICENSE)

</div>

> **Direct Entry:** [**6-Tool Decision Studio**](https://jluocsa.github.io/enterprise-ai-frontier-studio/studio/) &middot; [**Reference Architectures**](https://jluocsa.github.io/enterprise-ai-frontier-studio/architectures/) &middot; [**5 Production Blueprints (39 Ch)**](https://jluocsa.github.io/enterprise-ai-frontier-studio/playbooks/) &middot; [**8 MIT Release Kits &amp; 64 Gates**](https://jluocsa.github.io/enterprise-ai-frontier-studio/papers/engineering-kits)

**Enterprise AI Frontier Studio** is an open-source **field architecture incubation and peer-learning workbench** for Microsoft Foundry—combining browser-only ADS sizing calculators, cross-service cutover blueprints, and offline MIT CI/CD release gates grounded in public [Microsoft Learn](https://learn.microsoft.com/en-us/azure/foundry/) specifications. Emerging cross-service patterns are prototyped, modeled, and shared here for CSA peer learning before mature guidance graduates upstream to Microsoft Learn and Azure Architecture Center. Every claim separates published `[M]` Learn specs from `[Arch]` reference patterns, `[Agree]` target SLOs, and `[Validate]` subscription checks.

> **5-Minute Entry Point:** Don't try to read all 39 chapters—start with the [**PTU & Spillover Simulator**](https://jluocsa.github.io/enterprise-ai-frontier-studio/studio/#ptu) and [**Blueprint 01 (Prompt Caching & PTU Economics)**](https://jluocsa.github.io/enterprise-ai-frontier-studio/playbooks/prompt-caching/start/01-executive-thesis).

### How This Studio Complements Microsoft Learn &amp; Azure Architecture Center

> **Positioning:** Microsoft Learn is the authoritative single-service specification (`[M]`) and Azure Architecture Center provides broad, evergreen reference architectures. This studio **never duplicates or forks official Microsoft docs**—it operates as a **field architecture incubation and peer-learning layer** (interactive sizing calculators, multi-service failure seams, regulated profiles, and offline MIT CI gates), and follows an **Upstream De-Duplication Rule**: when a cross-service pattern matures and lands in Learn or AAC, this site links straight back as `[M]` and retains only the last-mile tools.

| Surface | Role &amp; Cadence | Concrete Deliverables | Relationship |
| :--- | :--- | :--- | :--- |
| **[Microsoft Learn](https://learn.microsoft.com/en-us/azure/foundry/)** | Authoritative single-service API &amp; feature specification | Parameter syntax, token thresholds, limits, quotas &amp; pricing tables (e.g., [Prompt Caching](https://learn.microsoft.com/en-us/azure/foundry/openai/how-to/prompt-caching)) | **System of record** (cited via `[M]` links) |
| **[Azure Architecture Center (AAC)](https://learn.microsoft.com/en-us/azure/architecture/)** | Evergreen reference architectures &amp; WAF / CAF guidance | Broad conceptual diagrams, decision trees &amp; service-choice guides (e.g., [Multi-Backend AI Gateway](https://learn.microsoft.com/en-us/azure/architecture/ai-ml/guide/azure-openai-gateway-multi-backend)) | **Upstream graduation target** (mature patterns graduate to Learn/AAC PRs) |
| **This Studio (`enterprise-ai-frontier-studio`)** | Field architecture incubation, peer learning &amp; offline workbench | Interactive PTU/APIM/BCP/Sandbox/Data simulators, `Pos 1–6` prefix patterns, GPT-5.6 PTU-M/Standard APIM spillover seam, regulated ethical-wall profiles, 4 MIT Python CLIs, APIM XML &amp; 3 KQL starters | **Complementary incubation &amp; last-mile tools** Learn &amp; AAC intentionally do not publish |

### Honest Verification Status (What Is vs. Isn't Tested)

| Area | Status &amp; Verification Boundary |
| :--- | :--- |
| **4 Python CI CLIs + 6 Browser Calculators** | **Automated offline tests (`npm run verify`)** — zero-dependency CLI `--self-test` suites and 41 Node unit tests covering formulas, validation, and edge cases. |
| **APIM XML Policy + 3 KQL Workbooks** | **Static / syntax checks only** — verified locally via `check:apim` and `check:kits`; **not** runtime-tested against a live APIM instance or live Log Analytics workspace in CI. |
| **5 Blueprints &amp; 4 Reference Topologies** | **Architectural design reference (no Bicep/Terraform IaC in this repo)** — Blueprints 01, 02 &amp; 04 build on Learn/AAC patterns plus sanitized enterprise migration/agent work and companion repos; Blueprints 03 &amp; 05 are cross-service syntheses. Verify `[Validate]` probes in your target Azure subscription before cutover. |

### Companion Trilogy: Architecture &rarr; Economics &rarr; Deployable Code

Three active repositories positioned as a single cohesive ladder from **Architecture &rarr; Economics &rarr; Deployable Code**:

| Role | Repository | Positioning One-Liner | Primary Audience | Unique Differentiator (Zero Overlap) |
| :--- | :--- | :--- | :--- | :--- |
| **1. Flagship Workbench (Start Here)** | [`enterprise-ai-frontier-studio`](https://github.com/jluocsa/enterprise-ai-frontier-studio) ([Live](https://jluocsa.github.io/enterprise-ai-frontier-studio/)) | **Field Architecture Incubation &amp; CSA Workbench for Microsoft Foundry** | CSAs, Enterprise Architects, ARB/CTO/CISO Leads (L200–L400) | Full 5-layer blueprints (39 ch), 4 topologies, 6-tool Decision Studio, Gate 0 triage, 8 MIT CI/KQL kits (`ARG001–009`, `DRG001–007`, `PCR`, `BCP`) |
| **2. Economics Deep-Dive (FinOps + ADRs)** | [`azure-llm-inference-economics`](https://github.com/jluocsa/azure-llm-inference-economics) ([Live](https://jluocsa.github.io/azure-llm-inference-economics/)) | **Microsoft Foundry Prompt Caching, Two-Regime PTU Sizing &amp; FinOps ADR Kit** | FinOps Leads, Capacity Planners, Model-Migration Teams (`gpt-4.x` &rarr; `gpt-5.6/6.x`) | Dedicated 9-model (`GPT-5.6`–`6.2`) PTU + TTL `C(k)` simulator, copy-ready `ADR-001` &amp; ADR template, lightweight `pcr-lint`-only GitHub Action |
| **3. Deployable Code Lab (Gateway IaC)** | [`heterogeneous-model-routing`](https://github.com/jluocsa/heterogeneous-model-routing) ([Live](https://jluocsa.github.io/heterogeneous-model-routing/)) | **Spec-Driven Multi-Model APIM AI Gateway: Bicep IaC, Generated Policy &amp; Local Failover Lab** | Platform, APIM &amp; Gateway Engineers (L300–L400) | Runnable `infra/main.bicep` + `Deploy-Lab.ps1`, `routes.json` &rarr; `policy.xml` + `openapi.json`, zero-spend local HTTP/SSE `429` simulator (40 Python + 8 PS tests) |

| **`2.56×` PTU Spike Avoided** | **`71%` Seasonal TCO Saved** | **`<15s` Multi-Region Failover RTO** | **`64` Automated CI &amp; OTel Gates** |
| :--- | :--- | :--- | :--- |
| Modeled on 100 RPM · 10K in / 500 out (`170` PTUs @ 80% hit vs. `435` PTUs @ 0% hit) on GPT-5.6 / 6 / 6.1 / 6.2 | Steady PTU-M baseline + APIM `Retry-After` spillover to Standard PAYG across `4×` 2-month filing cliffs | Cold-cache surge budgeting + paired Data Zone / Regional stamp Game-Day verification (target SLO) | 8 zero-dependency MIT files (4 Python CLIs, 1 APIM XML policy, 3 KQL workbooks) &amp; reusable Action `@v1` |

---

## Enterprise Reference Architectures

Four sanitized Microsoft Foundry reference topologies distilled from large regulated enterprise workloads—composing the blueprints, browser calculators, and CI gates ([**Inspect Full Architectures →**](https://jluocsa.github.io/enterprise-ai-frontier-studio/architectures/)):

| # | Enterprise Topology | Production Failure Mode Prevented | Reference Workload Impact | Live Tool &amp; Blueprint |
| :-: | :--- | :--- | :--- | :--- |
| **01** | **Regulated Financial &amp; Assurance AI** | Cross-engagement KV cache leaks, `2.56×` PTU migration spikes &amp; `4×` seasonal filing-cliff `429` storms | `2.56×` lower peak PTUs (100 RPM model) &middot; `71%` seasonal TCO saved | [PTU Simulator](https://jluocsa.github.io/enterprise-ai-frontier-studio/studio/#ptu) &middot; [Ethical-Wall Profile](https://jluocsa.github.io/enterprise-ai-frontier-studio/playbooks/prompt-caching/profiles/regulated-multi-engagement) |
| **02** | **3-Tier MicroVM Agentic RAG Platform** | Tenant bleed from in-process tool execution, buffered SSE stalls, ungrounded citations &amp; flaky LLM-only CI | Per-session microVM isolation &middot; `≥95%` citation precision gate | [Sandbox &amp; Eval Builder](https://jluocsa.github.io/enterprise-ai-frontier-studio/studio/#agent-eval) &middot; [Blueprint 04](https://jluocsa.github.io/enterprise-ai-frontier-studio/playbooks/agentic-rag-evals/02-sandboxed-agent-harness) |
| **03** | **Sovereign Multi-Region Foundry BCP** | Secondary-region meltdowns from `0%`-warm cold KV caches (`2×+` TPM surge) &amp; drifted model snapshots | `<15s` APIM gateway failover target &middot; `0` snapshot drift gate | [BCP Surge Advisor](https://jluocsa.github.io/enterprise-ai-frontier-studio/studio/#bcp) &middot; [Blueprint 03](https://jluocsa.github.io/enterprise-ai-frontier-studio/playbooks/multi-region-bcp/01-executive-thesis) |
| **04** | **Unified Fabric–Foundry AI Data Plane** | Hallucinated KPI math from flat vector dumps, stripped Purview labels &amp; stale 24h ACL crawlers | `≤5m` regulated ACL revocation target &middot; `100%` label inheritance gate | [AI Data Advisor](https://jluocsa.github.io/enterprise-ai-frontier-studio/studio/#data-strategy) &middot; [Blueprint 05](https://jluocsa.github.io/enterprise-ai-frontier-studio/playbooks/ai-data-strategy/01-executive-thesis) |

---

## Executable Engineering Proof: Zero-Dependency MIT CI Gates

Every architectural standard in this platform is enforced by 8 runnable, zero-dependency MIT files (4 Python CLIs, 1 APIM XML policy, and 3 Log Analytics KQL workbooks) ([**Preview &amp; Download All 8 Kits →**](https://jluocsa.github.io/enterprise-ai-frontier-studio/papers/engineering-kits)).

Sample real output from `pcr_lint.py` catching four production KV-cache regressions before PR merge:

```text
$ python docs/public/kits/pcr_lint.py ./src
src/agent_node.py:6: [PCR003] json.dumps(tool_schema) lacks sort_keys=True; key-order drift breaks Pos 1-4 prefix caching.
src/agent_node.py:7: [PCR001] prompt_cache_key interpolates high-cardinality identifier (f'agent-{user_id}'); shard by hash(thread_id) % N instead.
src/agent_node.py:7: [PCR005] prompt_cache_retention is deprecated on GPT-5.6+; use prompt_cache_options={'ttl': '30m'|'12h'}.
src/agent_node.py:5: [PCR002] Live timestamp/UUID detected near system/developer prompt; keep Pos 1-3 100% static.

FAILED: 4 scan integrity or prompt-caching readiness issue(s) detected.
```

### Drop-In GitHub Action (`jluocsa/enterprise-ai-frontier-studio@v1`)

Run `pcr-lint` (`PCR000–PCR006`), `agent-release` (`ARG001–ARG009`), `bcp-snapshot`, or `data-readiness` (`DRG001–DRG007`) directly in GitHub Actions with inline PR annotations and Markdown job summaries:

```yaml
- name: Enforce Azure AI Prompt Caching Readiness (PCR000-PCR006)
  uses: jluocsa/enterprise-ai-frontier-studio@v1
  with:
    gate: pcr-lint
    paths: ./src

- name: Verify AI Data-Plane Readiness (DRG001-DRG007)
  uses: jluocsa/enterprise-ai-frontier-studio@v1
  with:
    gate: data-readiness
    paths: ./artifacts/data-snapshot.json
    contract: ./artifacts/data-readiness-contract.json
```

---

## Full-Stack Architecture &amp; Decision Studio Walkthrough (5:47 · 1080p HD)

<a href="https://jluocsa.github.io/enterprise-ai-frontier-studio/#studio-film" title="Watch the 5:47 Full-Stack Architecture Walkthrough with Voiceover & Synchronized Captions">
  <img src="./docs/public/video/readme-video-card.png" alt="Watch the 5:47 Enterprise AI Frontier Studio Architecture Walkthrough (1080p HD with Voiceover, Score & Synchronized Captions)" width="100%" />
</a>

> **▶ Watch Online with Sound:** [**Play 1:18 Overview Trailer**](https://jluocsa.github.io/enterprise-ai-frontier-studio/#trailer) &middot; [**Play 1:38 Autonomous Agent Demo**](https://jluocsa.github.io/enterprise-ai-frontier-studio/#autonomous-demo) &middot; [**Play 2:02 Tri-Store Data Security Demo**](https://jluocsa.github.io/enterprise-ai-frontier-studio/#data-security-demo) &middot; [**Play 5:47 Full Walkthrough**](https://jluocsa.github.io/enterprise-ai-frontier-studio/#full-walkthrough) &middot; [**Download 2:02 Data Security MP4**](https://jluocsa.github.io/enterprise-ai-frontier-studio/video/enterprise-ai-frontier-studio-data-security-demo.mp4?v=1)
>
> **Zero-Cost CLI Proofs:** Run `npm run demo:autonomous` (dual-agent tamper + PR receipts) or `npm run demo:data-security` (real `data_readiness_gate.py` Exit 1 → Exit 0 → Exit 2 tri-store proof) locally in 15 seconds.

---

## Five Production Blueprints &amp; 6-Tool Interactive Decision Studio

| Module | Scope | Direct Link |
| :--- | :--- | :--- |
| **Blueprint 01 · Prompt Caching &amp; PTU Economics** | 15 chapters + Regulated Ethical-Wall Profile (`GPT-5.6 / 6 / 6.1 / 6.2`, `Pos 1–6`, `>15 RPM` sharding, `C1–C15`) | [Open Blueprint 01](https://jluocsa.github.io/enterprise-ai-frontier-studio/playbooks/prompt-caching/start/01-executive-thesis) |
| **Blueprint 02 · Multi-Backend APIM AI Gateway** | 6 chapters (Managed Identity, `Retry-After` spillover, SKU rewrites, unbuffered SSE, FinOps OTel, `G1–G12`) | [Open Blueprint 02](https://jluocsa.github.io/enterprise-ai-frontier-studio/playbooks/apim-gateway/01-executive-thesis) |
| **Blueprint 03 · Multi-Region Foundry BCP &amp; DR** | 6 chapters (Global/Data-Zone/Regional residency, cold-cache surge math, Cosmos/Search stamps, `B1–B12`) | [Open Blueprint 03](https://jluocsa.github.io/enterprise-ai-frontier-studio/playbooks/multi-region-bcp/01-executive-thesis) |
| **Blueprint 04 · Sandboxed Agentic RAG &amp; Evals** | 6 chapters (ACA Dynamic Sessions, AG-UI SSE, Foundry IQ MCP, deterministic contracts, `gen_ai.*` OTel, `A1–A12`) | [Open Blueprint 04](https://jluocsa.github.io/enterprise-ai-frontier-studio/playbooks/agentic-rag-evals/01-executive-thesis) |
| **Blueprint 05 · AI Data Strategy &amp; Governance** | 6 chapters (Fabric / OneLake &amp; Fabric IQ, Purview DSPM, `≤5m` ACL tombstoning, Cosmos DiskANN+RRF, `D1–D12`) | [Open Blueprint 05](https://jluocsa.github.io/enterprise-ai-frontier-studio/playbooks/ai-data-strategy/01-executive-thesis) |
| **6-Tool Interactive Decision Studio** | Zero-backend browser simulators: PTU/TCO, APIM XML, BCP Surge, ACA Sandbox/Eval, Data Strategy &amp; 30-Min Triage | [Launch Studio](https://jluocsa.github.io/enterprise-ai-frontier-studio/studio/) |
| **White Papers &amp; 64 Checklists** | Print-ready executive blueprints (`@media print`) + copy-paste PR cutover checklists (`C/G/B/A/D`) | [Open Papers &amp; Kits](https://jluocsa.github.io/enterprise-ai-frontier-studio/papers/) |

---

## Repository Architecture &amp; Local Verification

```text
enterprise-ai-frontier-studio/
├─ docs/
│  ├─ architectures/                   # 4 Enterprise Reference Architectures & Dual-Agent Loop
│  ├─ studio/                          # 6-Tool Interactive Browser Decision Studio (zero backend)
│  ├─ playbooks/                       # 5 Full-Stack Microsoft Foundry Blueprints (39 chapters + Profile)
│  ├─ papers/                          # Print-ready Executive White Papers, 8 MIT Kits & 64 Checklists
│  ├─ .vitepress/theme/components/     # Vue 3 Simulators, Architectures & Design System
│  └─ public/
│     ├─ og-card.png                   # 1200x630 OpenGraph card
│     ├─ kits/                         # 8 runnable MIT files (4 Python CLIs, APIM XML & 3 KQL gates)
│     └─ video/                        # 1080p studio film MP4, WebM, poster PNG & WebVTT captions
├─ scripts/
│  ├─ build-marketing-cards.mjs        # Headless Chromium renderer for OG & video studio cards
│  ├─ check-sanitized.mjs              # Automated confidentiality, GUID & leak verification gate
│  ├─ check-links.py / check-apim-xml.py / check-studio-*.test.mjs
│  ├─ pr-agent-review.mjs              # Automated PR ARB reviewer, github-actions[bot] approver & squash-merger
│  ├─ ship-pr.mjs                      # One-command branch + PR helper (`npm run ship`)
│  └─ deploy-gh-pages.mjs              # Verified static site publisher to GitHub Pages
├─ action.yml                          # Reusable GitHub Action wrapping all 4 Python MIT gates
├─ CHANGELOG.md / CITATION.cff / LICENSE (MIT) / LICENSE-DOCS (CC BY 4.0)
└─ .github/
   ├─ agents/                          # Privilege-separated Author + Read-Only ARB Critic specs
   └─ workflows/                       # PR verify/ARB-approve/merge, auto-deploy Pages & scheduled loop
```

```bash
npm install
npm run verify        # Sanitization + Kit CLI tests + 41 Studio unit tests + Build + Links + APIM XML
npm run check:daemon  # Agent daemon, tamper-guard, PR reviewer & ship helper self-tests
npm run docs:dev      # Launch local VitePress dev server
npm run ship -- "feat(scope): short summary" --watch   # Branch -> PR -> ARB Review -> Approve -> Merge -> Pages
```

---

## Licensing &amp; Disclaimer

- **Code, CLI Release Gates, APIM XML Policies, KQL Workbooks &amp; GitHub Action:** [MIT License](./LICENSE)
- **Architecture Blueprints, Diagrams &amp; White Papers:** [CC BY 4.0](./LICENSE-DOCS)
- **Disclaimer:** Reference architecture platform grounded in public [Microsoft Learn](https://learn.microsoft.com/en-us/azure/foundry/) documentation. Independent architectural engineering work; not official Microsoft product documentation or contractual SLA guidance.
