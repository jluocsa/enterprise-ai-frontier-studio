---
title: "04 · Deterministic Acceptance Contracts vs. Advisory LLM Judges"
description: Structuring non-flaky CI/CD evaluation pipelines for tool-using and RAG agents—separating hard deterministic release gates from advisory LLM-as-judge quality scoring.
---

# 04 · Deterministic Acceptance Contracts vs. Advisory LLM Judges

<PlaybookMeta
  track="04 · Sandboxed Agentic Harness, Foundry IQ RAG & 7-Layer Evals"
  verified="2026-12-10 14:50 PST"
  status="Live v2.1"
  studioHref="/studio/#agent-eval"
  studioLabel="Eval Contract Builder →"
  kitHref="/papers/engineering-kits#agent-gate"
  kitLabel="agent_release_gate.py →"
/>

<PageBrief
  stage="validate"
  readTime="4 min read"
  problem="Gating pull requests solely on LLM-as-judge 1–5 rubric scores introduces non-deterministic CI flakiness, judge prompt-injection blind spots, and high PR latency."
  takeaway="Enforce the Golden Separation Rule: Deterministic checks gate merges; calibrated LLM judges score semantic quality trends and flag edge cases for human review."
  csaUse="Adopt the two-tier evaluation matrix below and wire agent_release_gate.py into GitHub Actions / Azure Pipelines."
/>

## 1. The Golden Rule: Deterministic Gates Block; LLM Judges Advise `[Arch]`

<div class="arch-diagram">
  <svg viewBox="0 0 760 154" role="img" aria-labelledby="pb4-ev-title pb4-ev-desc" font-family="Segoe UI, Inter, -apple-system, sans-serif">
    <title id="pb4-ev-title">Two-Tier Agent Evaluation Pipeline: Deterministic Blockers vs Calibrated Judges</title>
    <desc id="pb4-ev-desc">Shows Agent Golden Run Evidence JSONL flowing first into Tier A Deterministic Contract Verifier (Hard CI Merge Blocker checking AST lint, tool schema, citation IDs, forbidden actions, and Pass-2 cache hit) and second into Tier B Foundry / DeepEval / Waza Calibrated Judges (Release Scorecard tracking groundedness, completeness, and safety parity).</desc>
    <defs><marker id="ev-arr" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8Z" fill="#0f766e"/></marker></defs>
    <rect x="8" y="20" width="182" height="94" rx="6" fill="#edf3fb" stroke="#5b87b2" stroke-width="1.4"/>
    <text x="16" y="39" font-size="9.1" font-weight="700" fill="#183e62">1. Golden Corpus Execution</text>
    <text x="16" y="55" font-size="8.1" fill="#334e68">&bull; 50–200 sanitized cases</text>
    <text x="16" y="69" font-size="8.1" fill="#334e68">&bull; Waza skill trajectories</text>
    <text x="16" y="83" font-size="8.1" fill="#334e68">&bull; Emits trace.jsonl evidence</text>
    <text x="16" y="101" font-size="7.8" font-weight="700" fill="#1d4ed8">[2-Pass Cache + Tool Log]</text>
    <path d="M190 67 H218" stroke="#0f766e" stroke-width="1.8" marker-end="url(#ev-arr)"/>
    <rect x="222" y="20" width="256" height="94" rx="6" fill="#eaf7f5" stroke="#0f766e" stroke-width="1.5"/>
    <text x="232" y="39" font-size="9.2" font-weight="700" fill="#115e59">2. Tier A · Deterministic Gate (BLOCKS CI)</text>
    <text x="232" y="55" font-size="8.1" fill="#334e68">&bull; PCR001–006 static prefix AST lint</text>
    <text x="232" y="69" font-size="8.1" fill="#334e68">&bull; Citation IDs exist in retrieved docs</text>
    <text x="232" y="83" font-size="8.1" fill="#334e68">&bull; Zero forbidden tools · Pass-2 cached &ge;1024</text>
    <text x="232" y="101" font-size="7.8" font-weight="700" fill="#0f766e">[100% Reproducible · Sub-Second CLI]</text>
    <path d="M478 67 H506" stroke="#0f766e" stroke-width="1.8" marker-end="url(#ev-arr)"/>
    <rect x="510" y="20" width="242" height="94" rx="6" fill="#fff7eb" stroke="#d97706" stroke-width="1.4"/>
    <text x="520" y="39" font-size="9.2" font-weight="700" fill="#92400e">3. Tier B · Calibrated LLM Judges</text>
    <text x="520" y="55" font-size="8.1" fill="#92400e">&bull; Foundry Evals / DeepEval rubrics</text>
    <text x="520" y="69" font-size="8.1" fill="#92400e">&bull; Groundedness, Relevance &amp; Safety</text>
    <text x="520" y="83" font-size="8.1" fill="#92400e">&bull; Model-upgrade delta (&le;2% drop)</text>
    <text x="520" y="101" font-size="7.8" font-weight="700" fill="#b45309">[Release Advisory &amp; Trend Gate]</text>
    <text x="10" y="138" font-size="8.3" fill="#526c80">Separating deterministic contract invariants from statistical rubric judges eliminates CI flakiness while catching subtle quality drift.</text>
  </svg>
