---
title: "05 · OpenTelemetry gen_ai.* Tracing & A1–A12 Readiness Standard"
description: End-to-end OpenTelemetry span correlation across Orchestrator, APIM, Agent Nodes, and MCP Tools—paired with PII-safe DCR redaction and the A1–A12 Agent Readiness Standard.
---

# 05 · OpenTelemetry `gen_ai.*` Tracing & `A1–A12` Readiness Standard

<PlaybookMeta
  track="04 · Sandboxed Agentic Harness, Foundry IQ RAG & 7-Layer Evals"
  verified="2026-12-10 14:50 PST"
  status="Live v2.1"
  printable
/>

<PageBrief
  stage="govern"
  readTime="4 min read"
  problem="Multi-agent workflows invoke 3–8 LLM calls and multiple MCP tools per user turn; without W3C traceparent correlation and metadata-only redaction, teams either fly blind or leak sensitive client text into logs."
  takeaway="Propagate W3C traceparent across Orchestrator → Session Container → APIM → Foundry/MCP, emit metadata-only gen_ai.* attributes by default, and require A1–A12 before launch."
  csaUse="Verify the span attribute contract below in Application Insights and attach A1–A12 to your production readiness review."
/>

## 1. Metadata-Only `gen_ai.*` Span Contract `[M]` `[Arch]`

Keep `OTEL_INSTRUMENTATION_GENAI_CAPTURE_MESSAGE_CONTENT=false` in production so client documents and PII never enter Log Analytics, while capturing every operational attribute needed for debugging, FinOps, and PTU sizing <span class="ev-badge ev-m">[M]</span> <span class="ev-badge ev-arch">[Arch]</span>:

| Span Attribute | Source Tier | Operational Purpose |
| :--- | :--- | :--- |
| `trace_id` / `parent_span_id` | W3C `traceparent` header across all 3 tiers | Reconstructs the full tree of `3–8` sub-agent/tool calls inside a single user turn. |
| `gen_ai.request.model` / `gen_ai.response.model` | Session Container / Foundry SDK <span class="ev-badge ev-m">[M]</span> | Detects silent model-snapshot drift across primary, spillover, and DR deployments. |
| `gen_ai.usage.input_tokens` / `output_tokens` | Foundry response `usage` <span class="ev-badge ev-m">[M]</span> | Feeds two-regime `DeployPeakNormTPM` PTU sizing ([Playbook 01 · Ch 13](/playbooks/prompt-caching/govern/13-otel-kql-gate)). |
| `gen_ai.usage.cached_tokens` | `prompt_tokens_details.cached_tokens` / `input_tokens_details` | Verifies `≥80%` repeat cache hit rate and alerts on prefix-breaking regressions. |
| `agent.node_name` / `agent.skill_id` | Agent Harness wrapper | Pinpoints which specific node or skill regressed latency, cache reuse, or tool failure rate. |
| `mcp.tool_name` / `mcp.citation_count` | MCP Client wrapper | Tracks Foundry IQ retrieval latency and zero-result knowledge gaps without logging query text. |

---

## 2. The 12-Point Enterprise Agentic Readiness Standard (`A1–A12`) `[Agree]`

