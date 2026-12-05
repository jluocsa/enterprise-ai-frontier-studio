<script setup lang="ts">
import { computed, ref } from 'vue'
import { withBase } from 'vitepress'

type RingFilter = 'all' | 'adopt' | 'architect' | 'retire'

const activeRing = ref<RingFilter>('all')

interface RadarEntry {
  code: string
  ring: 'adopt' | 'architect'
  ringLabel: 'ADOPT NOW' | 'ARCHITECT CAREFULLY'
  quadrant: string
  tone: 'blue' | 'violet' | 'teal' | 'amber' | 'emerald' | 'cyan'
  title: string
  rationale: string
  retirePattern: string
  adoptPattern: string
  benchmark: string
  verificationRef: string
  simulatorHref: string
  simulatorLabel: string
  blueprintHref: string
  blueprintLabel: string
  kitHref: string
  kitLabel: string
}

const radarEntries: RadarEntry[] = [
  {
    code: 'RADAR 01 · CAPACITY & INFERENCE ECONOMICS',
    ring: 'adopt',
    ringLabel: 'ADOPT NOW',
    quadrant: 'GPT-5.6 / GPT-6 / GPT-6.1',
    tone: 'blue',
    title: 'Deterministic Pos 1–6 KV Prefix Engineering & Two-Regime PTU Sizing',
    rationale:
      'In reasoning-model production workloads, prompt ordering directly governs reserved PTU capacity. Dynamic tokens near Position 1 zero out KV reuse and force 2.5×+ over-provisioning.',
    retirePattern:
      'Per-request timestamps/user IDs near Position 1, unsorted tools[], unsharded >15 RPM prompt families, and flat peak-provisioned PTU reservations.',
    adoptPattern:
      'Strict T0 → L2 → L1 → Volatile Tail ordering, deterministic prompt_cache_key sharding (N = ⌈RPM ÷ 12⌉), two-regime normalized TPM weights, and PTU-M baseline + PAYG burst spillover.',
    benchmark: '2.56× PTU spike eliminated · 71% seasonal filing-cliff TCO saved',
    verificationRef: '[M] Learn PTU & Prompt Caching Specs · PCR001–PCR006',
    simulatorHref: '/studio/#ptu',
    simulatorLabel: 'PTU & TCO Simulator',
    blueprintHref: '/playbooks/prompt-caching/start/01-executive-thesis',
    blueprintLabel: 'Blueprint 01',
    kitHref: '/papers/engineering-kits#pcr-linter',
    kitLabel: 'pcr_lint.py',
  },
  {
    code: 'RADAR 02 · GATEWAY & MULTI-REGION RESILIENCY',
    ring: 'adopt',
    ringLabel: 'ADOPT NOW',
    quadrant: 'APIM AI GATEWAY & BCP',
    tone: 'cyan',
    title: 'Managed-Identity APIM Retry-After Spillover & Cold-Cache-Proof BCP',
    rationale:
      'Direct SDK connections cannot absorb 429 saturation or regional failovers without exposing users to failures—and secondary stamps fail when cold 0%-hit KV caches double TPM draw during cutover.',
    retirePattern:
      'Direct client-to-Foundry API keys, buffered HTTP responses stalling SSE streams, leaked GPT-5.6 PTU-M breakpoints, and untested paper DR plans.',
    adoptPattern:
      'Azure APIM AI Gateway with Managed Identity RBAC, Retry-After 429/503 circuit breakers, buffer-response="false" SSE, out-of-band x-cost-center OTel, Data Zone residency, and PAYG cold-cache surge buffers.',
    benchmark: '<15s gateway failover RTO · Zero 429s surfaced below spillover cap',
    verificationRef: '[M] APIM GenAI & Foundry Residency Specs · G1–G12 & B1–B12',
    simulatorHref: '/studio/#apim',
    simulatorLabel: 'APIM XML & BCP Builders',
    blueprintHref: '/playbooks/apim-gateway/01-executive-thesis',
    blueprintLabel: 'Blueprints 02 & 03',
    kitHref: '/papers/engineering-kits#apim-policy',
    kitLabel: 'APIM Policy XML + KQL',
  },
  {
    code: 'RADAR 03 · AGENTIC RUNTIMES',
    ring: 'adopt',
    ringLabel: 'ADOPT NOW',
    quadrant: 'ACA MICROVMS & AG-UI',
    tone: 'violet',
    title: '3-Tier MicroVM-Sandboxed App-Operating Agents over AG-UI SSE',
    rationale:
      'Agents that execute code, invoke tools, and mutate live enterprise records cannot safely share in-process web containers across concurrent tenant sessions.',
    retirePattern:
      'In-process Python/Node tool execution inside shared web app tiers, passive chat sidebars disconnected from app state, and buffered multi-turn streaming.',
    adoptPattern:
      'Three-tier boundary separating stateless orchestrators from ephemeral Azure Container Apps (ACA) Dynamic Sessions microVMs, line-by-line AG-UI SSE streaming, and Foundry IQ MCP retrieval.',
    benchmark: '100% microVM session isolation · ≥95% grounded citation precision',
    verificationRef: '[M] ACA Dynamic Sessions & Foundry IQ · A1–A12',
    simulatorHref: '/studio/#agent-eval',
    simulatorLabel: 'ACA Sandbox Pool Builder',
    blueprintHref: '/playbooks/agentic-rag-evals/02-sandboxed-agent-harness',
    blueprintLabel: 'Blueprint 04',
    kitHref: '/papers/engineering-kits#agent-gate',
    kitLabel: 'agent_release_gate.py',
  },
  {
    code: 'RADAR 04 · AI DATA PLANE & GOVERNANCE',
    ring: 'adopt',
    ringLabel: 'ADOPT NOW',
    quadrant: 'FABRIC IQ · PURVIEW · COSMOS',
    tone: 'emerald',
    title: 'Tri-Store Grounding with Purview DSPM Labels & ≤5m ACL Tombstoning',
    rationale:
      'Flattening structured BI tables into vector stores causes KPI hallucinations, while stale crawler syncs and stripped sensitivity labels create immediate regulated oversharing exposure.',
    retirePattern:
      'Single flat vector DB ingesting structured BI and unstructured docs together, periodic 24-hour ACL re-crawls, and immutable vector schemas causing rebuild cliffs.',
    adoptPattern:
      'Route structured KPIs to Microsoft Fabric / OneLake & Fabric IQ (dedicated interactive F-SKU), unstructured corpora to AI Search aliases, and agent memory to tenant-partitioned Cosmos DB DiskANN + RRF under Purview DSPM.',
    benchmark: '≤5m regulated ACL revocation · 100% Purview sensitivity label inheritance',
    verificationRef: '[M] Fabric IQ, Purview DSPM & Cosmos DiskANN · DRG001–DRG007',
    simulatorHref: '/studio/#data-strategy',
    simulatorLabel: 'AI Data Strategy Advisor',
    blueprintHref: '/playbooks/ai-data-strategy/01-executive-thesis',
    blueprintLabel: 'Blueprint 05',
    kitHref: '/papers/engineering-kits#data-gate',
    kitLabel: 'data_readiness_gate.py',
  },
  {
    code: 'RADAR 05 · CI/CD EVALS & AI SAFETY',
    ring: 'adopt',
    ringLabel: 'ADOPT NOW',
    quadrant: 'DETERMINISTIC CONTRACTS & RED-TEAMING',
    tone: 'amber',
    title: 'Deterministic CI Acceptance Contracts + Multi-Turn Safety Suites',
    rationale:
      'Aggregate accuracy hides catastrophic regressions—models can score well on single-turn prompts while allowing policy violations under role-play, language mixing, or stateful confirmation.',
    retirePattern:
      'Manual spot-checks and non-deterministic LLM-as-a-judge CI checks that flake across runs and miss multi-turn adversarial bypasses.',
    adoptPattern:
      'Enforce deterministic CI contracts (ARG001–ARG007 for citations, tool allowlists, Pass-2 cache hits & p95 latency) paired with reproducible multi-turn adversarial suites measuring unsafe-allow vs. over-refusal.',
    benchmark: '0 critical contract regressions · Per-mutation unsafe-allow visibility',
    verificationRef: '[Arch] 7-Layer Eval Pipeline · ARG001–ARG007 & gen_ai.* OTel',
    simulatorHref: '/studio/#agent-eval',
    simulatorLabel: 'Eval Contract Builder',
    blueprintHref: '/playbooks/agentic-rag-evals/04-deterministic-eval-contracts',
    blueprintLabel: 'Eval Contracts Blueprint',
    kitHref: '/papers/engineering-kits#agent-gate',
    kitLabel: 'agent_release_gate.py',
  },
  {
    code: 'RADAR 06 · MULTI-AGENT ORCHESTRATION',
    ring: 'architect',
    ringLabel: 'ARCHITECT CAREFULLY',
    quadrant: 'AGENT FRAMEWORK · MCP · CRITIC LOOPS',
    tone: 'teal',
    title: 'Privilege-Separated Multi-Agent Critic Graphs & Bounded Autonomy',
    rationale:
      'Unbounded autonomous agent swarms amplify token spend and compound silent hallucinations. Multi-agent architectures succeed in production only with strict role boundaries and independent verification.',
    retirePattern:
      'Monolithic mega-prompt agents with unrestricted write tools, unverified autonomous merges/actions, and unbudgeted recursive loops.',
    adoptPattern:
      'Compose narrow specialist agents on Microsoft Agent Framework + MCP with gated deep-dive triggers, deterministic executors, and an independent read-only Critic / ARB agent emitting structured pass/fail verdicts.',
    benchmark: 'Zero unreviewed autonomous writes · Deterministic JSON verdict gates',
    verificationRef: '[Arch] Privilege-Separated Dual-Agent Pattern · A1–A12',
    simulatorHref: '/studio/#triage',
    simulatorLabel: '30-Min Boundary Triage',
    blueprintHref: '/architectures/#autonomous-governance-engine',
    blueprintLabel: 'Dual-Agent Blueprint',
    kitHref: '/papers/migration-readiness-checklist',
    kitLabel: '64-Gate Checklists',
  },
]

