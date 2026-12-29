# Changelog

All notable platform releases, interactive studio simulators, architecture blueprints, and MIT release-gate enhancements are documented in this file.

## [Unreleased]

### Changed

- The home page badge names the licenses (MIT, CC BY 4.0) and links to them.

## [2.1.0] - 2026-12-04

### Changed — Flagship Enterprise Platform Identity (Phase A)

- **Flagship Enterprise Reference Architectures (`/architectures/`):** Replaced personal portfolio showcase framing with 4 industry-grade Microsoft Foundry production topologies (Regulated Financial & Assurance Ethical Walls, 3-Tier ACA MicroVM Agentic RAG & Evals, Sovereign Multi-Region BCP Failover, and Unified Fabric IQ / Purview DSPM / Cosmos DiskANN+RRF Data Plane) plus the privilege-separated Dual-Agent Governance Loop.
- **Streamlined Platform Navigation:** Simplified top-level navigation to `Overview`, `Architectures`, `Blueprints`, `Decision Studio`, and `Kits & Papers` (removing the legacy radar route in `6a79c0d`).
- **Executable Proof & Authoritative Visuals:** Added verified `pcr_lint.py` CLI output directly in `README.md`, regenerated `og-card.png` (1200×630) and 1080p video studio cards without portfolio/showcase boilerplate, updated the 5:47 full-stack walkthrough film to v2.1 (fixing the 11-column progress bar and removing internal CSA Forum copy), and added a dedicated 1:18 LinkedIn overview trailer pipeline (`npm run video:linkedin`).
- **Public-Repo Sanitization Hygiene:** Moved all private customer, stakeholder, internal-org, and invention-disclosure denylist entries out of committed `scripts/check-sanitized.mjs` into the gitignored `.sanitize-local.txt` loader.

## [2.0.0] - 2026-12-04

### Changed — Flagship LinkedIn & Frontier Showcase Redesign

- **New Interactive Frontier Project Showcase (`/showcase/` & Homepage):** Added a curated, filterable portfolio highlighting 6 live, inspectable frontier AI systems (`Enterprise AI Frontier Studio & 6-Tool Workbench`, `personal-assistant-agent-harness` AG-UI + ACA microVMs, `oss-tracker-agent` & `oss-status-tracker` Microsoft Agent Framework + MCP multi-agent critic suite, `sentinel-evals` multi-turn adversarial safety benchmark, `agentic-rag-scanner` .NET 10 regulatory RAG, and the built-in `24/7 Autonomous Dual-Agent Self-Evolving Architecture Engine`).
- **New 2026 Enterprise Frontier AI Trends Radar (`/trends/` & Homepage):** Added an interactive 6-trend radar contrasting legacy 2024–25 pilot traps against 2026 production standards across GPT-5.6/6/6.1 KV caching economics, AG-UI microVM agents, multi-agent MAF+MCP critic loops, deterministic CI eval contracts + adversarial safety, unified Fabric IQ / Purview DSPM / Cosmos DiskANN+RRF data planes, and sovereign multi-region BCP.
- **Executive Landing Experience, Navigation & Social Graphics:** Redesigned `HubHome.vue`, `README.md`, VitePress navigation (`Overview`, `Frontier Showcase`, `2026 AI Trends`, `Blueprints`, `Decision Studio`, `Kits & Papers`), LinkedIn + GitHub social links, and deterministic Chromium-rendered `og-card.png` (1200×630) and 1080p video studio cards (`scripts/build-marketing-cards.mjs`).
- **Removed Internal Multi-Author & CSA Workbench Boilerplate:** Streamlined the repository exclusively as a flagship LinkedIn and executive engineering showcase (removed contributor templates, `CONTRIBUTING.md`, `CODE_OF_CONDUCT.md`, `CODEOWNERS`, and "Suggest an edit" wiki links).

## [1.0.0] - 2026-12-04

### Added

- **Flagship Launch of `Enterprise AI Frontier Studio — Flagship Foundry Hub` (`jluocsa/enterprise-ai-frontier-studio`):**
  - **5 Live Full-Stack Playbooks (39 Chapters + Regulated Profile):**
    - **Playbook 01 · Prompt Caching & PTU Economics (`GPT-5.6` / `GPT-6` / `GPT-6.1`):** 15 chapters + Regulated Multi-Engagement Ethical-Wall Profile (`Posture A/B`, `2.56×` spike prevention, `71%` seasonal TCO savings).
    - **Playbook 02 · Multi-Backend Foundry APIM AI Gateway:** 6 chapters covering `Retry-After` circuit breakers, SKU parameter stripping, SSE safety, and out-of-band FinOps OpenTelemetry headers.
    - **Playbook 03 · Multi-Region Foundry BCP & Failover:** 6 chapters covering Global / Data Zone / Regional residency, cold-cache failover surge math, Cosmos DB & AI Search stamp parity, and Game-Day drill protocols.
    - **Playbook 04 · Agentic Harness, Foundry IQ RAG & Evals:** 6 chapters covering ACA Dynamic Sessions microVM isolation, Content Understanding ingestion, AG-UI SSE isolation, and 7-layer deterministic release gates.
    - **Playbook 05 · AI Data Strategy, Fabric–Foundry & Governance:** 6 chapters covering Microsoft Fabric / OneLake & Fabric IQ, Purview DSPM for AI, `<=5m`/`<=15m` Entra ACL tombstoning, Cosmos DB DiskANN/RRF hybrid search, and `D1–D12` data-plane readiness gates.
  - **6-Tool Interactive Client-Side Decision Studio (`/studio/`):** Two-Regime PTU/TCO Simulator, APIM XML Policy Builder, BCP Residency & Surge Advisor, ACA Sandbox & Eval Contract Builder, AI Data Strategy Advisor, and 30-Minute Intake Triage Scorecard.
  - **Executable MIT Release Gates (`docs/public/kits/` + Reusable GitHub Action `action.yml`):**
    - `pcr_lint.py` (`PCR000–PCR006` static prompt-caching linter)
    - `agent_release_gate.py` (`ARG001–ARG007` deterministic agent trace contract gate)
    - `bcp_snapshot_gate.py` (multi-region snapshot parity & freshness gate)
    - `data_readiness_gate.py` (`DRG001–DRG007` Fabric/Purview/Cosmos/AI Search data-plane gate)
    - `apim-foundry-spillover-policy.xml` + 3 Application Insights KQL workbooks (`ptu-cache-release-gate.kql`, `bcp-failover-readiness-gate.kql`, `data-grounding-freshness-gate.kql`)
    - Unified reusable composite GitHub Action (`uses: jluocsa/enterprise-ai-frontier-studio@v1`) with inline PR annotations, Marketplace-ready 121-char description, and Markdown job summaries.
  - **64 Standing Cutover Checklists & 2 Printable Executive White Papers (`@media print`).**
  - **5:47 Full-Stack Studio Walkthrough Film:** 11-chapter 1080p HD film with neural voiceover, ambient score, clickable README video card, and synchronized WebVTT captions.
  - **SEO & Discovery:** `docs/public/robots.txt` pointing crawlers to `https://jluocsa.github.io/enterprise-ai-frontier-studio/sitemap.xml` plus OpenGraph social preview card (`og-card.png`).
  - **Closed-Loop Dual-Agent Continuous Improvement Engine:** `hub-improver` + read-only `hub-arb-reviewer` with cross-platform background daemon and OS watchdog.
