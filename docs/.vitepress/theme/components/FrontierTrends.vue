<script setup lang="ts">
import { computed, ref } from 'vue'
import { withBase } from 'vitepress'

type Lens = 'all' | 'economics' | 'agents' | 'governance'

const activeLens = ref<Lens>('all')

interface TrendItem {
  num: string
  lens: Exclude<Lens, 'all'>
  horizon: string
  tone: 'blue' | 'violet' | 'teal' | 'amber' | 'emerald' | 'cyan'
  title: string
  thesis: string
  legacyWay: string
  frontierWay: string
  proofMetric: string
  proofSource: string
  liveToolHref: string
  liveToolLabel: string
  blueprintHref: string
  blueprintLabel: string
  showcaseHref: string
  showcaseLabel: string
  showcaseExternal?: boolean
}

const trends: TrendItem[] = [
  {
    num: 'TREND 01 · REASONING MODEL ECONOMICS',
    lens: 'economics',
    horizon: '2026 PRODUCTION IMPERATIVE',
    tone: 'blue',
    title: 'KV Prefix Engineering & Two-Regime PTU Sizing (GPT-5.6 → GPT-6 / 6.1)',
    thesis:
      'In the reasoning-model era, prompt engineering is capacity engineering. A single dynamic timestamp or unsorted tool schema near Position 1 destroys KV prefix reuse and inflates reserved PTUs by 2.5×+.',
    legacyWay:
      'Flat PAYG prompts with per-request timestamps, unsharded hot keys throttling at >15 RPM, and naive peak-provisioned PTU reservations burning budget off-season.',
    frontierWay:
      'Strict Pos 1–6 Scope × Volatility ordering, deterministic prompt_cache_key sharding (N = ⌈RPM ÷ 12⌉), two-regime normalized TPM math, and PTU-M baseline + APIM PAYG burst spillover.',
    proofMetric: '2.56× PTU spike eliminated · 71% seasonal filing-cliff TCO saved',
    proofSource: 'Playbook 01 (15 Chapters) + pcr_lint.py AST Scanner',
    liveToolHref: '/studio/#ptu',
    liveToolLabel: 'PTU & Spillover TCO Simulator',
    blueprintHref: '/playbooks/prompt-caching/start/01-executive-thesis',
    blueprintLabel: 'Read Playbook 01',
    showcaseHref: '/showcase/#frontier-decision-studio',
    showcaseLabel: 'Inspect Studio Platform',
  },
  {
    num: 'TREND 02 · APP-OPERATING AGENTS & AG-UI',
    lens: 'agents',
    horizon: 'NEXT-GEN UX & RUNTIME',
    tone: 'violet',
    title: 'MicroVM-Sandboxed App-Operating Agents over AG-UI Streaming',
    thesis:
      'Enterprises are moving past "chat sidebars bolted beside legacy UIs" toward embedded agents that navigate apps, mutate real records, and run untrusted tools inside ephemeral microVMs.',
    legacyWay:
      'In-process Python/Node tool execution inside shared web containers risking tenant bleed, coupled with buffered HTTP responses that stall streaming UX.',
    frontierWay:
      'Three-tier isolation: Stateless Orchestrator + Azure Container Apps (ACA) Dynamic Sessions microVMs + line-by-line AG-UI SSE proxying + Foundry IQ grounded citations.',
    proofMetric: '100% microVM session isolation · Zero buffered SSE stalls',
    proofSource: 'personal-assistant-agent-harness + Playbook 04',
    liveToolHref: '/studio/#agent-eval',
    liveToolLabel: 'ACA Sandbox Pool Builder',
    blueprintHref: '/playbooks/agentic-rag-evals/02-sandboxed-agent-harness',
    blueprintLabel: 'Read Sandbox Blueprint',
    showcaseHref: 'https://github.com/jluocsa/personal-assistant-agent-harness',
    showcaseLabel: 'personal-assistant-agent-harness ↗',
    showcaseExternal: true,
  },
  {
    num: 'TREND 03 · MULTI-AGENT CRITIC LOOPS & MCP',
    lens: 'agents',
    horizon: 'AGENTIC ORCHESTRATION',
    tone: 'teal',
    title: 'Multi-Agent Critic Pipelines on Microsoft Agent Framework + MCP',
    thesis:
      'Single-shot autonomous agents hallucinate and over-spend. 2026 production systems pair narrow specialist agents with gated deep-dive steps, deterministic executors, and independent self-review critics.',
    legacyWay:
      'Monolithic mega-prompt agents with unbounded tool loops, unverified summaries, and tight coupling to proprietary connector glue.',
    frontierWay:
      'Composable Microsoft Agent Framework (MAF) graphs (Analyzer → Gated Investigator → Deterministic Executor → Drafter → Independent Critic) wired over Model Context Protocol (MCP).',
    proofMetric: 'Zero unreviewed dispatches · Dual deterministic + MAF/MCP A/B parity',
    proofSource: 'oss-tracker-agent (★4) + oss-status-tracker + Dual-Agent Loop',
    liveToolHref: '/studio/#triage',
    liveToolLabel: '30-Min Architecture Triage',
    blueprintHref: '/playbooks/agentic-rag-evals/01-executive-thesis',
    blueprintLabel: 'Read Agentic Blueprint',
    showcaseHref: 'https://github.com/jluocsa/oss-tracker-agent',
    showcaseLabel: 'oss-tracker-agent ↗',
    showcaseExternal: true,
  },
  {
    num: 'TREND 04 · DETERMINISTIC EVALS & SAFETY',
    lens: 'governance',
    horizon: 'CI/CD AI RELIABILITY',
    tone: 'amber',
    title: 'Deterministic CI Eval Contracts + Multi-Turn Adversarial Safety',
    thesis:
      'Aggregate accuracy hides catastrophic failures. Shipping enterprise agents safely requires deterministic CI acceptance contracts alongside multi-turn adversarial red-teaming.',
    legacyWay:
      'Manual spot-checks and flaky LLM-as-a-judge scores that pass clean single-turn prompts while silently allowing policy bypasses under role-play or obfuscation.',
    frontierWay:
      'Deterministic CI contracts (ARG001–ARG007 verifying citations, tool allowlists, Pass-2 cache hits & p95 latency) paired with multi-turn mutation suites measuring unsafe-allow vs. over-refusal.',
    proofMetric: '0 critical contract regressions · Per-mutation safety visibility',
    proofSource: 'sentinel-evals + agent_release_gate.py + microsoft/waza',
    liveToolHref: '/studio/#agent-eval',
    liveToolLabel: 'Eval Contract Simulator',
    blueprintHref: '/playbooks/agentic-rag-evals/04-deterministic-eval-contracts',
    blueprintLabel: 'Read Eval Contracts',
    showcaseHref: 'https://github.com/jluocsa/sentinel-evals',
    showcaseLabel: 'sentinel-evals ↗',
    showcaseExternal: true,
  },
  {
    num: 'TREND 05 · UNIFIED AI DATA PLANE',
    lens: 'governance',
    horizon: 'DATA + GOVERNANCE CONVERGENCE',
    tone: 'emerald',
    title: 'Tri-Store Grounding: Fabric IQ + Foundry IQ + Purview DSPM + Cosmos DiskANN',
    thesis:
      'Dumping BI tables into flat vector indexes creates hallucinated KPIs and stripped security labels. The 2026 standard separates semantic analytics, unstructured corpora, and operational memory under live DSPM governance.',
    legacyWay:
      'Single flat vector DB ingesting spreadsheets and PDFs without sensitivity-label inheritance or timely ACL revocation.',
    frontierWay:
      'Route structured KPIs to Microsoft Fabric / OneLake & Fabric IQ (dedicated F-SKU), unstructured corpora to Foundry IQ / AI Search, and agent memory to tenant-partitioned Cosmos DB DiskANN + RRF under Purview DSPM.',
    proofMetric: '≤5m regulated ACL tombstoning · 100% Purview label inheritance',
    proofSource: 'Playbook 05 + data_readiness_gate.py (DRG001–007) + agentic-rag-scanner',
    liveToolHref: '/studio/#data-strategy',
    liveToolLabel: 'AI Data Strategy Advisor',
    blueprintHref: '/playbooks/ai-data-strategy/01-executive-thesis',
    blueprintLabel: 'Read Playbook 05',
    showcaseHref: 'https://github.com/jluocsa/agentic-rag-scanner',
    showcaseLabel: 'agentic-rag-scanner ↗',
    showcaseExternal: true,
  },
  {
    num: 'TREND 06 · SOVEREIGN GATEWAY & BCP',
    lens: 'economics',
    horizon: 'ENTERPRISE RESILIENCY',
    tone: 'cyan',
    title: 'Sovereign AI Gateways & Cold-Cache-Proof Multi-Region BCP',
    thesis:
      'Regional failovers break in production when secondary stamps hit a 0%-warm KV cache surge (2×+ TPM spike) or drift on pinned model snapshots. Resiliency must be engineered as a unified gateway + stamp discipline.',
    legacyWay:
      'Direct SDK calls with static API keys, uncoordinated regional deployments, and paper DR plans untested under 429 burst saturation.',
    frontierWay:
      'Azure APIM AI Gateway with Managed Identity RBAC, Retry-After circuit breakers, SKU parameter stripping, Data Zone/Regional sovereignty boundaries, PAYG cold-cache surge absorption, and quarterly Game-Day drills.',
    proofMetric: '<15s gateway failover RTO · Zero 429s surfaced below spillover cap',
    proofSource: 'Playbooks 02 & 03 + apim-foundry-spillover-policy.xml + KQL Gates',
    liveToolHref: '/studio/#bcp',
    liveToolLabel: 'BCP Surge & APIM Builders',
    blueprintHref: '/playbooks/multi-region-bcp/01-executive-thesis',
    blueprintLabel: 'Read Playbooks 02 & 03',
    showcaseHref: '/papers/engineering-kits#apim-policy',
    showcaseLabel: 'Inspect APIM & BCP Kits',
  },
]

