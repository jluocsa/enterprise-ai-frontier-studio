---
title: "8 Executable MIT Engineering Kits · 4 Python CLIs, APIM XML & 3 KQL Gates"
description: "Copy-ready and downloadable MIT-licensed automation kits across Playbooks 01–05: pcr_lint.py, ptu-cache-release-gate.kql, apim-foundry-spillover-policy.xml, bcp-failover-readiness-gate.kql, bcp_snapshot_gate.py, agent_release_gate.py, data_readiness_gate.py, and data-grounding-freshness-gate.kql."
---

<script setup>
import { withBase } from 'vitepress'
</script>

# 8 Executable MIT Engineering Kits

<PageBrief
  stepLabel="EXECUTABLE MIT KITS · PLAYBOOKS 01–05"
  readTime="3 min setup"
  problem="Translating architecture documents into working CI linters, APIM XML policies, snapshot parity gates, data governance verifiers, and Log Analytics KQL queries manually delays every engagement."
  takeaway="All eight files below (4 Python CLIs, 1 APIM XML policy, 3 KQL workbooks) are rendered live from docs/public/kits/, zero-dependency, sanitized, and MIT-licensed for immediate repository drop-in."
  csaUse="Use 1-click copy on any code block or click the raw download link to commit directly into CI/CD, Bicep/APIM, and Azure Monitor."
/>

---

## 1. `PCR001–PCR006` Static Prefix CI Linter (`pcr_lint.py`) {#pcr-linter}

Zero-dependency Python 3 AST + regex scanner checking Python, TypeScript, JavaScript, and C# codebases for missing/high-cardinality `prompt_cache_key` (`PCR001`), Pos-1 timestamps (`PCR002`), unsorted `json.dumps` schemas (`PCR003`), early RAG chunks (`PCR004`), unsupported GPT-5.6 PTU-M breakpoints (`PCR005`), and missing `cached_tokens` telemetry (`PCR006`). Run `python3 pcr_lint.py --self-test` for the offline test suite or `--json` for CI pipelines <span class="ev-badge ev-arch">[Arch]</span>.

<details>
<summary>CLI Input-Validation &amp; AST Edge-Case Contract (<code>PCR000</code>, <code>PCR001</code>, <code>PCR003</code>)</summary>

- **Fail-closed scan integrity (`PCR000`, exit `1`):** Missing/inaccessible targets, unsupported explicit file types, empty/excluded-only directories, unreadable/non-UTF-8 files, Python syntax errors, and Python AST recursion-limit failures report `PCR000` (without tracebacks) while continuing to scan other targets in text and `--json` output.
- **Static non-string key guard (`PCR001`):** On Python `responses.create` and `chat.completions.create`, rejects blank/non-string AST constants (`None`, booleans, numbers, bytes) and structurally non-string outer AST nodes (list/tuple/set/dict displays, comprehensions, generator expressions) without evaluating source expressions. Dynamic names/calls/f-strings still require runtime checks.
- **Keyword serialization guard (`PCR003`):** Enforces literal `sort_keys=True` for both positional (`json.dumps(tool_schema)`) and explicit keyword (`json.dumps(obj=tool_schema)`) calls matching tool/schema/context names.
- **Verification boundary:** Offline static readiness policy only (`--self-test` runs in `npm run verify`); not an Azure API validator or runtime cache-hit proof.

</details>

Raw download: <a :href="withBase('/kits/pcr_lint.py')" download target="_blank" rel="noopener"><strong><code>Download pcr_lint.py</code></strong></a>

<<< @/public/kits/pcr_lint.py{python}

---

## 2. Two-Regime PTU & Cache SLO Gate (`ptu-cache-release-gate.kql`) {#kql-release-gate}

Computes deployment-wide coincident `DeployPeakNormTPM` alongside per-node, per-shard `HitRatePct`, `CachedSharePct`, `ReadWriteRatio`, and `GateStatus` across pre-GPT-6 (`5.6`) and `GPT-6 / 6.1 / 6.2` normalized token weights (including `>272K` long-context branching).

Raw download: <a :href="withBase('/kits/ptu-cache-release-gate.kql')" download target="_blank" rel="noopener"><strong><code>Download ptu-cache-release-gate.kql</code></strong></a>

<<< @/public/kits/ptu-cache-release-gate.kql{kusto}

---

## 3. SKU-Aware APIM Spillover & FinOps Policy (`apim-foundry-spillover-policy.xml`) {#apim-policy}

Production Azure API Management policy XML enforcing Managed Identity bearer auth, out-of-band `x-cost-center` FinOps telemetry extraction & header stripping, GPT-5.6 PTU-M breakpoint stripping, `429`/`503` `Retry-After` spillover to Standard PAYG, and `buffer-response="false"` unbuffered SSE streaming.

