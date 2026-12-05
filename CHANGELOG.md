# Changelog

All notable playbook releases, model-wave verifications, Decision Studio tools, and MIT engineering-kit enhancements are documented in this file.

> **Follow updates without commit noise:** Click **Watch → Custom → Releases** at the top of this repository to be notified only when a new version ships.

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
  - **5:45 Full-Stack Studio Walkthrough Film:** 11-chapter 1080p HD film with neural voiceover, ambient score, clickable README video card, and synchronized WebVTT captions.
  - **SEO & Discovery:** `docs/public/robots.txt` pointing crawlers to `https://jluocsa.github.io/enterprise-ai-frontier-studio/sitemap.xml` plus OpenGraph social preview card (`og-card.png`).
  - **Closed-Loop Dual-Agent Continuous Improvement Engine:** `hub-improver` + read-only `hub-arb-reviewer` with cross-platform background daemon and OS watchdog.