const filteredTrends = computed(() => {
  if (activeLens.value === 'all') return trends
  return trends.filter(t => t.lens === activeLens.value)
})
</script>

<template>
  <div class="tr-page">
    <section class="tr-hero">
      <div class="tr-hero-bg" aria-hidden="true"></div>
      <div class="ms-container tr-hero-inner">
        <div class="ms-eyebrow">
          <span class="ms-eyebrow-dot"></span>
          <span>2026 ENTERPRISE AI TRENDS RADAR &middot; ARCHITECTURAL SIGNAL VS. HYPE</span>
        </div>
        <h1 class="tr-title">
          Six Frontier Shifts Defining
          <span class="ms-hero-accent">Production Enterprise AI in 2026</span>
        </h1>
        <p class="tr-lead">
          No slideware buzzwords. Every trend below is grounded in <strong>measurable production failure modes</strong> and
          linked directly to a <strong>live interactive simulator</strong>, a <strong>Microsoft Learn-verified blueprint</strong>,
          and an <strong>inspectable open-source reference system</strong> in this studio.
        </p>

        <div class="tr-pills" role="group" aria-label="Filter 2026 AI trends by executive lens">
          <button type="button" :class="['tr-pill', { active: activeLens === 'all' }]" @click="activeLens = 'all'">
            All 6 Frontier Trends
          </button>
          <button type="button" :class="['tr-pill', { active: activeLens === 'economics' }]" @click="activeLens = 'economics'">
            Economics, Gateway &amp; BCP (2)
          </button>
          <button type="button" :class="['tr-pill', { active: activeLens === 'agents' }]" @click="activeLens = 'agents'">
            Agents, AG-UI &amp; MCP (2)
          </button>
          <button type="button" :class="['tr-pill', { active: activeLens === 'governance' }]" @click="activeLens = 'governance'">
            Evals, Safety &amp; AI Data Plane (2)
          </button>
        </div>
      </div>
    </section>

    <section class="tr-body">
      <div class="ms-container tr-list">
        <article v-for="t in filteredTrends" :key="t.num" :class="['tr-card', `tone-${t.tone}`]">
          <div class="tr-card-top">
            <span class="tr-num">{{ t.num }}</span>
            <span class="tr-horizon">{{ t.horizon }}</span>
          </div>

          <h2 class="tr-card-title">{{ t.title }}</h2>
          <p class="tr-thesis">{{ t.thesis }}</p>

          <div class="tr-compare">
            <div class="tr-col tr-col-old">
              <span class="tr-col-lbl">Legacy 2024–25 Pilot Pattern</span>
              <p>{{ t.legacyWay }}</p>
            </div>
            <div class="tr-col tr-col-new">
              <span class="tr-col-lbl">2026 Frontier Production Standard</span>
              <p>{{ t.frontierWay }}</p>
            </div>
          </div>

          <div class="tr-proof-bar">
            <div>
              <span class="tr-proof-kicker">VERIFIED PROOF POINT</span>
              <strong>{{ t.proofMetric }}</strong>
            </div>
            <span class="tr-proof-src">{{ t.proofSource }}</span>
          </div>

          <div class="tr-actions">
            <a class="ms-btn ms-btn-primary" :href="withBase(t.liveToolHref)">
              Try Live Tool: {{ t.liveToolLabel }} &rarr;
            </a>
            <a class="ms-btn ms-btn-secondary" :href="withBase(t.blueprintHref)">
              {{ t.blueprintLabel }} &rarr;
            </a>
            <a
              class="ms-btn ms-btn-ghost"
              :href="t.showcaseExternal ? t.showcaseHref : withBase(t.showcaseHref)"
              :target="t.showcaseExternal ? '_blank' : undefined"
              :rel="t.showcaseExternal ? 'noopener' : undefined"
            >
              {{ t.showcaseLabel }}
            </a>
          </div>
        </article>
      </div>
    </section>
  </div>
