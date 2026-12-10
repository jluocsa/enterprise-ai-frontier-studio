<script setup lang="ts">
import { computed, ref } from 'vue'
import { withBase } from 'vitepress'
import IntroVideoShowcase from './IntroVideoShowcase.vue'
import { useVerifiedStamp } from '../useVerifiedStamp'

const introVideoRef = ref<InstanceType<typeof IntroVideoShowcase> | null>(null)
const selectedLayerIdx = ref(0)
const activeArchFilter = ref<'all' | 'regulated' | 'agentic' | 'sovereign'>('all')
const activeFilter = ref<'all' | 'playbooks' | 'studio' | 'kits'>('all')
const searchQuery = ref('')
const verifiedStamp = useVerifiedStamp()

function watchIntroVideo() {
  introVideoRef.value?.playFromStart('trailer')
}

const stackLayers = [
  {
    id: 'pb01',
    code: 'LAYER 01 · BLUEPRINT 01',
    pill: '15 Chapters · Live',
    title: 'Prompt Caching, Prefix Taxonomy & Two-Regime PTU Sizing',
    shortMeta: 'Pos 1–6 static-first order · >15 RPM key sharding · GPT-5.6 vs. GPT-6/6.1 PTU weights',
    failureMode: 'Timestamps, user IDs, or unsorted tools[] near Pos 1 silently zero out KV reuse, triggering a 2.56× PTU spike.',
    rule: 'Enforce T0 → L2 → L1 → Volatile Tail ordering, shard prompt_cache_key at N = ⌈RPM ÷ 12⌉, and apply two-regime normalized TPM math.',
    gate: 'C1–C15 Standard: ≥80% repeat hit rate · ≥60% cached share · ≥10:1 read/write ratio',
    playbookHref: '/playbooks/prompt-caching/start/01-executive-thesis',
    toolHref: '/studio/#ptu',
    toolLabel: 'Open PTU & TCO Simulator',
  },
  {
    id: 'pb02',
    code: 'LAYER 02 · BLUEPRINT 02',
    pill: '6 Chapters · Live',
    title: 'Multi-Backend Microsoft Foundry APIM AI Gateway & FinOps',
    shortMeta: 'Managed Identity · Retry-After circuit breakers · SKU parameter rewrites · SSE streaming',
    failureMode: 'Direct SDK calls saturate PTU-M with HTTP 429s, break SSE streams via buffering, or leak unsupported 5.6 breakpoints.',
    rule: 'Front PTU-M + Standard PAYG pools with APIM Retry-After circuit breakers, buffer-response="false", and out-of-band x-cost-center OTel dimensions.',
    gate: 'G1–G12 Standard: HTTP 429s absorbed via PAYG spillover up to cap · 0 buffered SSE stalls · 100% RBAC auth',
    playbookHref: '/playbooks/apim-gateway/01-executive-thesis',
    toolHref: '/studio/#apim',
    toolLabel: 'Open APIM Policy Builder',
  },
  {
    id: 'pb03',
    code: 'LAYER 03 · BLUEPRINT 03',
    pill: '6 Chapters · Live',
    title: 'Multi-Region Foundry BCP, Data Residency & Failover Drills',
    shortMeta: 'Global vs. Data Zone vs. Regional PTU-M · Cold-cache failover surge · Cosmos & AI Search sync',
    failureMode: 'Regional cutovers fail when secondary stamps start with 0% cold KV caches (2×+ TPM surge) or out-of-sync search/session stores.',
    rule: 'Match Global/Data-Zone/Regional boundaries to compliance tiers, absorb 15-min cold-cache warm-up via PAYG overflow, and run game-day drills.',
    gate: 'B1–B12 Standard: <15s gateway cutover · Identical pinned model snapshots · Quarterly game-day pass',
    playbookHref: '/playbooks/multi-region-bcp/01-executive-thesis',
    toolHref: '/studio/#bcp',
    toolLabel: 'Open BCP & Surge Advisor',
  },
  {
    id: 'pb04',
    code: 'LAYER 04 · BLUEPRINT 04',
    pill: '6 Chapters · Live',
    title: 'Sandboxed Agentic Harness, Foundry IQ RAG & 7-Layer Evals',
    shortMeta: 'ACA Dynamic Sessions · AG-UI SSE proxy · Content Understanding · Deterministic CI contracts',
    failureMode: 'In-process agent tool execution risks tenant bleed, ungrounded RAG citations erode audit trust, and LLM-only evals flake in CI.',
    rule: 'Separate orchestrator from microVM session containers, retrieve via Foundry IQ MCP with security trimming, and gate PRs on deterministic contracts.',
    gate: 'A1–A12 Standard: 100% microVM session isolation · ≥95% citation precision · 0 critical contract regressions',
    playbookHref: '/playbooks/agentic-rag-evals/01-executive-thesis',
    toolHref: '/studio/#agent-eval',
    toolLabel: 'Open Sandbox & Eval Builder',
  },
  {
    id: 'pb05',
    code: 'LAYER 05 · BLUEPRINT 05',
    pill: '6 Chapters · Live',
    title: 'AI Data Strategy, Fabric–Foundry & Purview DSPM Governance',
    shortMeta: 'Fabric / OneLake & Fabric IQ · Purview DSPM for AI · Cosmos DiskANN + RRF · ACL Tombstoning',
    failureMode: 'Flat vector dumps hallucinate KPIs, stripped Purview labels/stale ACL crawlers leak restricted data, and immutable Cosmos vectors cause rebuild cliffs.',
    rule: 'Route structured KPIs to Fabric IQ, unstructured corpora to AI Search, operational memory to tenant-partitioned Cosmos DiskANN+RRF, under Purview DSPM.',
    gate: 'D1–D12 Standard: ≤15m (≤5m regulated) ACL revocation · 100% Purview label inheritance · 0 poisoned chunks',
    playbookHref: '/playbooks/ai-data-strategy/01-executive-thesis',
    toolHref: '/studio/#data-strategy',
    toolLabel: 'Open Data Strategy Advisor',
  },
]

const activeLayer = computed(() => stackLayers[selectedLayerIdx.value] || stackLayers[0])

const headlineStats = [
  {
    value: '2.56×',
    label: 'PTU Spike Avoided (Modeled)',
    detail: '170 PTUs at 80% prefix cache reuse vs. 435 PTUs at 0% hit on a 100 RPM · 10K in / 500 out GPT-5.6 / 6 / 6.1 / 6.2 baseline.',
  },
  {
    value: '71%',
    label: 'Seasonal TCO Saved (Modeled)',
    detail: 'Right-sized steady PTU-M baseline paired with APIM 429 Retry-After spillover to Standard PAYG across 4× 2-month filing cliffs.',
  },
  {
    value: '<15s RTO',
    label: 'Multi-Region Failover Target',
    detail: 'Cold-cache surge budgeting, pinned model snapshot parity checks, and quarterly Game-Day failover verification.',
  },
  {
    value: '64 Gates · 6 Tools',
    label: 'Open-Source Studio & MIT CI Kits',
    detail: 'Zero-backend PTU/APIM/BCP/Sandbox/Data calculators backed by 8 zero-dependency MIT files (4 Python CLIs, APIM XML & 3 KQL workbooks).',
  },
]

interface EnterpriseArchCard {
  id: string
  domain: 'regulated' | 'agentic' | 'sovereign'
  code: string
  metric: string
  tone: 'live' | 'gateway' | 'bcp' | 'agent' | 'profile' | 'studio'
  title: string
  summary: string
  stack: string[]
  primaryHref: string
  primaryLabel: string
  secondaryHref: string
  secondaryLabel: string
}