const retireMatrix = [
  { legacy: 'Dynamic timestamps or user IDs in Position 1', risk: '0% KV cache reuse · 2.56× PTU reservation spike', replacement: 'Pos 1–6 Scope × Volatility prefix + pcr_lint.py' },
  { legacy: 'Direct client SDK calls with static API keys', risk: 'HTTP 429 storms · Uncontrolled FinOps spend · Secret sprawl', replacement: 'APIM AI Gateway · Managed Identity · Retry-After spillover' },
  { legacy: 'In-process untrusted agent tool execution', risk: 'Cross-session memory & credential bleed across tenants', replacement: '3-tier ACA Dynamic Sessions microVMs + AG-UI SSE' },
  { legacy: 'Flat vector dumps of structured BI tables', risk: 'Hallucinated financial/KPI math · Stripped Purview labels', replacement: 'Fabric IQ (dedicated F-SKU) + AI Search + Cosmos DiskANN' },
  { legacy: 'LLM-only vibe checks as CI merge gates', risk: 'Flaky builds · Missed multi-turn adversarial jailbreaks', replacement: 'Deterministic ARG001–007 contracts + multi-turn safety evals' },
  { legacy: 'Untested regional DR runbooks without surge math', risk: '2×+ cold-cache failover TPM spike knocks out DR stamp', replacement: 'PAYG cold-cache surge buffer + quarterly Game-Day drills' },
]