</template>

<style scoped>
.tr-page {
  width: 100%;
  color: var(--vp-c-text-1);
}

.tr-hero {
  position: relative;
  overflow: hidden;
  padding: 50px 0 38px;
  background: var(--ms-hero-bg);
  border-bottom: 1px solid var(--ms-border-subtle);
}

.tr-hero-bg {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(to right, var(--ms-hero-grid-line) 1px, transparent 1px),
    linear-gradient(to bottom, var(--ms-hero-grid-line) 1px, transparent 1px);
  background-size: 36px 36px;
  mask-image: radial-gradient(ellipse 88% 78% at 50% 24%, #000 45%, transparent 100%);
  -webkit-mask-image: radial-gradient(ellipse 88% 78% at 50% 24%, #000 45%, transparent 100%);
  pointer-events: none;
}

.tr-hero-inner {
  position: relative;
  z-index: 1;
}

.tr-title {
  margin: 0 0 14px;
  font-size: clamp(2rem, 3.3vw, 2.95rem);
  font-weight: 700;
  line-height: 1.12;
  letter-spacing: -0.028em;
}

.tr-lead {
  margin: 0 0 24px;
  max-width: 820px;
  font-size: 1.03rem;
  line-height: 1.64;
  color: var(--vp-c-text-2);
}

.tr-lead strong {
  color: var(--vp-c-text-1);
}

.tr-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.tr-pill {
  padding: 7px 15px;
  border-radius: 999px;
  border: 1px solid var(--ms-border-subtle);
  background: var(--ms-surface-card);
  color: var(--vp-c-text-2);
  font-family: inherit;
  font-size: 0.81rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.14s ease;
}

.tr-pill:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}

.tr-pill.active {
  background: #0078d4;
  border-color: #0078d4;
  color: #ffffff;
}

.tr-body {
  padding: 42px 0 64px;
  background: var(--vp-c-bg);
}

.tr-list {
  display: flex;
  flex-direction: column;
  gap: 22px;
}

.tr-card {
  padding: 24px 26px;
  border-radius: 12px;
  border: 1px solid var(--ms-border-subtle);
  border-top: 3px solid #0078d4;
  background: var(--ms-surface-card);
  box-shadow: var(--ms-shadow-sm);
}

.tr-card.tone-violet { border-top-color: #7c3aed; }
.tr-card.tone-teal { border-top-color: #0f766e; }
.tr-card.tone-amber { border-top-color: #d97706; }
.tr-card.tone-emerald { border-top-color: #059669; }
.tr-card.tone-cyan { border-top-color: #0284c7; }

.tr-card-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 10px;
}

.tr-num {
  font-size: 0.71rem;
  font-weight: 700;
  letter-spacing: 0.065em;
  color: var(--vp-c-brand-1);
}

.tr-horizon {
  font-size: 0.69rem;
  font-weight: 700;
  padding: 3px 9px;
  border-radius: 999px;
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
}

.tr-card-title {
  margin: 0 0 8px !important;
  padding: 0 !important;
  border: none !important;
  font-size: 1.24rem;
  font-weight: 680;
  line-height: 1.28;
}

.tr-thesis {
  margin: 0 0 16px;
  font-size: 0.93rem;
  line-height: 1.6;
  color: var(--vp-c-text-2);
}

.tr-compare {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
  margin-bottom: 16px;
}

@media (max-width: 760px) {
  .tr-compare {
    grid-template-columns: 1fr;
  }
}

.tr-col {
  padding: 13px 15px;
  border-radius: 8px;
  border: 1px solid var(--ms-border-subtle);
}

.tr-col-old {
  background: rgba(180, 83, 9, 0.05);
  border-left: 3px solid #d97706;
}

.tr-col-new {
  background: rgba(15, 118, 110, 0.06);
  border-left: 3px solid #0f766e;
}

.tr-col-lbl {
  display: block;
  font-size: 0.68rem;
  font-weight: 750;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  margin-bottom: 5px;
}

.tr-col-old .tr-col-lbl { color: var(--ms-accent-amber); }
.tr-col-new .tr-col-lbl { color: var(--ms-accent-teal); }

.tr-col p {
  margin: 0;
  font-size: 0.84rem;
  line-height: 1.54;
  color: var(--vp-c-text-1);
}

.tr-proof-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
  padding: 11px 14px;
  margin-bottom: 16px;
  border-radius: 8px;
  border: 1px solid var(--ms-border-subtle);
  background: var(--vp-c-bg-soft);
}

.tr-proof-kicker {
  display: block;
  font-size: 0.66rem;
  font-weight: 700;
  letter-spacing: 0.065em;
  color: var(--vp-c-brand-1);
  margin-bottom: 2px;
}

.tr-proof-bar strong {
  font-size: 0.9rem;
  color: var(--vp-c-text-1);
}

.tr-proof-src {
  font-size: 0.78rem;
  font-weight: 600;
  color: var(--vp-c-text-2);
}

.tr-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}
</style>