| Gate ID | Category | Verification Requirement | Target Pass Bar |
| :--- | :--- | :--- | :--- |
| **`A1`** | Runtime Isolation | Orchestrator runs **zero** Agent SDK / shell tools; all session execution runs inside microVM-isolated ACA Dynamic Sessions / Sandboxes <span class="ev-badge ev-m">[M]</span>. | Verified in architecture |
| **`A2`** | Immutable Tags | Orchestrator, Frontend, and Session Pool deploy exclusively via **Git commit SHA tags** (never `:latest`). | Enforced in CI/CD |
| **`A3`** | Upload Containment | Uploads enforce extension allowlists, `50 MB` streaming limits, filename sanitization, and `realpath` workspace containment. | Security test pass |
| **`A4`** | Document Fidelity | Binary PDFs/Office uploads convert via ADLS Gen2 + Azure Content Understanding with explicit error surfacing (`503`) on pipeline failure <span class="ev-badge ev-m">[M]</span>. | E2E upload test pass |
| **`A5`** | Grounded RAG & ACLs | Foundry IQ (`Azure AI Search` MCP) enforces Managed Identity RBAC (`Search Index Data Reader`) and document-level security trimming <span class="ev-badge ev-m">[M]</span>. | Cross-tenant negative test |
| **`A6`** | Prefix Preservation | Retrieved RAG chunks and per-turn timestamps append strictly at **Position 6** (`PCR004` clean). | `pcr_lint.py` exit `0` |
| **`A7`** | Streaming Protocol | SSE pipeline streams unbuffered `AG-UI` events (`RUN_STARTED` → `RUN_FINISHED`/`RUN_ERROR`) with explicit per-turn `asyncio.timeout`. | Timeout recovery test |
| **`A8`** | Skill Trajectory Gate | Modular agent skills pass automated trigger/trajectory checks (`waza` or pytest golden fixtures). | `100%` fixture pass |
| **`A9`** | Deterministic Contract | [`agent_release_gate.py`](/papers/engineering-kits#agent-gate) verifies citation ID resolution, allowed tool allowlist, and Pass-2 cache parity (`≥1,024` cached tokens). | Hard PR merge gate |
| **`A10`** | Calibrated Quality | Foundry Evals (`Groundedness`, `Relevance`, `TaskAdherence`) show `≤2%` delta against baseline snapshot across 50–200 golden cases <span class="ev-badge ev-m">[M]</span>. | Pre-cutover report |
| **`A11`** | Indirect Injection | Multi-turn safety & indirect prompt-injection suite confirms untrusted document content cannot invoke unapproved tools or exfiltrate workspace files <span class="ev-badge ev-m">[M]</span>. | `0` critical findings |
| **`A12`** | Metadata-Only OTel | W3C `traceparent` correlates all tiers in App Insights with `CAPTURE_MESSAGE_CONTENT=false` and DCR PII redaction active <span class="ev-badge ev-m">[M]</span>. | Verified in Log Analytics |

---

## 3. Production Shadow Mode: Proving Live Parity Before Cutover {#production-shadow-mode}

<span class="ev-badge ev-arch">[Arch]</span> <span class="ev-badge ev-agree">[Agree]</span> Offline golden evals (`A8–A10`) prove contract compliance and regression safety, but they rarely surface every upstream integration quirk, real-world latency tail, or unexpected document format. Bridge CI and live cutover by running the deployed production stack in **production shadow mode** as early as possible:

| Shadow-Mode Control | Implementation Pattern on Microsoft Foundry | Operational Proof Produced |
| :--- | :--- | :--- |
| **Read-Only Execution Boundary** | Deploy the real ACA Session Pool, Foundry IQ MCP, and APIM gateway against live production reads while disabling all write-back tools via least-privilege Entra scopes and `forbidden_tools` in [`agent_release_gate.py`](/papers/engineering-kits#agent-gate). | Zero customer or system-of-record blast radius while exercising real network paths, credentials, and latency. |
| **Dual-Rubric SME Parity Grading** | Run the agent on live cases alongside the incumbent human process; SMEs score *both* the agent and the baseline process on the exact acceptance rubric locked in [Ch 04](./04-deterministic-eval-contracts#bounded-hillclimbing). | Quantifies real-world quality delta, critical-error rate, and true cost/latency per case (`gen_ai.*` OTel). |
| **Live-to-Golden Snapshot Loop** | Snapshot every shadow-mode failure (after Purview masking) into the next versioned golden corpus and continue bounded hillclimbing until the locked go-live bar is met. | Eliminates rework between offline snapshots and live traffic while expanding regression coverage automatically. |

---

## 4. Day-2 Controlled Rollout &amp; Sustainment Handover {#day2-sustain}

<span class="ev-badge ev-arch">[Arch]</span> <span class="ev-badge ev-agree">[Agree]</span> Passing `A1–A12` and shadow mode earns go-live sign-off—but production durability depends on Day-2 operational ownership. Before flipping traffic from shadow mode to live execution, lock five sustainment controls:

| Sustainment Control | Required Operating Standard | Failure Mode Prevented |
| :--- | :--- | :--- |
| **1. Single Go/No-Go Owner &amp; Named Co-Owners** | Designate **one** decision owner for the go/no-go gate and name permanent **Tech Lead + SME Lead** co-owners before launch (responsible for runbooks, eval suite, prompts, and rollback). | Prevents stalled committee sign-offs and orphaned agents after the build team rolls off. |
| **2. Phased Rollout &amp; HITL Tapering** | Launch first on the case types where shadow-mode parity was strongest. Start regulated workflows with 100% (or high-sample) human review and pre-agree the exact statistical evidence required to taper sampling down. | Builds stakeholder trust incrementally while bounding early operational risk. |
| **3. Meeting-Free Rollback Trigger** | Define explicit, objective rollback thresholds (e.g., critical-error spike, APIM spillover/latency breach, or ACL/privacy alert) actionable immediately by the on-call engineer *without* scheduling a review meeting; include in-flight case cutover rules. | Eliminates slow incident response when live quality or policy behavior degrades. |
| **4. Normalized Human Override &amp; Sampled QA** | Train operators on what the agent does/doesn't handle, how to escalate, and that **overriding the agent is expected feedback**—not a defect. Feed sampled QA misses back into the locked golden dataset. | Keeps users engaged and turns everyday operator corrections into durable regression tests. |
| **5. Bidirectional Agent &harr; SOP Sync &amp; Routine Model Upgrades** | Ship SOP/policy updates and agent prompt/skill updates together so the agent never blends old and new rules; push edge-case rulings resolved by SMEs during tuning *back* into the human SOP. With a maintained golden suite + CI gates (`A8–A10`, `C10–C14`), future Foundry model-retirement waves become routine staged releases rather than bespoke migration projects. | Prevents silent SOP/prompt divergence and amortizes eval investment across every model generation. |