const filteredEntries = computed(() => {
  if (activeRing.value === 'all') return radarEntries
  if (activeRing.value === 'retire') return []
  return radarEntries.filter(e => e.ring === activeRing.value)
})
</script>

<template>
  <div class="ar-page">
    <section class="ar-hero">
      <div class="ar-hero-bg" aria-hidden="true"></div>
      <div class="ms-container ar-hero-inner">
        <div class="ms-eyebrow">
          <span class="ms-eyebrow-dot"></span>
          <span>2026 MICROSOFT FOUNDRY ARCHITECTURE RADAR &middot; ADOPT &middot; ARCHITECT &middot; RETIRE</span>
        </div>
        <h1 class="ar-title">
          Enterprise AI Architecture Radar
          <span class="ms-hero-accent">Production Standards Replacing 2024–25 Pilot Patterns</span>
        </h1>
        <p class="ar-lead">
          An evidence-backed architectural assessment for enterprise platform teams running Microsoft Foundry at scale.
          Every recommendation separates <strong>what to adopt immediately</strong>, <strong>where strict boundaries are mandatory</strong>,
          and <strong>which legacy pilot patterns to retire</strong>—backed directly by live simulators, <code>[M]</code> Learn
          citations, and MIT CI gates.
        </p>

        <div class="ar-pills" role="group" aria-label="Filter Architecture Radar by recommendation ring">
          <button type="button" :class="['ar-pill', { active: activeRing === 'all' }]" @click="activeRing = 'all'">
            All Rings (6 Standards + Retire Matrix)
          </button>
          <button type="button" :class="['ar-pill', { active: activeRing === 'adopt' }]" @click="activeRing = 'adopt'">
            Adopt Now (5)
          </button>
          <button type="button" :class="['ar-pill', { active: activeRing === 'architect' }]" @click="activeRing = 'architect'">
            Architect Carefully (1)
          </button>
          <button type="button" :class="['ar-pill', { active: activeRing === 'retire' }]" @click="activeRing = 'retire'">
            Retire Legacy Patterns (6)
          </button>
        </div>
      </div>
    </section>

    <section class="ar-body">
      <div class="ms-container">
        <div v-if="filteredEntries.length > 0" class="ar-list">
          <article v-for="e in filteredEntries" :key="e.code" :class="['ar-card', `tone-${e.tone}`]">
            <div class="ar-card-top">
              <span class="ar-code">{{ e.code }} &middot; {{ e.quadrant }}</span>
              <span :class="['ar-ring-badge', e.ring === 'adopt' ? 'is-adopt' : 'is-architect']">
                {{ e.ringLabel }}
              </span>
            </div>

            <h2 class="ar-card-title">{{ e.title }}</h2>
            <p class="ar-rationale">{{ e.rationale }}</p>

            <div class="ar-compare">
              <div class="ar-col ar-col-retire">
                <span class="ar-col-lbl">Retire Legacy Pattern</span>
                <p>{{ e.retirePattern }}</p>
              </div>
              <div class="ar-col ar-col-adopt">
                <span class="ar-col-lbl">2026 Production Standard</span>
                <p>{{ e.adoptPattern }}</p>
              </div>
            </div>

            <div class="ar-proof">
              <div>
                <span class="ar-proof-kicker">MEASURED PRODUCTION BENCHMARK</span>
                <strong>{{ e.benchmark }}</strong>
              </div>
              <span class="ar-proof-ref">{{ e.verificationRef }}</span>
            </div>

            <div class="ar-actions">
              <a class="ms-btn ms-btn-primary" :href="withBase(e.simulatorHref)">
                Run Simulator: {{ e.simulatorLabel }} &rarr;
              </a>
              <a class="ms-btn ms-btn-secondary" :href="withBase(e.blueprintHref)">
                Read {{ e.blueprintLabel }} &rarr;
              </a>
              <a class="ms-btn ms-btn-ghost" :href="withBase(e.kitHref)">
                MIT Gate: {{ e.kitLabel }} &rarr;
              </a>
            </div>
          </article>
        </div>

        <!-- Retire Legacy Patterns Summary Table -->
        <div v-if="activeRing === 'all' || activeRing === 'retire'" class="ar-retire-sec">
          <span class="ar-retire-kicker">DEPRECATION REGISTER &middot; RETIRE IMMEDIATELY IN PRODUCTION</span>
          <h2 class="ar-retire-h2">Six Legacy 2024–25 AI Pilot Patterns to Retire</h2>
          <div class="ar-table-wrap">
            <table class="ar-table">
              <thead>
                <tr>
                  <th>Legacy Pattern (Retire)</th>
                  <th>Production Failure Mode</th>
                  <th>2026 Frontier Studio Replacement</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="row in retireMatrix" :key="row.legacy">
                  <td><strong>{{ row.legacy }}</strong></td>
                  <td>{{ row.risk }}</td>
                  <td class="ar-rep-cell">{{ row.replacement }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.ar-page { width: 100%; color: var(--vp-c-text-1); }
.ar-hero { position: relative; overflow: hidden; padding: 50px 0 38px; background: var(--ms-hero-bg); border-bottom: 1px solid var(--ms-border-subtle); }
.ar-hero-bg { position: absolute; inset: 0; background-image: linear-gradient(to right, var(--ms-hero-grid-line) 1px, transparent 1px), linear-gradient(to bottom, var(--ms-hero-grid-line) 1px, transparent 1px); background-size: 36px 36px; mask-image: radial-gradient(ellipse 88% 78% at 50% 24%, #000 45%, transparent 100%); -webkit-mask-image: radial-gradient(ellipse 88% 78% at 50% 24%, #000 45%, transparent 100%); pointer-events: none; }
.ar-hero-inner { position: relative; z-index: 1; }
.ar-title { margin: 0 0 14px; font-size: clamp(2rem, 3.3vw, 2.95rem); font-weight: 700; line-height: 1.12; letter-spacing: -0.028em; }
.ar-lead { margin: 0 0 24px; max-width: 840px; font-size: 1.03rem; line-height: 1.64; color: var(--vp-c-text-2); }
.ar-lead strong { color: var(--vp-c-text-1); }
.ar-pills { display: flex; flex-wrap: wrap; gap: 8px; }
.ar-pill { padding: 7px 15px; border-radius: 999px; border: 1px solid var(--ms-border-subtle); background: var(--ms-surface-card); color: var(--vp-c-text-2); font-family: inherit; font-size: 0.81rem; font-weight: 600; cursor: pointer; transition: all 0.14s ease; }
.ar-pill:hover { border-color: var(--vp-c-brand-1); color: var(--vp-c-brand-1); }
.ar-pill.active { background: #0078d4; border-color: #0078d4; color: #ffffff; }
.ar-body { padding: 42px 0 64px; background: var(--vp-c-bg); }
.ar-list { display: flex; flex-direction: column; gap: 22px; margin-bottom: 44px; }
.ar-card { padding: 24px 26px; border-radius: 12px; border: 1px solid var(--ms-border-subtle); border-top: 3px solid #0078d4; background: var(--ms-surface-card); box-shadow: var(--ms-shadow-sm); }
.ar-card.tone-violet { border-top-color: #7c3aed; }
.ar-card.tone-teal { border-top-color: #0f766e; }
.ar-card.tone-amber { border-top-color: #d97706; }
.ar-card.tone-emerald { border-top-color: #059669; }
.ar-card.tone-cyan { border-top-color: #0284c7; }
.ar-card-top { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 8px; margin-bottom: 10px; }
.ar-code { font-size: 0.71rem; font-weight: 700; letter-spacing: 0.065em; color: var(--vp-c-brand-1); }
.ar-ring-badge { font-size: 0.69rem; font-weight: 750; letter-spacing: 0.06em; padding: 3px 10px; border-radius: 999px; }
.ar-ring-badge.is-adopt { background: rgba(15, 118, 110, 0.12); color: var(--ms-accent-teal); }
.ar-ring-badge.is-architect { background: rgba(180, 83, 9, 0.12); color: var(--ms-accent-amber); }
.ar-card-title { margin: 0 0 8px !important; padding: 0 !important; border: none !important; font-size: 1.24rem; font-weight: 680; line-height: 1.28; }
.ar-rationale { margin: 0 0 16px; font-size: 0.93rem; line-height: 1.6; color: var(--vp-c-text-2); }
.ar-compare { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; margin-bottom: 16px; }
@media (max-width: 760px) { .ar-compare { grid-template-columns: 1fr; } }
.ar-col { padding: 13px 15px; border-radius: 8px; border: 1px solid var(--ms-border-subtle); }
.ar-col-retire { background: rgba(220, 38, 38, 0.045); border-left: 3px solid #dc2626; }
.ar-col-adopt { background: rgba(15, 118, 110, 0.06); border-left: 3px solid #0f766e; }
.ar-col-lbl { display: block; font-size: 0.68rem; font-weight: 750; text-transform: uppercase; letter-spacing: 0.06em; margin-bottom: 5px; }
.ar-col-retire .ar-col-lbl { color: #b91c1c; }
.dark .ar-col-retire .ar-col-lbl { color: #fca5a5; }
.ar-col-adopt .ar-col-lbl { color: var(--ms-accent-teal); }
.ar-col p { margin: 0; font-size: 0.84rem; line-height: 1.54; color: var(--vp-c-text-1); }
.ar-proof { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px; padding: 11px 14px; margin-bottom: 16px; border-radius: 8px; border: 1px solid var(--ms-border-subtle); background: var(--vp-c-bg-soft); }
.ar-proof-kicker { display: block; font-size: 0.66rem; font-weight: 700; letter-spacing: 0.065em; color: var(--vp-c-brand-1); margin-bottom: 2px; }
.ar-proof strong { font-size: 0.9rem; color: var(--vp-c-text-1); }
.ar-proof-ref { font-size: 0.78rem; font-weight: 600; color: var(--vp-c-text-2); }
.ar-actions { display: flex; flex-wrap: wrap; gap: 10px; }
.ar-retire-sec { padding: 26px 28px; border-radius: 12px; border: 1px solid var(--ms-border-subtle); border-top: 3px solid #dc2626; background: var(--ms-surface-card); box-shadow: var(--ms-shadow-sm); }
.ar-retire-kicker { display: block; font-size: 0.7rem; font-weight: 750; letter-spacing: 0.075em; color: #b91c1c; margin-bottom: 5px; }
.dark .ar-retire-kicker { color: #fca5a5; }
.ar-retire-h2 { margin: 0 0 16px !important; padding: 0 !important; border: none !important; font-size: 1.38rem; font-weight: 680; }
.ar-table-wrap { overflow-x: auto; }
.ar-table { width: 100%; border-collapse: collapse; font-size: 0.85rem; }
.ar-table th { text-align: left; padding: 10px 12px; border-bottom: 2px solid var(--ms-border-subtle); font-size: 0.74rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.04em; color: var(--vp-c-text-2); }
.ar-table td { padding: 11px 12px; border-bottom: 1px solid var(--ms-border-subtle); vertical-align: top; line-height: 1.48; }
.ar-rep-cell { color: var(--ms-accent-teal); font-weight: 600; }
</style>