const enterpriseArchitectures: EnterpriseArchCard[] = [
  {
    id: 'regulated-financial-assurance',
    domain: 'regulated',
    code: 'ARCH 01 · REGULATED FINANCIAL & ASSURANCE',
    metric: '2.56× PTU Modeled · 71% Cliff TCO',
    tone: 'live',
    title: 'Multi-Engagement Ethical-Wall & Filing-Cliff Capacity Platform',
    summary:
      'Keeps client engagements strictly isolated while preserving deterministic prefix cache hits, sharded routing above 15 RPM, out-of-band chargeback telemetry, and APIM spillover during 4× seasonal filing peaks.',
    stack: ['GPT-5.6 / 6 / 6.1', 'PTU-M + APIM Spillover', 'Ethical Walls', 'Purview DSPM', 'pcr_lint.py'],
    primaryHref: '/studio/#ptu',
    primaryLabel: 'Model PTU & TCO',
    secondaryHref: '/architectures/#regulated-financial-assurance',
    secondaryLabel: 'Full Architecture',
  },
  {
    id: 'sandboxed-agentic-platform',
    domain: 'agentic',
    code: 'ARCH 02 · ENTERPRISE AGENTIC PLATFORM',
    metric: 'Per-Session MicroVM · ≥95% Gate',
    tone: 'agent',
    title: '3-Tier ACA MicroVM Agentic RAG & Deterministic CI Eval Stack',
    summary:
      'Isolates tool execution inside per-session ACA Dynamic Sessions microVMs, streams AG-UI responses without SSE buffering, grounds citations via Foundry IQ, and gates PRs on deterministic trace contracts.',
    stack: ['ACA Dynamic Sessions', 'AG-UI SSE', 'Foundry IQ MCP', 'ARG001–009', 'gen_ai.* OTel'],
    primaryHref: '/studio/#agent-eval',
    primaryLabel: 'Size Pool & Evals',
    secondaryHref: '/architectures/#sandboxed-agentic-platform',
    secondaryLabel: 'Full Architecture',
  },
  {
    id: 'sovereign-multi-region-bcp',
    domain: 'sovereign',
    code: 'ARCH 03 · SOVEREIGN MULTI-REGION BCP',
    metric: '<15s Target RTO · 0 Drift Gate',
    tone: 'bcp',
    title: 'Data Zone & Regional Stamp Failover with Cold-Cache Surge Buffering',
    summary:
      'Aligns Global, Data Zone, and Regional SKUs to data-residency boundaries, buffers 15-minute cold-cache failover surges on Standard PAYG, and checks model snapshot parity across Cosmos DB and AI Search stamps.',
    stack: ['Data Zone / Regional', 'Retry-After Breakers', 'Cold-Cache Surge', 'bcp_snapshot_gate.py', 'Game-Day Drills'],
    primaryHref: '/studio/#bcp',
    primaryLabel: 'Model Surge & DR',
    secondaryHref: '/architectures/#sovereign-multi-region-bcp',
    secondaryLabel: 'Full Architecture',
  },
  {
    id: 'unified-fabric-foundry-data-plane',
    domain: 'sovereign',
    code: 'ARCH 04 · UNIFIED AI DATA PLANE',
    metric: '≤5m ACL Target · Label Guard',
    tone: 'profile',
    title: 'Tri-Store Grounding: Fabric IQ, Foundry IQ & Cosmos DiskANN + RRF',
    summary:
      'Separates structured KPIs (Fabric IQ on dedicated F-SKUs), unstructured document search (AI Search aliases), and tenant-scoped agent memory (Cosmos DiskANN + RRF) under Purview sensitivity labels and fast ACL revocation.',
    stack: ['Fabric IQ / OneLake', 'Purview DSPM', 'Cosmos DiskANN + RRF', 'DRG001–007', 'ACL Tombstoning'],
    primaryHref: '/studio/#data-strategy',
    primaryLabel: 'Launch Data Advisor',
    secondaryHref: '/architectures/#unified-fabric-foundry-data-plane',
    secondaryLabel: 'Full Architecture',
  },
]

const filteredArchitectures = computed(() => {
  if (activeArchFilter.value === 'all') return enterpriseArchitectures
  return enterpriseArchitectures.filter(a => a.domain === activeArchFilter.value)
})

interface CatalogCard {
  category: 'playbooks' | 'studio' | 'kits'
  badge: string
  tone: 'live' | 'gateway' | 'bcp' | 'agent' | 'profile' | 'studio' | 'paper'
  title: string
  summary: string
  tags: string[]
  href: string
  cta: string
}

const catalogItems: CatalogCard[] = [
  {
    category: 'playbooks',
    badge: 'BLUEPRINT 01 · 15 CHAPTERS',
    tone: 'live',
    title: '01 · Prompt Caching, Prefix Taxonomy & Two-Regime PTU Sizing',
    summary:
      'Complete engineering standard for GPT-5.6, GPT-6, and GPT-6.1 migrations: stateless hydration, SKU breakpoint boundaries, Pos 1–6 ordering, >15 RPM key sharding, and break-even math.',
    tags: ['GPT-5.6 / 6 / 6.1', 'PTU-M Math', 'Responses API', 'C1–C15'],
    href: '/playbooks/prompt-caching/start/01-executive-thesis',
    cta: 'Open Blueprint 01',
  },
  {
    category: 'playbooks',
    badge: 'BLUEPRINT 02 · 6 CHAPTERS',
    tone: 'gateway',
    title: '02 · Multi-Backend Foundry APIM AI Gateway & Token Governance',
    summary:
      'Production GenAI gateway reference covering Managed Identity RBAC, Retry-After backend-pool circuit breakers, GPT-5.6 PTU-M breakpoint stripping, unbuffered SSE streaming, and FinOps token quotas.',
    tags: ['Azure APIM', '429 Spillover', 'SSE Streaming', 'G1–G12'],
    href: '/playbooks/apim-gateway/01-executive-thesis',
    cta: 'Open Blueprint 02',
  },
  {
    category: 'playbooks',
    badge: 'BLUEPRINT 03 · 6 CHAPTERS',
    tone: 'bcp',
    title: '03 · Multi-Region Foundry BCP, Data Residency & Game-Day Drills',
    summary:
      'Resiliency and sovereignty architecture across Global, Data Zone, and Regional PTU-M: active-passive TCO modeling, cold-cache cutover surge math, Cosmos/AI Search sync, and game-day runbooks.',
    tags: ['Data Zone / Regional', 'Cold-Cache Surge', 'DR Stamps', 'B1–B12'],
    href: '/playbooks/multi-region-bcp/01-executive-thesis',
    cta: 'Open Blueprint 03',
  },
  {
    category: 'playbooks',
    badge: 'BLUEPRINT 04 · 6 CHAPTERS',
    tone: 'agent',
    title: '04 · Sandboxed Agentic Harness, Foundry IQ RAG & 7-Layer Evals',
    summary:
      'Three-tier isolated agent runtime (Orchestrator + ACA Dynamic Sessions + AG-UI SSE), Content Understanding ingestion, Foundry IQ grounded citations, deterministic CI contracts, and gen_ai.* OTel tracing.',
    tags: ['ACA Sandboxes', 'Foundry IQ MCP', 'Eval Contracts', 'A1–A12'],
    href: '/playbooks/agentic-rag-evals/01-executive-thesis',
    cta: 'Open Blueprint 04',
  },
  {
    category: 'playbooks',
    badge: 'BLUEPRINT 05 · 6 CHAPTERS',
    tone: 'live',
    title: '05 · AI Data Strategy, Fabric–Foundry & Purview DSPM Governance',
    summary:
      'Three-store enterprise AI data plane uniting Microsoft Fabric / OneLake & Fabric IQ, Purview DSPM for AI sensitivity labels & ACL tombstoning, and Azure Cosmos DB DiskANN + RRF hybrid search.',
    tags: ['Fabric IQ / OneLake', 'Purview DSPM', 'Cosmos DiskANN+RRF', 'D1–D12'],
    href: '/playbooks/ai-data-strategy/01-executive-thesis',
    cta: 'Open Blueprint 05',
  },
  {
    category: 'studio',
    badge: 'WORKLOAD PROFILE · REGULATED',
    tone: 'profile',
    title: 'Regulated Multi-Engagement, Ethical Walls & Filing-Cliff Profile',
    summary:
      'Security-verified isolation for assurance, tax, legal, and financial platforms: Posture A zero-client-cache mode vs. Posture B, out-of-band chargeback headers, and C-WP1–C-WP4 workpaper lineage.',
    tags: ['Ethical Walls', 'FinOps Chargeback', '71% Cliff Savings', 'Workpapers'],
    href: '/playbooks/prompt-caching/profiles/regulated-multi-engagement',
    cta: 'Explore Regulated Profile',
  },
  {
    category: 'studio',
    badge: 'DECISION STUDIO · 6 LIVE TOOLS',
    tone: 'studio',
    title: 'Interactive Architecture Decision Studio (PTU, APIM, BCP, Sandbox, Data & Triage)',
    summary:
      'Browser-native engineering workbench combining the Two-Regime PTU/TCO Simulator, APIM XML Policy Builder, Multi-Region Cold-Cache Surge Advisor, ACA Sandbox & Eval Builder, AI Data Strategy Advisor, and 30-Min Triage.',
    tags: ['6 Live Calculators', 'Zero Telemetry', '1-Click JSON/XML/MD'],
    href: '/studio/',
    cta: 'Launch Decision Studio',
  },
  {
    category: 'kits',
    badge: 'PRINTABLE WHITE PAPERS',
    tone: 'paper',
    title: 'Executive Full-Stack Blueprint & Prompt-Caching White Papers',
    summary:
      'Single-page consolidated architecture white papers formatted with @media print for 1-click Save-as-PDF distribution to executive leadership, Architecture Review Boards, CISOs, and FinOps teams.',
    tags: ['Print / PDF Ready', 'Executive Briefs', 'CC BY 4.0'],
    href: '/papers/enterprise-foundry-platform-blueprint',
    cta: 'Read Executive Papers',
  },
  {
    category: 'kits',
    badge: '8 EXECUTABLE MIT KITS',
    tone: 'gateway',
    title: 'Drop-In Python Linters, Data & Agent Gates, APIM XML & KQL Workbooks',
    summary:
      'Zero-dependency pcr_lint.py AST scanner, bcp_snapshot_gate.py, agent_release_gate.py, data_readiness_gate.py (DRG001–007), apim-foundry-spillover-policy.xml, and three Log Analytics KQL release-gate workbooks.',
    tags: ['pcr_lint.py', 'bcp_snapshot_gate.py', 'agent_release_gate.py', 'data_readiness_gate.py', 'KQL Gates'],
    href: '/papers/engineering-kits',
    cta: 'Download & Copy MIT Kits',
  },
]