The kit snapshots the original request before PTU-only rewriting, then explicitly selects Standard and restores that original string on a pre-stream `429`/`503` retry. Use the two individual backend IDs, **not** the mixed-SKU pool, so pool selection cannot send a stripped PTU body to Standard. See [per-attempt routing and validation boundaries](/playbooks/apim-gateway/03-circuit-breakers-sku-rewrites#body-safe-per-attempt-routing) <span class="ev-badge ev-arch">[Arch]</span>.

Raw download: <a :href="withBase('/kits/apim-foundry-spillover-policy.xml')" download target="_blank" rel="noopener"><strong><code>Download apim-foundry-spillover-policy.xml</code></strong></a>

<<< @/public/kits/apim-foundry-spillover-policy.xml{xml}

---

## 4. Multi-Region BCP & Cold-Cache Surge Gate (`bcp-failover-readiness-gate.kql`) {#bcp-kql}

Audits multi-region stamp traffic distribution, model snapshot drift (`DistinctSnapshots`), `ColdCacheSurgeRatio` during regional cutovers, and zero escaped `429`/`5xx` errors during Game-Day drills.

The query evaluates **observed stamps only**: a healthy row does not establish cross-region parity or prove that a silent secondary exists. Use the zero-dependency Python companion below to verify exported result objects against a separately maintained expected-stamp manifest <span class="ev-badge ev-arch">[Arch]</span>.

Raw download: <a :href="withBase('/kits/bcp-failover-readiness-gate.kql')" download target="_blank" rel="noopener"><strong><code>Download bcp-failover-readiness-gate.kql</code></strong></a>

<<< @/public/kits/bcp-failover-readiness-gate.kql{kusto}

---

## 5. Cross-Region BCP Snapshot Parity Gate CLI (`bcp_snapshot_gate.py`) {#fail-closed-cross-region-snapshot-evidence}

Zero-dependency Python 3 CLI verifying exported BCP KQL evidence (`bcp-evidence.json`) against an independently approved deployment manifest (`expected-stamps.json`, at least two distinct regions per model with one identical pinned snapshot). `reqModel` must match your instrumented request-model value; the samples below are placeholders <span class="ev-badge ev-arch">[Arch]</span>.

```json
[
  {"reqModel": "model-a", "stampRegion": "eastus", "expectedSnapshot": "snapshot-a"},
  {"reqModel": "model-a", "stampRegion": "westus", "expectedSnapshot": "snapshot-a"}
]
```

Export the KQL results as a JSON **array of row objects** to `bcp-evidence.json` (not CSV or the Azure Monitor REST `tables` envelope), including `reqModel`, `stampRegion`, `TotalCalls`, `SuccessfulCalls`, timezone-aware ISO 8601 `LastSeen` and `LastSuccessfulSeen`, and `SnapshotsObserved` (JSON array):

```json
[
  {"reqModel": "model-a", "stampRegion": "eastus", "TotalCalls": 10, "SuccessfulCalls": 8, "LastSeen": "2026-11-20T11:59:00Z", "LastSuccessfulSeen": "2026-11-20T11:58:00Z", "SnapshotsObserved": ["snapshot-a"]},
  {"reqModel": "model-a", "stampRegion": "westus", "TotalCalls": 10, "SuccessfulCalls": 8, "LastSeen": "2026-11-20T11:59:00Z", "LastSuccessfulSeen": "2026-11-20T11:58:00Z", "SnapshotsObserved": ["snapshot-a"]}
]
```

```bash
python3 bcp_snapshot_gate.py bcp-evidence.json --expected expected-stamps.json
python3 bcp_snapshot_gate.py --self-test
```

<details>
<summary>CLI Input-Validation, Freshness &amp; Exit-Code Contract (<code>bcp_snapshot_gate.py</code>)</summary>

- **KQL telemetry grounding (`[M]`):** Uses [`TimeGenerated`](https://learn.microsoft.com/en-us/azure/azure-monitor/reference/tables/appdependencies#columns) with [`max()`](https://learn.microsoft.com/en-us/kusto/query/max-aggregation-function?view=azure-monitor), [`countif()`](https://learn.microsoft.com/en-us/kusto/query/countif-aggregation-function?view=azure-monitor), and [`maxif()`](https://learn.microsoft.com/en-us/kusto/query/maxif-aggregation-function?view=azure-monitor) so only HTTP `200–299` responses refresh `SuccessfulCalls` and `LastSuccessfulSeen`.
- **Exit `1` (Evidence / Parity Failure):** Missing/duplicate/unexpected stamps, case-insensitive region duplicates (e.g., `eastus` vs. `EASTUS`), zero total/successful calls, `SuccessfulCalls > TotalCalls`, snapshot drift/mismatch, stale/future/timezone-less timestamps (default `--max-age-minutes 15`, `[Agree]`), `LastSuccessfulSeen > LastSeen`, or `LastSuccessfulSeen != LastSeen` when `SuccessfulCalls == TotalCalls`.
- **Exit `2` (Input / Manifest Integrity Failure):** Unknown manifest fields outside `{reqModel, stampRegion, expectedSnapshot, metadata}`, unreadable/invalid UTF-8 files (fixed sanitized stderr message, no paths or tracebacks), duplicate JSON keys (including nested metadata), parser recursion overflow, or unquoted `NaN`/`Infinity`/`-Infinity`.
- **Verification boundary (`[Validate]`):** Checks snapshot parity (`B2`) and recent successful evidence (`B11`) offline; does **not** run KQL against Azure, authenticate exports, or verify content filters, streaming completion, or RTO. Keep the [Game-Day probes](/playbooks/multi-region-bcp/05-gameday-failover-drills).

</details>

Companion download: <a :href="withBase('/kits/bcp_snapshot_gate.py')" download target="_blank" rel="noopener"><strong><code>Download bcp_snapshot_gate.py</code></strong></a>

---

## 6. Deterministic Agent Release Contract CLI (`agent_release_gate.py`) {#agent-gate}

Zero-dependency Python 3 CLI (`ARG001–ARG009`) verifying offline `trace.jsonl` evaluation runs against CLI flags or a JSON acceptance contract exported from the [Interactive Sandbox & Eval Contract Builder](/studio/#agent-eval)—checking schema integrity (`ARG001`), required/forbidden tool governance (`ARG002`), `100%` resolved `[cite:ID]` grounding (`ARG003`), Pass-2 `cached_tokens >= 1,024` parity (`ARG004`), p95 latency budgets (`ARG005`), Foundry IQ ACL security trimming (`ARG006`), metadata-only OTel privacy (`ARG007`), opt-in HITL write-action approval evidence (`ARG008`), and opt-in held-out split &amp; locked dataset version provenance (`ARG009`) <span class="ev-badge ev-arch">[Arch]</span>.

<details>
<summary>CLI Input-Validation &amp; Acceptance-Contract Details (<code>ARG001–ARG009</code>)</summary>

- **Citations (`ARG003`):** Rejects malformed `[cite:` markers ([citation syntax](/playbooks/agentic-rag-evals/04-deterministic-eval-contracts#fail-closed-citation-syntax-arg003)) and supports opt-in `"require_citations": true` ([citation presence](/playbooks/agentic-rag-evals/04-deterministic-eval-contracts#opt-in-citation-presence-arg003)).
- **Repeat-pass cache &amp; inventory (`ARG001`, `ARG004`):** Rejects duplicate `(case_id, pass_number)` pairs ([unique case/pass](/playbooks/agentic-rag-evals/04-deterministic-eval-contracts#unique-case-pass-evidence)), supports optional exact `expected_case_passes` inventories ([golden-run inventory](/playbooks/agentic-rag-evals/04-deterministic-eval-contracts#expected-golden-run-inventory-arg001)), and supports opt-in `"require_pass2_cache_evidence": true` ([repeat-pass evidence](/playbooks/agentic-rag-evals/04-deterministic-eval-contracts#repeat-pass-cache-evidence)).
- **HITL write actions &amp; held-out corpus lock (`ARG008`, `ARG009`):** Supports opt-in `hitl_required_tools` approval checks ([HITL write approval](/playbooks/agentic-rag-evals/04-deterministic-eval-contracts#hitl-write-approval-arg008)), `"require_held_out_split": true`, and `expected_dataset_version` ([held-out corpus lock](/playbooks/agentic-rag-evals/04-deterministic-eval-contracts#held-out-dataset-lock-arg009)).
- **Fail-closed inputs &amp; privacy (Exit `2`):** Rejects unreadable/non-UTF-8 files, duplicate JSON keys, malformed Unicode JSONL separators, unquoted `NaN`/`Infinity`/`-Infinity`, unknown top-level contract fields, and overlapping `required_tools`/`forbidden_tools` or `hitl_required_tools`/`forbidden_tools` ([unambiguous inputs](/playbooks/agentic-rag-evals/04-deterministic-eval-contracts#unambiguous-json-inputs), [acceptance config](/playbooks/agentic-rag-evals/04-deterministic-eval-contracts#fail-closed-acceptance-configuration)). Diagnostics report record ordinals (`row-N`) without echoing raw trace content ([metadata-only reporting](/playbooks/agentic-rag-evals/04-deterministic-eval-contracts#metadata-only-failure-reports)).
- **Verification boundary:** Runs offline against exported traces (`--self-test` runs in `npm run verify`); does not authenticate trace provenance or replace semantic/safety evaluation.

</details>

```bash
python3 agent_release_gate.py --self-test
python3 agent_release_gate.py ./artifacts/trace.jsonl --contract ./agent-release-contract.json
```

Raw download: <a :href="withBase('/kits/agent_release_gate.py')" download target="_blank" rel="noopener"><strong><code>Download agent_release_gate.py</code></strong></a>

<<< @/public/kits/agent_release_gate.py{python}

---

## 7. AI Data Strategy & Governance Release Gate CLI (`data_readiness_gate.py`) {#data-gate}

Zero-dependency Python 3 CLI (`DRG001–DRG007`) verifying offline AI data-plane readiness snapshots against CLI defaults or a `data-readiness-contract.json` exported from the [Interactive AI Data Strategy Advisor](/studio/#data-strategy). Enforces Fabric / OneLake AI-Ready Gold lineage & dedicated interactive F-SKU isolation (`DRG002`), Microsoft Purview DSPM for AI & sensitivity label inheritance (`DRG003`), Entra ACL & ethical-wall revocation/tombstoning SLAs (`DRG004`), Azure Cosmos DB `DiskANN`+`RRF` partition scoping & AI Search blue-green alias/regional lag parity (`DRG005`), corpus chunk hygiene & indirect prompt-injection anti-poisoning (`DRG006`), and Pos 6 cache-safe freshness + eval flywheel contracts (`DRG007`) <span class="ev-badge ev-arch">[Arch]</span>.

<details>
<summary>CLI Input-Validation &amp; Store-Limit Details (<code>DRG001–DRG007</code>)</summary>

- **Fail-closed inputs (`DRG001`, Exit `2`):** Rejects unreadable/non-UTF-8 files, duplicate JSON keys, excessive nesting, unquoted `NaN`/`Infinity`/`-Infinity`, and unsupported top-level contract fields ([contract spec](/playbooks/ai-data-strategy/05-data-governance-release-gates#drg-contract)).
- **Inventory &amp; lineage syntax (`DRG001`, `DRG002`):** Supports optional exact `expected_source_ids` inventories ([dataset inventory](/playbooks/ai-data-strategy/05-data-governance-release-gates#expected-source-inventory)) and requires 64-char ASCII hex `lineage_sha256` ([lineage syntax](/playbooks/ai-data-strategy/05-data-governance-release-gates#lineage-digest-syntax)).
- **Cosmos vector index limits (`DRG005`):** Enforces [published Cosmos DB vector limits](https://learn.microsoft.com/en-us/azure/cosmos-db/vector-search#vector-indexing-policies) (`505` for `flat`, `4096` for `quantizedFlat`/`diskANN`) ([dimension limits](/playbooks/ai-data-strategy/05-data-governance-release-gates#cosmos-dimension-limits)) <span class="ev-badge ev-m">[M]</span>.
- **Verification boundary:** Offline metadata gate only (`--self-test` runs in `npm run verify`); does not connect to Fabric, Purview, AI Search, or Cosmos DB.

</details>

```bash
python3 data_readiness_gate.py --self-test
python3 data_readiness_gate.py ./artifacts/data-snapshot.json --contract ./data-readiness-contract.json --json
```

Raw download: <a :href="withBase('/kits/data_readiness_gate.py')" download target="_blank" rel="noopener"><strong><code>Download data_readiness_gate.py</code></strong></a>

<<< @/public/kits/data_readiness_gate.py{python}

---

## 8. AI Data Grounding, Purview Label & Freshness Gate (`data-grounding-freshness-gate.kql`) {#data-kql}

Audits live Microsoft Fabric IQ, Azure AI Search, and Azure Cosmos DB hybrid retrieval telemetry for missing Purview sensitivity labels (`D5`), untrimmed ACL queries (`D5`), fail-closed missing or breached ACL revocation and freshness lag telemetry (`D6`/`D11`), Cosmos DB hybrid RU spikes / `429` throttling (`D7`), Fabric F-SKU throttling (`D3`), and zero-result grounding drift (`D12`).

Raw download: <a :href="withBase('/kits/data-grounding-freshness-gate.kql')" download target="_blank" rel="noopener"><strong><code>Download data-grounding-freshness-gate.kql</code></strong></a>

<<< @/public/kits/data-grounding-freshness-gate.kql{kusto}
