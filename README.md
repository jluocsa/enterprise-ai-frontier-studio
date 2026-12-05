<div align="center">

<a href="https://jluocsa.github.io/enterprise-ai-frontier-studio/">
  <img src="./docs/public/og-card.png" alt="Enterprise AI Frontier Studio — Flagship Foundry Hub" width="100%" />
</a>

# Enterprise AI Frontier Studio — Flagship Foundry Hub

[![Live Platform](https://img.shields.io/badge/Live_Platform-jluocsa.github.io-0078D4?style=for-the-badge&logo=microsoftazure&logoColor=white)](https://jluocsa.github.io/enterprise-ai-frontier-studio/)
[![Decision Studio](https://img.shields.io/badge/Decision_Studio-6_Live_Simulators-0284C7?style=for-the-badge)](https://jluocsa.github.io/enterprise-ai-frontier-studio/studio/)
[![Blueprints](https://img.shields.io/badge/Blueprints-5_Tracks_%C2%B7_39_Chapters-0F766E?style=for-the-badge)](https://jluocsa.github.io/enterprise-ai-frontier-studio/playbooks/)
[![Architecture Radar](https://img.shields.io/badge/Architecture_Radar-2026_Edition-7C3AED?style=for-the-badge)](https://jluocsa.github.io/enterprise-ai-frontier-studio/radar/)
[![MIT Kits & Gates](https://img.shields.io/badge/MIT_Kits-7_Kits_%C2%B7_64_Gates-D97706?style=for-the-badge)](https://jluocsa.github.io/enterprise-ai-frontier-studio/papers/engineering-kits)

[![GitHub Release](https://img.shields.io/github/v/release/jluocsa/enterprise-ai-frontier-studio?style=flat-square&color=0078D4)](https://github.com/jluocsa/enterprise-ai-frontier-studio/releases)
[![Last Commit](https://img.shields.io/github/last-commit/jluocsa/enterprise-ai-frontier-studio?style=flat-square&color=7C3AED)](https://github.com/jluocsa/enterprise-ai-frontier-studio/commits/main)
[![License: MIT & CC BY 4.0](https://img.shields.io/badge/License-MIT_%2F_CC_BY_4.0-1D4ED8?style=flat-square)](./LICENSE)

</div>

> **Direct Entry:** [**6-Tool Decision Studio**](https://jluocsa.github.io/enterprise-ai-frontier-studio/studio/) &middot; [**Flagship Reference Architectures**](https://jluocsa.github.io/enterprise-ai-frontier-studio/architectures/) &middot; [**2026 Architecture Radar**](https://jluocsa.github.io/enterprise-ai-frontier-studio/radar/) &middot; [**5 Production Blueprints (39 Ch)**](https://jluocsa.github.io/enterprise-ai-frontier-studio/playbooks/) &middot; [**7 MIT Release Kits &amp; 64 Gates**](https://jluocsa.github.io/enterprise-ai-frontier-studio/papers/engineering-kits)

**Enterprise AI Frontier Studio — Flagship Foundry Hub** is a full-stack production architecture platform, interactive engineering decision studio, and automated CI/CD release-gate suite built for **mission-critical Microsoft Foundry &amp; Azure AI deployments** at flagship enterprise scale.

| **`2.56×` PTU Spike Eliminated** | **`71%` Peak-Season TCO Saved** | **`<15s` Multi-Region Failover RTO** | **`64` Automated CI &amp; OTel Gates** |
| :--- | :--- | :--- | :--- |
| Deterministic Pos 1–6 KV prefix caching + `>15 RPM` key sharding across GPT-5.6 / 6 / 6.1 | Steady PTU-M baseline + APIM `Retry-After` spillover to Standard PAYG during `4×` filing cliffs | Cold-cache surge budgeting + paired Data Zone / Regional stamp Game-Day verification | 7 zero-dependency MIT Python CLIs, APIM XML policy, 3 KQL workbooks &amp; reusable Action `@v1` |

---

## Flagship Enterprise Reference Architectures

Four sanitized, industry-grade Microsoft Foundry topologies composing this platform's blueprints, browser simulators, and release gates ([**Inspect Full Architectures →**](https://jluocsa.github.io/enterprise-ai-frontier-studio/architectures/)):

| # | Enterprise Topology | Production Failure Mode Prevented | Measured Outcome | Live Tool &amp; Blueprint |
| :-: | :--- | :--- | :--- | :--- |
| **01** | **Regulated Financial &amp; Assurance AI** | Cross-engagement KV cache leaks, `2.56×` PTU migration spikes &amp; `4×` seasonal filing-cliff `429` storms | `2.56×` lower peak PTUs &middot; `71%` seasonal TCO saved | [PTU Simulator](https://jluocsa.github.io/enterprise-ai-frontier-studio/studio/#ptu) &middot; [Ethical-Wall Profile](https://jluocsa.github.io/enterprise-ai-frontier-studio/playbooks/prompt-caching/profiles/regulated-multi-engagement) |
| **02** | **3-Tier MicroVM Agentic RAG Platform** | Tenant bleed from in-process tool execution, buffered SSE stalls, ungrounded citations &amp; flaky LLM-only CI | `100%` microVM isolation &middot; `≥95%` citation precision | [Sandbox &amp; Eval Builder](https://jluocsa.github.io/enterprise-ai-frontier-studio/studio/#agent-eval) &middot; [Blueprint 04](https://jluocsa.github.io/enterprise-ai-frontier-studio/playbooks/agentic-rag-evals/02-sandboxed-agent-harness) |
| **03** | **Sovereign Multi-Region Foundry BCP** | Secondary-region meltdowns from `0%`-warm cold KV caches (`2×+` TPM surge) &amp; drifted model snapshots | `<15s` APIM gateway failover &middot; `0` snapshot drift | [BCP Surge Advisor](https://jluocsa.github.io/enterprise-ai-frontier-studio/studio/#bcp) &middot; [Blueprint 03](https://jluocsa.github.io/enterprise-ai-frontier-studio/playbooks/multi-region-bcp/01-executive-thesis) |
| **04** | **Unified Fabric–Foundry AI Data Plane** | Hallucinated KPI math from flat vector dumps, stripped Purview labels &amp; stale 24h ACL crawlers | `≤5m` regulated ACL revocation &middot; `100%` label inheritance | [AI Data Advisor](https://jluocsa.github.io/enterprise-ai-frontier-studio/studio/#data-strategy) &middot; [Blueprint 05](https://jluocsa.github.io/enterprise-ai-frontier-studio/playbooks/ai-data-strategy/01-executive-thesis) |

---

## Executable Engineering Proof: Zero-Dependency MIT CI Gates

Every architectural standard in this platform is enforced by runnable, zero-dependency Python CLIs, production APIM XML, and Log Analytics KQL workbooks ([**Preview &amp; Download All 7 Kits →**](https://jluocsa.github.io/enterprise-ai-frontier-studio/papers/engineering-kits)).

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

Run `pcr-lint` (`PCR000–PCR006`), `agent-release` (`ARG001–ARG007`), `bcp-snapshot`, or `data-readiness` (`DRG001–DRG007`) directly in GitHub Actions with inline PR annotations and Markdown job summaries:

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

## 2026 Microsoft Foundry Architecture Radar

Clear **Adopt / Architect Carefully / Retire** decisions grounded in `[M]` Microsoft Learn specs and production telemetry ([**Open Interactive Radar →**](https://jluocsa.github.io/enterprise-ai-frontier-studio/radar/)):

| Ring | 2026 Production Standard | Legacy 2024–25 Pattern to Retire | Live Simulator &amp; Blueprint |
| :--- | :--- | :--- | :--- |
| **ADOPT NOW** | Pos 1–6 KV Prefix Engineering &amp; Two-Regime PTU Sizing (`GPT-5.6 / 6 / 6.1`) | Pos-1 timestamps, unsorted `tools[]` &amp; unsharded `>15 RPM` keys | [PTU Simulator](https://jluocsa.github.io/enterprise-ai-frontier-studio/studio/#ptu) &middot; [Blueprint 01](https://jluocsa.github.io/enterprise-ai-frontier-studio/playbooks/prompt-caching/start/01-executive-thesis) |
| **ADOPT NOW** | Managed-Identity APIM `Retry-After` Spillover &amp; Cold-Cache BCP (`<15s` RTO) | Direct SDK API keys, buffered SSE &amp; untested paper DR runbooks | [APIM &amp; BCP Builders](https://jluocsa.github.io/enterprise-ai-frontier-studio/studio/#apim) &middot; [Blueprints 02–03](https://jluocsa.github.io/enterprise-ai-frontier-studio/playbooks/apim-gateway/01-executive-thesis) |
| **ADOPT NOW** | 3-Tier ACA Dynamic Sessions MicroVMs + AG-UI SSE + Foundry IQ Citations | In-process untrusted tool execution inside shared web tiers | [Sandbox Builder](https://jluocsa.github.io/enterprise-ai-frontier-studio/studio/#agent-eval) &middot; [Blueprint 04](https://jluocsa.github.io/enterprise-ai-frontier-studio/playbooks/agentic-rag-evals/02-sandboxed-agent-harness) |
| **ADOPT NOW** | Tri-Store Grounding (**Fabric IQ · AI Search · Cosmos DiskANN+RRF**) + Purview DSPM | Flat vector dumps of BI tables &amp; 24-hour ACL re-crawl lag | [Data Strategy Advisor](https://jluocsa.github.io/enterprise-ai-frontier-studio/studio/#data-strategy) &middot; [Blueprint 05](https://jluocsa.github.io/enterprise-ai-frontier-studio/playbooks/ai-data-strategy/01-executive-thesis) |
| **ADOPT NOW** | Deterministic CI Acceptance Contracts (`ARG001–007`) + Multi-Turn Safety Suites | Flaky LLM-only vibe checks passing clean single-turn prompts | [Eval Builder](https://jluocsa.github.io/enterprise-ai-frontier-studio/studio/#agent-eval) &middot; [Eval Blueprint](https://jluocsa.github.io/enterprise-ai-frontier-studio/playbooks/agentic-rag-evals/04-deterministic-eval-contracts) |
| **ARCHITECT CAREFULLY** | Privilege-Separated Multi-Agent Critic Loops &amp; Bounded Autonomy | Unrestricted write-access agent swarms without independent critics | [Dual-Agent Governance](https://jluocsa.github.io/enterprise-ai-frontier-studio/architectures/#autonomous-governance-engine) &middot; [Triage](https://jluocsa.github.io/enterprise-ai-frontier-studio/studio/#triage) |

---

## Full-Stack Architecture &amp; Decision Studio Walkthrough (5:45 · 1080p HD)

<a href="https://jluocsa.github.io/enterprise-ai-frontier-studio/#studio-film" title="Watch the 5:45 Full-Stack Architecture Film with Studio Voiceover & Synchronized Captions">
  <img src="./docs/public/video/readme-video-card.png" alt="Watch the 5:45 Enterprise AI Frontier Studio Architecture Film (1080p HD with Voiceover, Score & Synchronized Captions)" width="100%" />
</a>

> **▶ Watch Online with Sound:** [**Open Interactive Cinema Player (Voiceover + Captions)**](https://jluocsa.github.io/enterprise-ai-frontier-studio/#studio-film) &middot; [**Download 1080p MP4**](https://jluocsa.github.io/enterprise-ai-frontier-studio/video/enterprise-ai-frontier-studio-intro.mp4) &middot; [**Stream 1080p WebM**](https://jluocsa.github.io/enterprise-ai-frontier-studio/video/enterprise-ai-frontier-studio-intro.webm)

---

## Five Production Blueprints &amp; 6-Tool Interactive Decision Studio

| Module | Scope | Direct Link |
| :--- | :--- | :--- |
| **Blueprint 01 · Prompt Caching &amp; PTU Economics** | 15 chapters + Regulated Ethical-Wall Profile (`GPT-5.6 / 6 / 6.1`, `Pos 1–6`, `>15 RPM` sharding, `C1–C15`) | [Open Blueprint 01](https://jluocsa.github.io/enterprise-ai-frontier-studio/playbooks/prompt-caching/start/01-executive-thesis) |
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
│  ├─ architectures/                   # 4 Flagship Enterprise Reference Architectures & Dual-Agent Loop
│  ├─ radar/                           # 2026 Microsoft Foundry Architecture Radar (Adopt / Architect / Retire)
│  ├─ studio/                          # 6-Tool Interactive Browser Decision Studio (zero backend)
│  ├─ playbooks/                       # 5 Full-Stack Microsoft Foundry Blueprints (39 chapters + Profile)
│  ├─ papers/                          # Print-ready Executive White Papers, 7 MIT Kits & 64 Checklists
│  ├─ .vitepress/theme/components/     # Vue 3 Simulators, Architectures, Radar & Design System
│  └─ public/
│     ├─ og-card.png                   # 1200x630 OpenGraph card
│     ├─ kits/                         # 7 runnable MIT Python, APIM XML & KQL release-gate kits
│     └─ video/                        # 1080p studio film MP4, WebM, poster PNG & WebVTT captions
├─ scripts/
│  ├─ build-marketing-cards.mjs        # Headless Chromium renderer for OG & video studio cards
│  ├─ check-sanitized.mjs              # Automated confidentiality, GUID & leak verification gate
│  ├─ check-links.py / check-apim-xml.py / check-studio-*.test.mjs
│  └─ deploy-gh-pages.mjs              # Verified static site publisher to GitHub Pages
├─ action.yml                          # Reusable GitHub Action wrapping all 4 Python MIT gates
├─ CHANGELOG.md / CITATION.cff / LICENSE (MIT) / LICENSE-DOCS (CC BY 4.0)
└─ .github/agents/                     # Privilege-separated Author + Read-Only ARB Critic specs
```

```bash
npm install
npm run verify        # Sanitization + Kit CLI tests + 36 Studio unit tests + Build + Links + APIM XML
npm run docs:dev      # Launch local VitePress dev server
```

---

## Licensing &amp; Disclaimer

- **Code, CLI Release Gates, APIM XML Policies, KQL Workbooks &amp; GitHub Action:** [MIT License](./LICENSE)
- **Architecture Blueprints, Diagrams &amp; White Papers:** [CC BY 4.0](./LICENSE-DOCS)
- **Disclaimer:** Reference architecture platform grounded in public [Microsoft Learn](https://learn.microsoft.com/en-us/azure/foundry/) documentation. Independent architectural engineering work; not official Microsoft product documentation or contractual SLA guidance.