const filteredCatalog = computed(() => {
  const q = searchQuery.value.trim().toLowerCase()
  return catalogItems.filter(item => {
    if (activeFilter.value !== 'all' && item.category !== activeFilter.value) return false
    if (!q) return true
    return (
      item.title.toLowerCase().includes(q) ||
      item.summary.toLowerCase().includes(q) ||
      item.tags.some(t => t.toLowerCase().includes(q))
    )
  })
})
</script>

<template>
  <div class="hh-page">
    <!-- Production Reference Hero -->
    <section class="hh-hero">
      <div class="hh-hero-bg" aria-hidden="true"></div>
      <div class="ms-container hh-hero-grid">
        <div class="hh-hero-copy">
          <div class="ms-eyebrow">
            <span class="ms-eyebrow-dot"></span>
            <span>FIELD ARCHITECTURE INCUBATION &amp; PEER LEARNING &middot; MICROSOFT FOUNDRY</span>
          </div>

          <h1 class="hh-title">
            Enterprise AI Frontier Studio
            <span class="ms-hero-accent">Field Architecture Incubation &amp; CSA Workbench for Microsoft Foundry</span>
          </h1>

          <p class="hh-lead">
            <strong>An open field-incubation and peer-learning workbench: ADS Sizing Calculators, Cross-Service Cutover Blueprints &amp; MIT CI Gates.</strong>
            Enterprise AI prototypes rarely fail on model quality—they stall at cutover on
            <strong>capacity spikes, gateway 429s, regional failover surges, and unguarded agent tools</strong>.
            Use these Learn-grounded blueprints, zero-backend calculators, and offline CI gates for peer learning and live customer Architecture Design Sessions before mature patterns graduate to Microsoft Learn and Azure Architecture Center.
          </p>

          <div class="hh-actions no-print">
            <a class="ms-btn ms-btn-primary" :href="withBase('/studio/')">
              <span>Launch 6-Tool Decision Studio</span>
              <svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true">
                <path
                  fill="currentColor"
                  d="M6.22 3.22a.75.75 0 0 1 1.06 0l4.25 4.25a.75.75 0 0 1 0 1.06l-4.25 4.25a.75.75 0 0 1-1.06-1.06L9.94 8 6.22 4.28a.75.75 0 0 1 0-1.06Z"
                />
              </svg>
            </a>
            <a class="ms-btn ms-btn-secondary" :href="withBase('/architectures/')">
              Reference Architectures
            </a>
            <a class="ms-btn ms-btn-secondary" :href="withBase('/playbooks/')">
              5 Production Blueprints
            </a>
            <button type="button" class="ms-btn ms-btn-secondary" @click="watchIntroVideo">
              <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
                <path fill="currentColor" d="M4.5 2.75a.75.75 0 0 1 1.14-.64l8 5a.75.75 0 0 1 0 1.28l-8 5A.75.75 0 0 1 4.5 12.75v-10Z" />
              </svg>
              <span>Watch 1:18 Trailer</span>
            </button>
            <a
              class="ms-btn ms-btn-star"
              href="https://github.com/jluocsa/enterprise-ai-frontier-studio"
              target="_blank"
              rel="noopener"
            >
              <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
                <path fill="currentColor" d="M8 .25a.75.75 0 0 1 .673.418l1.882 3.815 4.21.612a.75.75 0 0 1 .416 1.279l-3.046 2.97.719 4.192a.751.751 0 0 1-1.088.791L8 12.347l-3.766 1.98a.75.75 0 0 1-1.088-.79l.72-4.194L.818 6.374a.75.75 0 0 1 .416-1.28l4.21-.611L7.327.668A.75.75 0 0 1 8 .25Z" />
              </svg>
              <span>Star on GitHub</span>
            </a>
          </div>

          <div class="hh-trust-strip">
            <span class="ev-badge ev-m">[M] Learn Verified</span>
            <span class="ev-badge ev-arch">[Arch] Reference Blueprints</span>
            <span class="ev-badge ev-agree">[Agree] 64 Target Gates</span>
            <span class="ev-badge ev-val">[Validate] Offline CI · No IaC</span>
            <span class="pb-chip pb-chip-verified">
              <span class="ms-live-dot" aria-hidden="true"></span>
              <span>v2.1 Reference &middot; Verified {{ verifiedStamp }}</span>
            </span>
          </div>
        </div>

        <!-- Interactive 5-Layer Reference Architecture Stack -->
        <aside class="hh-stack-panel no-print" aria-label="Interactive Reference Architecture Stack">
          <div class="hh-stack-header">
            <div>
              <span class="hh-stack-kicker">INTERACTIVE ARCHITECTURE STACK &middot; CLICK ANY LAYER</span>
              <strong class="hh-stack-heading">Five Production Layers of Enterprise Azure AI</strong>
            </div>
            <span class="hh-sanitized-pill">v2.1</span>
          </div>

          <div class="hh-stack-list" role="tablist" aria-label="Production architecture layers">
            <button
              v-for="(layer, idx) in stackLayers"
              :key="layer.id"
              type="button"
              role="tab"
              :aria-selected="selectedLayerIdx === idx"
              :class="['hh-stack-row', { 'is-selected': selectedLayerIdx === idx }]"
              @click="selectedLayerIdx = idx"
            >
              <div class="hh-stack-row-top">
                <span class="hh-stack-code">{{ layer.code }}</span>
                <span class="hh-stack-pill">{{ layer.pill }}</span>
              </div>
              <div class="hh-stack-row-title">{{ layer.title }}</div>
              <div class="hh-stack-row-meta">{{ layer.shortMeta }}</div>
            </button>
          </div>

          <div class="hh-stack-drawer">
            <div class="hh-drawer-grid">
              <div>
                <span class="hh-drawer-lbl">Production Bottleneck Solved</span>
                <p>{{ activeLayer.failureMode }}</p>
              </div>
              <div>
                <span class="hh-drawer-lbl">Release Gate Standard</span>
                <p>{{ activeLayer.gate }}</p>
              </div>
            </div>
            <div class="hh-drawer-cta">
              <a :href="withBase(activeLayer.playbookHref)" class="hh-drawer-link-primary">
                Open Blueprint {{ String(selectedLayerIdx + 1).padStart(2, '0') }} &rarr;
              </a>
              <a :href="withBase(activeLayer.toolHref)" class="hh-drawer-link-sec">
                {{ activeLayer.toolLabel }} &rarr;
              </a>
            </div>
          </div>
        </aside>
      </div>

      <!-- Modeled & Target Impact KPI Strip -->
      <div class="ms-container hh-kpi-wrap">
        <div class="hh-kpi-grid">
          <div v-for="stat in headlineStats" :key="stat.label" class="hh-kpi-card">
            <div class="hh-kpi-val">{{ stat.value }}</div>
            <div class="hh-kpi-lbl">{{ stat.label }}</div>
            <p class="hh-kpi-txt">{{ stat.detail }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Media Showcase: 1:18 Quick Overview Trailer & 5:47 Full Walkthrough -->
    <IntroVideoShowcase ref="introVideoRef" />

    <!-- Scope, Microsoft Learn Fit & Verification Status -->
    <section id="verification-scope" class="hh-section hh-section-alt">
      <div class="ms-container">
        <div class="hh-sec-head-row">
          <div>
            <span class="hh-step-kicker">START HERE &middot; SCOPE, LEARN FIT &amp; VERIFICATION STATUS</span>
            <h2 class="hh-h2">What This Workbench Is, How It Complements Microsoft Learn &amp; What Is Tested</h2>
            <p class="hh-sub">
              An open-source <strong>field architecture incubation and peer-learning workbench</strong> (AI-assisted reference, offline calculators &amp; MIT CI gates)&mdash;<strong>not</strong> official Microsoft documentation and <strong>not</strong> a click-to-deploy Bicep/Terraform accelerator.
            </p>
          </div>
          <div class="hh-quick-entry no-print">
            <span class="hh-quick-entry-lbl">5-MINUTE ENTRY POINT</span>
            <div class="hh-quick-entry-links">
              <a :href="withBase('/studio/#ptu')" class="hh-drawer-link-primary">Try PTU Simulator &rarr;</a>
              <a :href="withBase('/playbooks/prompt-caching/start/01-executive-thesis')" class="hh-drawer-link-sec">Read Blueprint 01 &rarr;</a>
            </div>
          </div>
        </div>

        <div class="hh-verify-grid">
          <article class="hh-verify-card">
            <div class="hh-verify-top">
              <span class="ev-badge ev-m">[M] Learn &amp; AAC Complement</span>
            </div>
            <h3>How This Differs From Official Microsoft Learn Docs</h3>
            <ul class="hh-verify-list">
              <li><strong><a href="https://learn.microsoft.com/en-us/azure/foundry/" target="_blank" rel="noopener">Microsoft Learn</a> (System of Record):</strong> Authoritative single-service API syntax, token limits, quotas, and pricing. Every <code>[M]</code> claim links directly to Learn rather than forking it.</li>
              <li><strong><a href="https://learn.microsoft.com/en-us/azure/architecture/" target="_blank" rel="noopener">Azure Architecture Center (AAC)</a>:</strong> Broad, evergreen reference architectures and WAF/CAF guidance&mdash;and our upstream graduation target.</li>
              <li><strong>This Studio (Field Incubation, Peer Learning &amp; Last-Mile Tools):</strong> Incubates and shares what single-service docs intentionally omit: browser-only two-regime PTU/BCP/data calculators, cross-service seams (e.g., GPT-5.6 PTU-M breakpoint stripping in APIM on <code>429</code> Standard spillover), regulated ethical-wall profiles, and zero-dependency MIT CI linters.</li>
              <li><strong>De-Duplication Rule:</strong> When a cross-service pattern matures and lands in Learn or AAC, prose is replaced with a direct <code>[M]</code> link and only the calculators/CI kits remain (<a :href="withBase('/operating-model/industrialization-pipeline#where-this-hub-fits')">see Ecosystem Fit &rarr;</a>).</li>
            </ul>
          </article>

          <article class="hh-verify-card">
            <div class="hh-verify-top">
              <span class="ev-badge ev-val">[Validate] Honest Verification Boundary</span>
            </div>
            <h3>What Is Tested Today vs. Requires Live Azure Verification</h3>
            <ul class="hh-verify-list">
              <li><strong>Offline CI-Tested (<code>npm run verify</code>):</strong> All 4 Python CLI gates (<code>--self-test</code>), all 6 browser calculators (Node unit tests), link integrity, and sanitization gates.</li>
              <li><strong>Statically Checked Only:</strong> <code>apim-foundry-spillover-policy.xml</code> (static XML/contract checks) and 3 KQL workbooks (syntax/regression checks)&mdash;<em>not</em> executed against live APIM or Log Analytics in CI.</li>
              <li><strong>Reference Design (No IaC):</strong> Blueprints 01&ndash;05 and the 4 topologies are architectural design syntheses, not live-deployed Azure stamps. Validate <code>[Validate]</code> probes in your target subscription before cutover.</li>
            </ul>
          </article>
        </div>
      </div>
    </section>

    <!-- Section 01: Enterprise Reference Architectures -->
    <section id="architectures" class="hh-section">
      <div class="ms-container">
        <div class="hh-sec-head-row">
          <div>
            <span class="hh-step-kicker">01 &middot; ENTERPRISE REFERENCE ARCHITECTURES</span>
            <h2 class="hh-h2">Four Production Topologies for Regulated Enterprise Scale</h2>
            <p class="hh-sub">
              Sanitized patterns distilled from large-scale Microsoft Foundry workloads—connecting capacity math, APIM spillover gateways,
              ACA microVM sandboxes, regional failover stamps, and governed AI data planes.
            </p>
          </div>

          <div class="hh-filter-controls no-print">
            <div class="hh-filter-pills" role="group" aria-label="Filter reference architectures by domain">
              <button
                type="button"
                :class="['hh-pill', { active: activeArchFilter === 'all' }]"
                @click="activeArchFilter = 'all'"
              >
                All 4 Topologies
              </button>
              <button
                type="button"
                :class="['hh-pill', { active: activeArchFilter === 'regulated' }]"
                @click="activeArchFilter = 'regulated'"
              >
                Regulated &amp; Financial
              </button>
              <button
                type="button"
                :class="['hh-pill', { active: activeArchFilter === 'agentic' }]"
                @click="activeArchFilter = 'agentic'"
              >
                Agentic Platforms
              </button>
              <button
                type="button"
                :class="['hh-pill', { active: activeArchFilter === 'sovereign' }]"
                @click="activeArchFilter = 'sovereign'"
              >
                Sovereign BCP &amp; Data
              </button>
            </div>
            <a class="hh-all-link" :href="withBase('/architectures/')">
              Inspect All Reference Architectures &rarr;
            </a>
          </div>
        </div>

        <div class="hh-arch-grid">
          <article v-for="arch in filteredArchitectures" :key="arch.id" class="hh-cat-card hh-proj-card">
            <div class="hh-proj-top">
              <span :class="['hh-cat-badge', `tone-${arch.tone}`]">{{ arch.code }}</span>
              <span class="hh-proj-metric">{{ arch.metric }}</span>
            </div>
            <h3 class="hh-cat-title">{{ arch.title }}</h3>
            <p class="hh-cat-summary">{{ arch.summary }}</p>
            <div class="hh-cat-tags">
              <span v-for="tech in arch.stack" :key="tech" class="hh-tag">{{ tech }}</span>
            </div>
            <div class="hh-proj-footer">
              <a class="hh-drawer-link-primary" :href="withBase(arch.primaryHref)">
                {{ arch.primaryLabel }} &rarr;
              </a>
              <a class="hh-drawer-link-sec" :href="withBase(arch.secondaryHref)">
                {{ arch.secondaryLabel }} &rarr;
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- Section 02: End-to-End Connected Reference Architecture -->
    <section id="reference-architecture" class="hh-section hh-section-alt">
      <div class="ms-container">
        <div class="hh-sec-head">
          <span class="hh-step-kicker">02 &middot; UNIFIED PRODUCTION TOPOLOGY</span>
          <h2 class="hh-h2">How All Five Foundry Layers Interlock on One Request Path</h2>
          <p class="hh-sub">
            Disjointed point guidance leaves costly seams between data estates, runtimes, gateways, KV caches, and DR stamps.
            These five blueprints align every layer into one connected Microsoft Foundry reference architecture.
          </p>
        </div>

        <div class="arch-diagram">
          <svg
            viewBox="0 0 780 258"
            role="img"
            aria-labelledby="hh-topo-title hh-topo-desc"
            font-family="Segoe UI, Inter, -apple-system, sans-serif"
          >
            <title id="hh-topo-title">Unified Five-Blueprint Enterprise Azure AI Production Topology</title>
            <desc id="hh-topo-desc">Shows Blueprint 05 AI Data Plane (Fabric IQ, OneLake, Purview DSPM for AI, and Cosmos DB DiskANN/RRF) grounding Blueprint 04 3-Tier ACA Sandboxed Agent Runtime and Foundry IQ RAG calling Blueprint 02 Azure API Management AI Gateway with Managed Identity and FinOps headers, routing to Blueprint 01 Pos 1-6 Cached Primary PTU-M and Standard PAYG Spillover, backed by Blueprint 03 Paired Regional BCP Stamp and 64 Readiness Gates.</desc>
            <defs>
              <marker id="hh-arr" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
                <path d="M0 0 L8 4 L0 8Z" fill="#0f766e" />
              </marker>
            </defs>

            <!-- Col 1: Blueprint 04 Agentic Runtime -->
            <rect x="8" y="14" width="176" height="162" rx="7" fill="#f5f3ff" stroke="#7c3aed" stroke-width="1.5" />
            <text x="17" y="32" font-size="8.6" font-weight="700" fill="#5b21b6">LAYER 04 · AGENT RUNTIME</text>
            <rect x="17" y="41" width="158" height="38" rx="5" fill="#ffffff" stroke="#a78bfa" />
            <text x="24" y="56" font-size="8.6" font-weight="700" fill="#183e62">Stateless Orchestrator + AG-UI</text>
            <text x="24" y="69" font-size="7.8" fill="#334e68">Line-by-line SSE proxy · Zero SDK</text>
            <rect x="17" y="85" width="158" height="40" rx="5" fill="#eaf7f5" stroke="#0f766e" />
            <text x="24" y="100" font-size="8.6" font-weight="700" fill="#115e59">ACA Dynamic Session MicroVM</text>
            <text x="24" y="113" font-size="7.8" fill="#334e68">Isolated tools + Content Underst.</text>
            <rect x="17" y="131" width="158" height="36" rx="5" fill="#edf3fb" stroke="#5b87b2" />
            <text x="24" y="146" font-size="8.4" font-weight="700" fill="#183e62">Foundry IQ &amp; Fabric IQ Tools</text>
            <text x="24" y="159" font-size="7.7" fill="#334e68">MCP retrieval + ACL trimming</text>

            <path d="M184 95 H206" stroke="#0f766e" stroke-width="1.9" marker-end="url(#hh-arr)" />

            <!-- Col 2: Blueprint 02 APIM AI Gateway -->
            <rect x="210" y="14" width="176" height="162" rx="7" fill="#edf3fb" stroke="#0284c7" stroke-width="1.5" />
            <text x="219" y="32" font-size="8.6" font-weight="700" fill="#183e62">LAYER 02 · APIM AI GATEWAY</text>
            <text x="219" y="50" font-size="8.2" fill="#334e68">1. Managed Identity RBAC auth</text>
            <text x="219" y="65" font-size="8.2" fill="#334e68">2. Strips x-cost-center → OTel</text>
            <text x="219" y="80" font-size="8.2" fill="#334e68">3. Strips 5.6 PTU-M breakpoints</text>
            <text x="219" y="95" font-size="8.2" font-weight="700" fill="#183e62">4. Retry-After 429/503 breaker</text>
            <text x="219" y="110" font-size="8.2" fill="#334e68">5. buffer-response="false" SSE</text>
            <rect x="219" y="122" width="158" height="44" rx="5" fill="#ffffff" stroke="#5b87b2" />
            <text x="226" y="138" font-size="8.3" font-weight="700" fill="#183e62">Token Governance &amp; FinOps</text>
            <text x="226" y="151" font-size="7.7" fill="#334e68">Per-practice TPM caps &amp; OTel</text>

            <path d="M386 58 H412" stroke="#0f766e" stroke-width="1.9" marker-end="url(#hh-arr)" />
            <path d="M386 132 H412" stroke="#b45309" stroke-width="1.7" stroke-dasharray="4 2" marker-end="url(#hh-arr)" />

            <!-- Col 3: Blueprint 01 Primary PTU + Spillover -->
            <rect x="416" y="14" width="176" height="86" rx="7" fill="#eaf7f5" stroke="#0f766e" stroke-width="1.5" />
            <text x="425" y="31" font-size="8.5" font-weight="700" fill="#115e59">LAYER 01 · PRIMARY PTU-M</text>
            <text x="425" y="46" font-size="8.0" fill="#334e68">&bull; Pos 1–6 deterministic prefix</text>
            <text x="425" y="59" font-size="8.0" fill="#334e68">&bull; Sharded key (N = &lceil;RPM/12&rceil;)</text>
            <text x="425" y="72" font-size="8.0" fill="#334e68">&bull; Posture A/B ethical walls</text>
            <text x="425" y="86" font-size="7.9" font-weight="700" fill="#0f766e">[80%+ Hit · 2.56× Spike Saved]</text>

            <rect x="416" y="108" width="176" height="68" rx="7" fill="#fff7eb" stroke="#d97706" stroke-width="1.4" />
            <text x="425" y="125" font-size="8.5" font-weight="700" fill="#92400e">STANDARD PAYG SPILLOVER</text>
            <text x="425" y="140" font-size="8.0" fill="#92400e">&bull; Absorbs 4× filing-cliff bursts</text>
            <text x="425" y="153" font-size="8.0" fill="#92400e">&bull; Pinned snapshot parity</text>
            <text x="425" y="166" font-size="7.9" font-weight="700" fill="#b45309">[71% Annual TCO Saved]</text>

            <path d="M592 95 H614" stroke="#0f766e" stroke-width="1.9" marker-end="url(#hh-arr)" />

            <!-- Col 4: Blueprint 03 BCP + MIT CI Gates -->
            <rect x="618" y="14" width="154" height="86" rx="7" fill="#edf3fb" stroke="#5b87b2" stroke-width="1.4" />
            <text x="626" y="31" font-size="8.4" font-weight="700" fill="#183e62">LAYER 03 · DR STAMP</text>
            <text x="626" y="46" font-size="7.9" fill="#334e68">&bull; Data Zone / Regional SLA</text>
            <text x="626" y="59" font-size="7.9" fill="#334e68">&bull; Cold-cache surge buffer</text>
            <text x="626" y="72" font-size="7.9" fill="#334e68">&bull; Cosmos + Search replica</text>
            <text x="626" y="86" font-size="7.8" font-weight="700" fill="#1d4ed8">[&lt;15s Game-Day RTO]</text>

            <rect x="618" y="108" width="154" height="68" rx="7" fill="#eaf4f5" stroke="#0f766e" stroke-width="1.5" />
            <text x="626" y="125" font-size="8.4" font-weight="700" fill="#115e59">8 MIT CI &amp; OTel GATES</text>
            <text x="626" y="140" font-size="7.9" fill="#334e68">&bull; 4 Python gate CLIs</text>
            <text x="626" y="153" font-size="7.9" fill="#334e68">&bull; APIM XML + 3 KQL gates</text>
            <text x="626" y="166" font-size="7.8" font-weight="700" fill="#0f766e">[64 Readiness Checks]</text>

            <!-- Foundation Layer: Blueprint 05 AI Data Plane -->
            <rect x="8" y="188" width="764" height="44" rx="7" fill="#eaf7f5" stroke="#0f766e" stroke-width="1.5" />
            <text x="18" y="206" font-size="8.5" font-weight="700" fill="#115e59">LAYER 05 · AI DATA PLANE &amp; GOVERNANCE (D1–D12)</text>
            <text x="18" y="222" font-size="8.0" fill="#334e68">Microsoft Fabric / OneLake &amp; Fabric IQ (Dedicated F-SKU) &middot; Purview DSPM for AI (Labels + &le;5m ACL Tombstoning) &middot; Cosmos DB DiskANN + RRF &middot; OTel Eval Flywheel</text>

            <text x="10" y="248" font-size="8.3" fill="#526c80">
              End-to-end enterprise lifecycle governed across Data Plane (L05), Agent Harness (L04), AI Gateway (L02), Prefix/PTU Economics (L01), and Multi-Region BCP (L03).
            </text>
          </svg>
        </div>
      </div>
    </section>

    <!-- Section 04: Interactive Full-Stack Catalog -->
    <section id="catalog" class="hh-section">
      <div class="ms-container">
        <div class="hh-sec-head-row">
          <div>
            <span class="hh-step-kicker">03 &middot; DEEP-DIVE BLUEPRINTS, STUDIO &amp; MIT KITS</span>
            <h2 class="hh-h2">Explore All 5 Blueprints, 6 Simulators &amp; 8 Executable Kits</h2>
            <p class="hh-sub">
              Every chapter, white paper, and MIT CLI kit is cross-linked across capacity sizing, gateway traffic control,
              regional business continuity, sandboxed agent evaluation, and AI data governance.
            </p>
          </div>

          <div class="hh-filter-controls no-print">
            <div class="hh-filter-pills" role="group" aria-label="Filter hub assets">
              <button
                type="button"
                :class="['hh-pill', { active: activeFilter === 'all' }]"
                @click="activeFilter = 'all'"
              >
                All ({{ catalogItems.length }})
              </button>
              <button
                type="button"
                :class="['hh-pill', { active: activeFilter === 'playbooks' }]"
                @click="activeFilter = 'playbooks'"
              >
                5 Blueprints
              </button>
              <button
                type="button"
                :class="['hh-pill', { active: activeFilter === 'studio' }]"
                @click="activeFilter = 'studio'"
              >
                Studio &amp; Profiles
              </button>
              <button
                type="button"
                :class="['hh-pill', { active: activeFilter === 'kits' }]"
                @click="activeFilter = 'kits'"
              >
                Papers &amp; MIT Kits
              </button>
            </div>
            <input
              v-model="searchQuery"
              type="search"
              class="hh-search-input"
              placeholder="Filter by topic (e.g. PTU, APIM, BCP, RAG, Fabric, Purview, Cosmos)…"
              aria-label="Filter catalog cards by keyword"
            />
          </div>
        </div>

        <div class="hh-catalog-grid">
          <a
            v-for="card in filteredCatalog"
            :key="card.title"
            :href="withBase(card.href)"
            class="hh-cat-card"
          >
            <div class="hh-cat-top">
              <span :class="['hh-cat-badge', `tone-${card.tone}`]">{{ card.badge }}</span>
            </div>
            <h3 class="hh-cat-title">{{ card.title }}</h3>
            <p class="hh-cat-summary">{{ card.summary }}</p>
            <div class="hh-cat-tags">
              <span v-for="tag in card.tags" :key="tag" class="hh-tag">{{ tag }}</span>
            </div>
            <div class="hh-cat-footer">
              <span>{{ card.cta }}</span>
              <span aria-hidden="true">&rarr;</span>
            </div>
          </a>
        </div>

        <!-- Evidence Discipline & Independent Scope Note -->
        <div class="hh-scope-note">
          <div class="hh-scope-badges">
            <span class="ev-badge ev-m">[M] Published Microsoft Learn Spec</span>
            <span class="ev-badge ev-arch">[Arch] Field Reference Pattern</span>
            <span class="ev-badge ev-val">[Validate] Verify in Target Subscription</span>
          </div>
          <p>
            <strong>Open-source &amp; independent engineering reference:</strong> All browser calculators run 100% locally with zero customer data sent externally. Code and CI gates are licensed under MIT; blueprints under CC BY 4.0. Authored with AI assistance and verified locally via <code>npm run verify</code> (offline CLI self-tests, calculator unit tests, static APIM XML checks, and link checks)&mdash;not live-deployed IaC, not official Microsoft documentation, and not contractual SLA advice.
          </p>
        </div>

        <!-- Open-Source Action Footer Band -->
        <div class="hh-coauthor-banner hh-exec-cta no-print">
          <div>
            <strong>Test It on Your Own Workload &mdash; Feedback &amp; Edge Cases Welcome</strong>
            <p>
              Plug your own traffic profile into the 6 browser calculators, drop the zero-dependency MIT release gates into GitHub Actions, or open an issue to share production edge cases you&apos;ve encountered on Microsoft Foundry.
            </p>
          </div>
          <div class="hh-banner-btns">
            <a class="ms-btn ms-btn-primary" :href="withBase('/studio/')">
              Launch 6-Tool Decision Studio
            </a>
            <a class="ms-btn ms-btn-secondary" :href="withBase('/papers/engineering-kits')">
              Download 8 MIT Release Kits
            </a>
            <a
              class="ms-btn ms-btn-secondary"
              href="https://github.com/jluocsa/enterprise-ai-frontier-studio"
              target="_blank"
              rel="noopener"
            >
              Inspect on GitHub &nearr;
            </a>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.hh-page {
  width: 100%;
  color: var(--vp-c-text-1);
}

.hh-hero {
  position: relative;
  overflow: hidden;
  padding: 54px 0 42px;
  background: var(--ms-hero-bg);
  border-bottom: 1px solid var(--ms-border-subtle);
}

.hh-hero-bg {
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

.hh-hero-grid {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: minmax(0, 1.12fr) minmax(0, 1fr);
  gap: 36px;
  align-items: start;
}

@media (max-width: 1040px) {
  .hh-hero {
    padding: 38px 0 34px;
  }
  .hh-hero-grid {
    grid-template-columns: 1fr;
    gap: 28px;
  }
}

.hh-title {
  margin: 0 0 16px;
  font-size: clamp(2.1rem, 3.55vw, 3.1rem);
  font-weight: 700;
  line-height: 1.11;
  letter-spacing: -0.03em;
  color: var(--vp-c-text-1);
}

.hh-lead {
  margin: 0 0 24px;
  max-width: 630px;
  font-size: 1.04rem;
  line-height: 1.64;
  color: var(--vp-c-text-2);
}

.hh-lead strong {
  color: var(--vp-c-text-1);
  font-weight: 620;
}

.hh-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 20px;
}

.hh-trust-strip {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}

/* Right Interactive Reference Stack Panel */
.hh-stack-panel {
  background: var(--ms-surface-card);
  border: 1px solid var(--ms-border-subtle);
  border-top: 3px solid #0078d4;
  border-radius: 12px;
  padding: 18px;
  box-shadow: var(--ms-shadow-lg);
}

.hh-stack-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 10px;
  padding-bottom: 12px;
  margin-bottom: 12px;
  border-bottom: 1px solid var(--ms-border-subtle);
}