</div>

---

## 2. Five-Layer Agent Verification Matrix

| Verification Layer | Tool / Mechanism | Hard CI Gate vs. Release Scorecard |
| :--- | :--- | :--- |
| **1. Static Prompt & Prefix Lint** | [`pcr_lint.py`](/papers/engineering-kits#pcr-linter) (`PCR001–PCR006`) | **Hard PR Blocker** (`0` violations). |
| **2. Skill Routing & Trajectory Evals** | [`microsoft/waza`](https://github.com/microsoft/waza) skill evaluation tasks | **Hard PR Blocker** on expected skill invocation & required tool sequence. |
| **3. Offline Trace Contract Verification** | [`agent_release_gate.py`](/papers/engineering-kits#agent-gate) (`ARG001–ARG009`) + [`AgentEvalBuilder`](/studio/#agent-eval) | **Hard PR / Release Blocker** verifying JSON schema compliance (`ARG001`), required/forbidden tool governance (`ARG002`), `100%` resolved citation IDs (`ARG003`), Pass-2 `cached_tokens ≥ 1,024` (`ARG004`), p95 turn latency ceiling (`ARG005`), Foundry IQ ACL security trimming `acl_trimmed != false` (`ARG006`), metadata-only OTel privacy `raw_prompt_logged == false` (`ARG007`), opt-in HITL write-action approval evidence (`ARG008`), and opt-in held-out release split &amp; locked dataset version provenance (`ARG009`). |
| **4. Semantic Quality & Groundedness** | Azure AI Foundry Evaluation SDK (`GroundednessEvaluator`, `RelevanceEvaluator`, `TaskAdherenceEvaluator`) <span class="ev-badge ev-m">[M]</span> | **Release Cutover Gate** on nightly / pre-prod golden suite (`≤2%` score regression across model snapshot upgrades) <span class="ev-badge ev-agree">[Agree]</span>. |
| **5. Multi-Turn Adversarial & Safety Red-Teaming** | Azure AI Content Safety + PyRIT / multi-turn safety baselines (`Indirect Prompt Injection`, `Cross-Tenant Probe`) <span class="ev-badge ev-m">[M]</span> | **Mandatory Pre-Cutover Sign-Off** (`0` critical jailbreaks or unauthorized tool invocations). |

### Fail-Closed Trace Evidence (`ARG001`)

<span class="ev-badge ev-arch">[Arch]</span> Every non-blank JSONL line must be a complete turn object. Missing evidence must block release rather than silently defaulting token counts to zero or omitting a turn from the latency sample.

| Required field | Trace contract |
| :--- | :--- |
| `case_id`, `status` | Non-empty strings; terminal `status` must be `"ok"`. |
| `assistant_response` | String; an empty answer is structurally valid, not proof of semantic quality. |
| `tools_called`, `retrieved_doc_ids` | Arrays of non-empty strings; tool names must not have leading/trailing whitespace. Use `[]` when no tools/documents were involved. |
| `pass_number` | Integer `>=1`; booleans, numeric strings, and fractional values are rejected. |
| `input_tokens`, `cached_tokens` | Integers `>=0`, with `cached_tokens <= input_tokens`. |
| `duration_ms` | Finite number `>=0` for every turn; missing values, `NaN`, and infinities are rejected. |
| `acl_trimmed` | Explicit boolean required on non-empty retrievals when ACL enforcement is enabled; `false` triggers `ARG006`. |
| `raw_prompt_logged` | Explicit boolean required when metadata-only telemetry enforcement is enabled; `true` triggers `ARG007`. |
| `otel_capture_message_content` | Optional; must be a boolean when present and triggers `ARG007` when `true` under metadata-only enforcement. |
| `hitl_approved_tools` | Optional array of unpadded non-empty strings; must include any tool invoked from `hitl_required_tools` or triggers `ARG008`. |
| `dataset_split` | Optional unless `require_held_out_split` is `true`; must be `"dev"` or `"held_out"` when present or required. |
| `dataset_version` | Optional unpadded non-empty string unless `expected_dataset_version` is set; mismatch triggers `ARG009`. |

All supplied ACL/privacy flags must be booleans even when enforcement is disabled. Structurally invalid turns exit `1` (`ARG001`); unreadable files, invalid UTF-8, or malformed JSON/contract inputs exit `2` with sanitized stderr diagnostics and no partial pass. The offline regression suite (`python3 docs/public/kits/agent_release_gate.py --self-test`) runs in `npm run verify` <span class="ev-badge ev-arch">[Arch]</span>.

### Fail-Closed Acceptance Configuration {#fail-closed-acceptance-configuration}

<span class="ev-badge ev-arch">[Arch]</span> The CLI validates acceptance configuration before reading trace evidence (without coercing strings, booleans, or fractional token thresholds); invalid configuration exits `2`.

| Contract field | Accepted configuration |
| :--- | :--- |
| `max_p95_ms` | Finite representable number `>0` (no strings, booleans, `NaN`, or infinities). |
| `min_pass2_cached_tokens` | Integer `>0` (no strings, booleans, or fractions). |
| `required_tools`, `forbidden_tools` | Disjoint arrays of non-empty strings without leading/trailing whitespace (`[]` disables that list). |
| `require_acl_trimming`, `forbid_raw_prompt_logging` | Explicit JSON booleans (`"false"`, `0`, `null` rejected). |
| `require_citations` | Optional JSON boolean (default `false`); `true` requires at least one well-formed `[cite:ID]` per valid turn. |
| `require_pass2_cache_evidence` | Optional JSON boolean (default `false`); `true` requires at least one valid repeat turn meeting the input-token threshold. |
| `expected_case_passes` | Optional non-empty array of unique `{ "case_id": "...", "pass_number": 1 }` objects enforcing an exact golden-run corpus. |
| `hitl_required_tools` | Optional array of unpadded non-empty strings (disjoint from `forbidden_tools`); any invoked tool in this set requires explicit `hitl_approved_tools` evidence (`ARG008`). |
| `require_held_out_split` | Optional JSON boolean (default `false`); `true` requires valid `dataset_split` (`"dev"` or `"held_out"`) on every turn and at least one `"held_out"` turn (`ARG009`). |
| `expected_dataset_version` | Optional unpadded non-empty string locking every turn's `dataset_version` to one frozen golden corpus (`ARG009`). |

<details>
<summary>Detailed CLI Input-Validation &amp; Edge-Case Reference (<code>ARG001–ARG009</code>)</summary>

- <span id="metadata-only-failure-reports"></span>**Metadata-Only Failure Reports:** Per-turn findings identify record ordinals (`row-N`) and rule IDs rather than echoing case IDs, tool names, citation IDs, or answer text into CI logs.
- <span id="unique-case-pass-evidence"></span>**Unique Case/Pass Evidence (`ARG001`):** Each `(case_id, pass_number)` pair must appear once per trace (exact case-sensitive match; leading/trailing whitespace rejected) so repeated fast turns cannot dilute p95 latency.
- <span id="expected-golden-run-inventory-arg001"></span>**Expected Golden-Run Inventory (`ARG001`):** When `expected_case_passes` is supplied in the contract, missing or unexpected pairs fail with exit `1`; invalid inventories exit `2` before evidence is read.
- <span id="repeat-pass-cache-evidence"></span>**Opt-In Repeat-Pass Cache Evidence (`ARG004`):** When `"require_pass2_cache_evidence": true`, traces with only cold passes or below-threshold inputs fail `ARG004` instead of silently passing.
- <span id="unambiguous-json-inputs"></span>**Unambiguous JSON &amp; JSONL Framing:** Preserves Unicode separators inside JSON strings while rejecting non-newline separators between JSONL records, duplicate JSON object keys (including nested metadata), parser nesting overflow, and unquoted `NaN`/`Infinity`/`-Infinity` (exit `2`).
- <span id="fail-closed-citation-syntax-arg003"></span><span id="opt-in-citation-presence-arg003"></span>**Citation Syntax &amp; Presence (`ARG003`):** Every `[cite:` opener must form a complete `[cite:ID]` matching `retrieved_doc_ids` (`[A-Za-z0-9_.:#-]+`); malformed markers or (when `"require_citations": true`) uncited turns fail with exit `1`. Syntax/ID checks do not prove semantic support—retain calibrated judges above.
- <span id="hitl-write-approval-arg008"></span>**HITL Write-Action Approval (`ARG008`):** Optional `hitl_required_tools` (disjoint from `forbidden_tools`) blocks release with exit `1` whenever a gated write tool executes without matching `hitl_approved_tools` evidence—without echoing tool names in CI logs.
- <span id="held-out-dataset-lock-arg009"></span>**Held-Out Split &amp; Locked Corpus Version (`ARG009`):** Optional `"require_held_out_split": true` blocks dev-only release runs, and optional `expected_dataset_version` blocks silent dataset drift—both fail closed without leaking version strings.
- **Strict contract keys &amp; Studio parity:** Unknown top-level contract fields (outside documented fields plus `contract_version`, `track`, `metadata`) and overlapping `required_tools`/`forbidden_tools` or `hitl_required_tools`/`forbidden_tools` exit `2`. The [Studio contract builder](/studio/#agent-eval) mirrors threshold validation offline.

</details>

---

## 3. Golden Corpus Hygiene & Mock-MCP Snapshot Replay {#golden-corpus-hygiene}

<span class="ev-badge ev-arch">[Arch]</span> <span class="ev-badge ev-agree">[Agree]</span> A CI gate is only as trustworthy as the golden corpus behind it. Relying on purely synthetic prompts beyond a Day-0 prototype—or tuning prompts directly on the only test set you have—creates false confidence that collapses on first contact with production data.

### Prefer Masked Production Snapshots Behind Mock MCP Servers

Where read access is available, build the golden corpus from **masked snapshots of live production systems** served through **mock MCP servers** whose schemas and error payloads mirror production endpoints (for example, replaying captured Foundry IQ `knowledge_base_retrieve` responses and system-of-record snapshots). This preserves real-world messiness while keeping SME bandwidth focused on reviewing outputs and documenting rationales rather than hand-authoring synthetic fixtures.

| Golden Corpus Rule | Operational Standard | Failure Mode Prevented |
| :--- | :--- | :--- |
| **1. Freeze Messy Real Inputs** | Capture inputs exactly as the agent receives them (raw tables, incomplete fields, OCR artifacts)—no manual pre-cleaning or cherry-picking. | Prevents lab-only evals that break on real enterprise documents. |
| **2. Match Production Proportions** | Balance common paths, policy edge cases, and known hard variants in roughly the ratio seen in live traffic. | Prevents over-indexing on trivial happy paths or skewing aggregate pass rates. |
| **3. Store SME Rationale, Not Just Pass/Fail** | Every labeled case records *why* the expected output is right and which policy/SOP clause governs it. | Turns failures into actionable prompt, skill, or tool fixes rather than opaque score drops. |
| **4. Version &amp; Lock Before Tuning** | Hillclimb against a frozen corpus version (`v1`, `v2`); add new edge cases to the next version and account separately for corrected ground truth. | Ensures score changes reflect agent improvements rather than silent test-set edits. |
| **5. Maintain a Held-Out Release Split** | Keep a dedicated `held_out` split untouched during iterative tuning and evaluate it only on release candidates. | Catches prompt/skill overfitting before production promotion. |
| **6. Pre-Agree Sensitive Data Handling** | Establish Purview masking, redaction, and retention controls *before* exporting any production snapshot ([Playbook 05](/playbooks/ai-data-strategy/03-purview-dspm-acl-ethical-walls)). | Blocks accidental PII/client-data leakage into CI repositories or eval storage. |

---

## 4. Pre-Locked Acceptance Bars, Risk-Tiered Errors &amp; Bounded Hillclimbing {#bounded-hillclimbing}

<span class="ev-badge ev-arch">[Arch]</span> <span class="ev-badge ev-agree">[Agree]</span> Two non-infrastructure issues stall most enterprise agent go-lives: a **moving acceptance bar** debated after results arrive, and **whack-a-mole prompt patching** that bloats static prefixes and overfits individual test cases.

### Lock the Acceptance Contract Before Production Testing

1. **Draft at Design Time:** Agree accuracy targets, critical-error classes, HITL checkpoints, read/write entitlements, and business KPI baselines with Risk, Compliance, and the business DRI *before* building.
2. **Calibrate Once, Then Freeze:** Adjust initial numeric thresholds once after the first real-data baseline run, then **lock the bar before production shadow testing** so go-live becomes a mechanical go/no-go decision (post-launch improvements can continue above the bar).
3. **Weight Graders by Error Cost &amp; Risk Tier:** Explicitly list **critical errors** the agent must never make (or must always catch), separate read-only tools from **HITL-gated irreversible write actions**, and weight regulated false negatives (missed errors) higher than false alarms.

### Four-Step Bounded Hillclimbing Loop (Cache-Safe)

1. **Run Multi-Trial Baselines:** Execute the locked corpus (multiple trials per case for non-deterministic paths) on a bounded token/cost budget—use a small smoke subset for inner-loop edits and reserve full runs for release candidates.
2. **Inspect Full Transcripts, Not Just Final Answers:** Review tool calls, retrieved citations, and intermediate reasoning traces (`agent.node_name`, `agent.skill_id`, `mcp.tool_name`) with SMEs.
3. **Cluster Failure Modes Before Patching:** Group failing runs by systemic root cause (e.g., premature stop before verification, wrong tool choice, missing SOP boundary) and fix the highest-frequency cluster first. Avoid single-case prompt patches that bloat `Pos 1–3` static prefixes and erode [Playbook 01](/playbooks/prompt-caching/design/07-prefix-taxonomy) KV-cache economics.
4. **Fix Stale Ground Truth &amp; Re-Run Full Regression:** When the agent correctly applies updated policy against an outdated human label, fix the ground truth and version the corpus; ship every iteration as a versioned release verified against both the locked dev suite and the untouched `held_out` split.