.hh-stack-kicker {
  display: block;
  font-size: 0.67rem;
  font-weight: 700;
  letter-spacing: 0.075em;
  color: var(--vp-c-brand-1);
  margin-bottom: 2px;
}

.hh-stack-heading {
  font-size: 0.92rem;
  color: var(--vp-c-text-1);
}

.hh-sanitized-pill {
  flex-shrink: 0;
  font-size: 0.69rem;
  font-weight: 700;
  padding: 3px 9px;
  border-radius: 999px;
  background: rgba(15, 118, 110, 0.11);
  color: #0f766e;
}

.dark .hh-sanitized-pill {
  background: rgba(45, 212, 191, 0.14);
  color: #5eead4;
}

.hh-stack-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.hh-stack-row {
  display: block;
  width: 100%;
  text-align: left;
  padding: 10px 13px;
  border-radius: 8px;
  border: 1px solid var(--ms-border-subtle);
  border-left: 3px solid transparent;
  background: var(--vp-c-bg-soft);
  font-family: inherit;
  cursor: pointer;
  transition: all 0.14s ease;
}

.hh-stack-row:hover {
  border-color: var(--vp-c-brand-1);
  background: var(--ms-surface-card);
}

.hh-stack-row.is-selected {
  border-color: var(--vp-c-brand-1);
  border-left-color: #0078d4;
  background: var(--ms-surface-elevated);
  box-shadow: var(--ms-shadow-sm);
}

.hh-stack-row-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  margin-bottom: 2px;
}

.hh-stack-code {
  font-size: 0.67rem;
  font-weight: 700;
  letter-spacing: 0.055em;
  color: var(--vp-c-brand-1);
}

.hh-stack-pill {
  font-size: 0.67rem;
  font-weight: 650;
  padding: 1px 7px;
  border-radius: 4px;
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
}

.hh-stack-row-title {
  font-size: 0.87rem;
  font-weight: 650;
  color: var(--vp-c-text-1);
  line-height: 1.3;
}

.hh-stack-row-meta {
  font-size: 0.74rem;
  color: var(--vp-c-text-2);
  margin-top: 2px;
}

.hh-stack-drawer {
  margin-top: 12px;
  padding: 12px 14px;
  border-radius: 8px;
  border: 1px solid var(--ms-border-subtle);
  background: var(--vp-c-bg-soft);
}

.hh-drawer-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
  margin-bottom: 10px;
}

@media (max-width: 600px) {
  .hh-drawer-grid {
    grid-template-columns: 1fr;
  }
}

.hh-drawer-lbl {
  display: block;
  font-size: 0.66rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--vp-c-brand-1);
  margin-bottom: 3px;
}

.hh-drawer-grid p {
  margin: 0 !important;
  font-size: 0.76rem;
  line-height: 1.44;
  color: var(--vp-c-text-2);
}

.hh-drawer-cta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  padding-top: 9px;
  border-top: 1px solid var(--ms-border-subtle);
  font-size: 0.79rem;
}

.hh-drawer-link-primary {
  font-weight: 700;
  color: var(--vp-c-brand-1);
  text-decoration: none;
}

.hh-drawer-link-sec {
  font-weight: 600;
  color: var(--ms-accent-teal);
  text-decoration: none;
}

.hh-drawer-link-primary:hover,
.hh-drawer-link-sec:hover {
  text-decoration: underline;
}

/* KPI Strip */
.hh-kpi-wrap {
  position: relative;
  z-index: 1;
  margin-top: 32px;
}

.hh-kpi-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 16px;
}

@media (max-width: 980px) {
  .hh-kpi-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 560px) {
  .hh-kpi-grid {
    grid-template-columns: 1fr;
  }
}

.hh-kpi-card {
  padding: 16px 18px;
  border-radius: 10px;
  border: 1px solid var(--ms-border-subtle);
  border-top: 3px solid #0078d4;
  background: var(--ms-surface-card);
  box-shadow: var(--ms-shadow-sm);
}

.hh-kpi-val {
  font-size: 1.58rem;
  font-weight: 750;
  letter-spacing: -0.028em;
  line-height: 1.15;
  color: var(--vp-c-brand-1);
  margin-bottom: 3px;
}

.hh-kpi-lbl {
  font-size: 0.86rem;
  font-weight: 650;
  color: var(--vp-c-text-1);
  margin-bottom: 5px;
}

.hh-kpi-txt {
  margin: 0;
  font-size: 0.79rem;
  line-height: 1.48;
  color: var(--vp-c-text-2);
}

/* Sections */
.hh-section {
  padding: 52px 0;
  background: var(--vp-c-bg);
}

.hh-section-alt {
  background: var(--ms-surface-subtle);
  border-top: 1px solid var(--ms-border-subtle);
  border-bottom: 1px solid var(--ms-border-subtle);
}

.hh-sec-head {
  max-width: 820px;
  margin-bottom: 24px;
}

.hh-sec-head-row {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  flex-wrap: wrap;
  gap: 20px;
  margin-bottom: 26px;
}

.hh-sec-head-row > div:first-child {
  max-width: 660px;
}

.hh-step-kicker {
  display: inline-block;
  font-size: 0.71rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  color: var(--vp-c-brand-1);
  margin-bottom: 6px;
}

.hh-h2 {
  margin: 0 0 8px !important;
  padding: 0 !important;
  border: none !important;
  font-size: clamp(1.42rem, 2.25vw, 1.88rem);
  font-weight: 680;
  letter-spacing: -0.022em;
  line-height: 1.22;
  color: var(--vp-c-text-1);
}

.hh-sub {
  margin: 0;
  font-size: 0.94rem;
  line-height: 1.6;
  color: var(--vp-c-text-2);
}

/* Filter Bar */
.hh-filter-controls {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 10px;
}

@media (max-width: 900px) {
  .hh-filter-controls {
    align-items: stretch;
    width: 100%;
  }
}

.hh-filter-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.hh-pill {
  padding: 5px 12px;
  border-radius: 999px;
  border: 1px solid var(--ms-border-subtle);
  background: var(--ms-surface-card);
  color: var(--vp-c-text-2);
  font-family: inherit;
  font-size: 0.77rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.14s ease;
}

.hh-pill:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}

.hh-pill.active {
  background: #0078d4;
  border-color: #0078d4;
  color: #fff;
}

.hh-search-input {
  width: 300px;
  max-width: 100%;
  padding: 7px 12px;
  border-radius: 7px;
  border: 1px solid var(--ms-border-subtle);
  background: var(--ms-surface-card);
  color: var(--vp-c-text-1);
  font-family: inherit;
  font-size: 0.82rem;
}

@media (max-width: 900px) {
  .hh-search-input {
    width: 100%;
  }
}

.hh-search-input:focus {
  outline: none;
  border-color: var(--vp-c-brand-1);
  box-shadow: 0 0 0 2px var(--vp-c-brand-soft);
}

/* Catalog Cards */
.hh-catalog-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 18px;
}

@media (max-width: 1020px) {
  .hh-catalog-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 640px) {
  .hh-catalog-grid {
    grid-template-columns: 1fr;
  }
}

.hh-cat-card {
  display: flex;
  flex-direction: column;
  padding: 20px 22px;
  border-radius: 10px;
  border: 1px solid var(--ms-border-subtle);
  border-top: 3px solid transparent;
  background: var(--ms-surface-card);
  box-shadow: var(--ms-shadow-sm);
  text-decoration: none !important;
  transition: transform 0.15s ease, box-shadow 0.16s ease, border-color 0.16s ease;
}

.hh-cat-card:hover {
  transform: translateY(-2px);
  border-color: var(--ms-border-strong);
  border-top-color: #0078d4;
  box-shadow: var(--ms-shadow-md);
}

.hh-cat-top {
  margin-bottom: 11px;
}

.hh-cat-badge {
  display: inline-block;
  font-size: 0.67rem;
  font-weight: 700;
  letter-spacing: 0.055em;
  padding: 3px 8px;
  border-radius: 4px;
}

.hh-cat-badge.tone-live {
  background: rgba(0, 120, 212, 0.11);
  color: var(--vp-c-brand-1);
}
.hh-cat-badge.tone-gateway {
  background: rgba(2, 132, 199, 0.12);
  color: var(--ms-accent-cyan);
}
.hh-cat-badge.tone-bcp {
  background: rgba(180, 83, 9, 0.12);
  color: var(--ms-accent-amber);
}
.hh-cat-badge.tone-agent {
  background: rgba(109, 40, 217, 0.12);
  color: var(--ms-accent-violet);
}
.hh-cat-badge.tone-profile {
  background: rgba(15, 118, 110, 0.12);
  color: var(--ms-accent-teal);
}
.hh-cat-badge.tone-studio {
  background: rgba(16, 185, 129, 0.12);
  color: #059669;
}
.dark .hh-cat-badge.tone-studio {
  color: #6ee7b7;
}
.hh-cat-badge.tone-paper {
  background: rgba(100, 116, 139, 0.14);
  color: var(--vp-c-text-1);
}

.hh-cat-title {
  margin: 0 0 8px;
  font-size: 1rem;
  font-weight: 650;
  line-height: 1.34;
  color: var(--vp-c-text-1);
}

.hh-cat-summary {
  margin: 0 0 14px;
  font-size: 0.84rem;
  line-height: 1.56;
  color: var(--vp-c-text-2);
  flex: 1;
}

.hh-cat-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
  margin-bottom: 14px;
}

.hh-tag {
  font-size: 0.7rem;
  font-weight: 500;
  padding: 2px 7px;
  border-radius: 4px;
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--ms-border-subtle);
  color: var(--vp-c-text-2);
}

.hh-cat-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 11px;
  border-top: 1px solid var(--ms-border-subtle);
  font-size: 0.83rem;
  font-weight: 650;
  color: var(--vp-c-brand-1);
}

/* Factory Stage Strip */
.hh-stage-grid {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 14px;
  margin-top: 18px;
}

@media (max-width: 1060px) {
  .hh-stage-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 580px) {
  .hh-stage-grid {
    grid-template-columns: 1fr;
  }
}

.hh-stage-card {
  padding: 15px 16px;
  border-radius: 9px;
  border: 1px solid var(--ms-border-subtle);
  background: var(--ms-surface-card);
  box-shadow: var(--ms-shadow-sm);
}

.hh-stage-num {
  display: block;
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  color: var(--ms-accent-teal);
  margin-bottom: 4px;
}

.hh-stage-title {
  margin: 0 0 5px;
  font-size: 0.91rem;
  font-weight: 650;
  color: var(--vp-c-text-1);
}

.hh-stage-desc {
  margin: 0;
  font-size: 0.79rem;
  line-height: 1.48;
  color: var(--vp-c-text-2);
}

/* 3-Week Delivery Grid */
.hh-week-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 16px;
  margin-bottom: 24px;
}

@media (max-width: 1020px) {
  .hh-week-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 580px) {
  .hh-week-grid {
    grid-template-columns: 1fr;
  }
}

.hh-week-card {
  display: flex;
  flex-direction: column;
  padding: 18px 20px;
  border-radius: 10px;
  border: 1px solid var(--ms-border-subtle);
  border-top: 3px solid #0f766e;
  background: var(--ms-surface-card);
  box-shadow: var(--ms-shadow-sm);
  text-decoration: none !important;
  transition: transform 0.14s ease, border-color 0.14s ease;
}

.hh-week-card:hover {
  transform: translateY(-2px);
  border-color: var(--vp-c-brand-1);
}

.hh-week-phase {
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 0.065em;
  color: var(--ms-accent-teal);
  margin-bottom: 5px;
}

.hh-week-title {
  margin: 0 0 7px;
  font-size: 0.96rem;
  font-weight: 650;
  color: var(--vp-c-text-1);
}

.hh-week-body {
  margin: 0 0 12px;
  font-size: 0.81rem;
  line-height: 1.5;
  color: var(--vp-c-text-2);
  flex: 1;
}

.hh-week-exit {
  font-size: 0.78rem;
  font-weight: 650;
  color: var(--vp-c-brand-1);
}

.hh-scope-note {
  margin-top: 26px;
  margin-bottom: 18px;
  padding: 16px 20px;
  border-radius: 10px;
  border: 1px solid var(--ms-border-subtle);
  background: var(--vp-c-bg-soft);
}

.hh-scope-badges {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 10px;
}

.hh-scope-note p {
  margin: 0;
  font-size: 0.82rem;
  line-height: 1.56;
  color: var(--vp-c-text-2);
}

.hh-scope-note strong {
  color: var(--vp-c-text-1);
}

.hh-coauthor-banner {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 20px;
  padding: 20px 24px;
  border-radius: 10px;
  border: 1px solid var(--ms-border-subtle);
  border-left: 4px solid #0078d4;
  background: var(--ms-surface-card);
  box-shadow: var(--ms-shadow-sm);
}

.hh-coauthor-banner strong {
  display: block;
  font-size: 0.98rem;
  margin-bottom: 4px;
  color: var(--vp-c-text-1);
}

.hh-coauthor-banner p {
  margin: 0;
  max-width: 680px;
  font-size: 0.84rem;
  line-height: 1.52;
  color: var(--vp-c-text-2);
}

/* Showcase Project & 2026 Trends Additions */
.hh-all-link {
  font-size: 0.83rem;
  font-weight: 650;
  color: var(--vp-c-brand-1);
  text-decoration: none;
}

.hh-all-link:hover {
  text-decoration: underline;
}

.hh-proj-card {
  cursor: default;
}

.hh-arch-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 18px;
}

.hh-verify-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 18px;
}

@media (max-width: 860px) {
  .hh-verify-grid {
    grid-template-columns: 1fr;
  }
}

.hh-verify-card {
  padding: 20px 22px;
  border-radius: 10px;
  border: 1px solid var(--ms-border-subtle);
  background: var(--ms-surface-card);
  box-shadow: var(--ms-shadow-sm);
}

.hh-verify-top {
  margin-bottom: 10px;
}

.hh-verify-card h3 {
  margin: 0 0 10px;
  font-size: 1rem;
  font-weight: 660;
  color: var(--vp-c-text-1);
}

.hh-verify-list {
  margin: 0;
  padding-left: 18px;
  font-size: 0.84rem;
  line-height: 1.58;
  color: var(--vp-c-text-2);
}

.hh-verify-list li + li {
  margin-top: 7px;
}

.hh-verify-list strong {
  color: var(--vp-c-text-1);
}

.hh-quick-entry {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 6px;
  padding: 12px 16px;
  border-radius: 9px;
  border: 1px solid var(--ms-border-subtle);
  border-left: 3px solid #0078d4;
  background: var(--ms-surface-card);
}

@media (max-width: 900px) {
  .hh-quick-entry {
    align-items: flex-start;
    width: 100%;
  }
}

.hh-quick-entry-lbl {
  font-size: 0.67rem;
  font-weight: 700;
  letter-spacing: 0.07em;
  color: var(--vp-c-brand-1);
}

.hh-quick-entry-links {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  align-items: center;
}

@media (max-width: 780px) {
  .hh-arch-grid {
    grid-template-columns: 1fr;
  }
}

.hh-week-phase.is-amber {
  color: var(--ms-accent-amber);
}

.hh-proj-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 11px;
}

.hh-proj-metric {
  font-size: 0.7rem;
  font-weight: 700;
  color: var(--ms-accent-teal);
}

.hh-proj-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  padding-top: 11px;
  border-top: 1px solid var(--ms-border-subtle);
  font-size: 0.81rem;
}

.hh-trends-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
}

@media (max-width: 1020px) {
  .hh-trends-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 640px) {
  .hh-trends-grid {
    grid-template-columns: 1fr;
  }
}

.hh-trend-card {
  display: flex;
  flex-direction: column;
  padding: 18px 20px;
  border-radius: 10px;
  border: 1px solid var(--ms-border-subtle);
  border-top: 3px solid #0078d4;
  background: var(--ms-surface-card);
  box-shadow: var(--ms-shadow-sm);
  text-decoration: none !important;
  transition: transform 0.14s ease, border-color 0.14s ease, box-shadow 0.15s ease;
}

.hh-trend-card:hover {
  transform: translateY(-2px);
  border-color: var(--vp-c-brand-1);
  box-shadow: var(--ms-shadow-md);
}

.hh-trend-proof {
  display: inline-block;
  margin-bottom: 10px;
  padding: 4px 9px;
  border-radius: 5px;
  background: rgba(15, 118, 110, 0.08);
  font-size: 0.74rem;
  font-weight: 650;
  color: var(--ms-accent-teal);
}

.hh-exec-cta {
  margin-top: 34px;
}

.hh-banner-btns {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}
</style>
