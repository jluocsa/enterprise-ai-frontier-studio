<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { withBase } from 'vitepress'

type DomainFilter = 'all' | 'regulated' | 'agentic' | 'sovereign'

const activeFilter = ref<DomainFilter>('all')

interface ArchitectureDiagram {
  src: string
  filename: string
  alt: string
  caption: string
}

interface ReferenceArchitecture {
  id: string
  domain: Exclude<DomainFilter, 'all'>
  code: string
  tier: string
  tone: 'blue' | 'violet' | 'amber' | 'emerald'
  title: string
  workloadProfile: string
  failureModeSolved: string
  impactMetric: string
  impactLabel: string
  summary: string
  diagram: ArchitectureDiagram
  architectureStack: string[]
  interlockingModules: string[]
  primaryCta: { label: string; href: string }
  secondaryCta: { label: string; href: string }
  demoCta?: { label: string; href: string }
  accelerator?: { label: string; href: string }
}

const architectures: ReferenceArchitecture[] = [
  {
    id: 'regulated-financial-assurance',
    domain: 'regulated',
    code: 'REFERENCE ARCHITECTURE 01 · REGULATED ENTERPRISE',
    tier: 'FINANCIAL · ASSURANCE · TAX · LEGAL',
    tone: 'blue',
    title: 'Regulated Multi-Engagement AI & Filing-Cliff Capacity Platform',
    workloadProfile: 'High-concurrency stateless multi-node document review & compliance scoring across strictly isolated client engagements',
    failureModeSolved:
      'Prevents cross-engagement KV cache leakage, 2.56× PTU reservation spikes on un-tuned migrations, and 4× seasonal filing-cliff HTTP 429 storms.',
    impactMetric: '2.56× / 71%',
    impactLabel: 'PTU spike eliminated · Seasonal filing-cliff TCO saved',
    summary:
      'Enforces Posture A zero-client-cache ethical walls alongside deterministic Pos 1–6 static prefix reuse, >15 RPM prompt_cache_key sharding, out-of-band x-cost-center FinOps OTel dimensions, and steady PTU-M baselines backed by APIM Retry-After spillover to Standard PAYG.',
    diagram: {
      src: '/architectures/arch-01-regulated-financial-assurance.png',
      filename: 'arch-01-regulated-financial-assurance.png',
      alt: 'Reference Architecture 01: Multi-Engagement Ethical-Wall and Filing-Cliff Capacity Platform showing Pos 1–6 prefix ordering, out-of-band x-cost-center FinOps extraction in Azure APIM, Priority 1 PTU-M baseline, Priority 2 Standard PAYG 429 spillover, and Purview DSPM plus KQL gates.',
      caption: 'End-to-end request path: Pos 1–6 prefix middleware → APIM SKU-aware gateway → P1 PTU-M baseline + P2 Standard PAYG 4× spillover + Out-of-Band FinOps OTel.',
    },
    architectureStack: [
      'Pos 1–6 Prefix Taxonomy (T0 → L2 → L1 → Volatile Tail) with >15 RPM deterministic key sharding',
      'Azure APIM AI Gateway stripping unsupported GPT-5.6 PTU-M breakpoints while routing 4× bursts to Standard PAYG',
      'Purview DSPM sensitivity label inheritance + ≤5m Entra ACL tombstoning + C-WP1–C-WP4 workpaper parity gates',
    ],
    interlockingModules: ['Blueprint 01 (Caching & PTU)', 'Blueprint 02 (APIM Gateway)', 'Regulated Profile', 'Blueprint 05 (Purview DSPM)', 'pcr_lint.py'],
    primaryCta: { label: 'Model PTU & Cliff TCO', href: '/studio/#ptu' },
    secondaryCta: { label: 'Open Regulated Ethical-Wall Profile', href: '/playbooks/prompt-caching/profiles/regulated-multi-engagement' },
    accelerator: { label: 'Reference .NET 10 Regulatory RAG Accelerator ↗', href: 'https://github.com/jluocsa/agentic-rag-scanner' },
  },
  {
    id: 'sandboxed-agentic-platform',
    domain: 'agentic',
    code: 'REFERENCE ARCHITECTURE 02 · ENTERPRISE AGENTS',
    tier: 'APP-OPERATING COPILOTS · RESEARCH · WORKFLOWS',
    tone: 'violet',
    title: '3-Tier MicroVM-Sandboxed Agentic RAG & Deterministic Eval Platform',
    workloadProfile: 'Enterprise agents executing code, mutating live application state, and synthesizing cited answers across internal document corpora',
    failureModeSolved:
      'Eliminates cross-session tenant bleed from in-process tool execution, SSE streaming stalls, ungrounded citations, and flaky LLM-only CI gates.',
    impactMetric: '100% MicroVM · ≥95%',
    impactLabel: 'Session isolation · Grounded citation precision SLO',
    summary:
      'Separates the stateless FastAPI/web orchestrator from ephemeral Azure Container Apps (ACA) Dynamic Sessions microVMs, streams state mutations line-by-line over unbuffered AG-UI SSE, grounds answers via Foundry IQ MCP + Content Understanding, and enforces deterministic CI acceptance contracts alongside multi-turn adversarial red-teaming.',
    diagram: {
      src: '/architectures/arch-02-sandboxed-agentic-platform.png',
      filename: 'arch-02-sandboxed-agentic-platform.png',
      alt: 'Reference Architecture 02: 3-Tier MicroVM-Sandboxed Agentic RAG and Deterministic Eval Stack showing AG-UI SSE client, Content Understanding ingestion, SDK-free Tier 1 Orchestrator, Tier 2 per-session ACA Dynamic Sessions microVMs, Tier 3 Foundry IQ MCP plus Microsoft Foundry, and ARG001–009 CI gates.',
      caption: '3-tier isolation boundary: SDK-free orchestrator → per-session ACA Dynamic Sessions microVM → Foundry IQ MCP + privacy-safe gen_ai.* OTel & ARG001–009 CI.',
    },
    architectureStack: [
      '3-Tier Isolation: Stateless Orchestrator + ACA Dynamic Sessions MicroVM + Foundry IQ / Content Understanding',
      'Line-by-line unbuffered AG-UI SSE proxy with gen_ai.* OpenTelemetry spans and privacy redaction',
      'Deterministic ARG001–ARG009 CI trace verification paired with multi-turn adversarial safety benchmarks',
    ],
    interlockingModules: ['Blueprint 04 (Agentic RAG & Evals)', 'ACA Sandbox & Eval Builder', 'agent_release_gate.py', 'A1–A12 Gates'],
    primaryCta: { label: 'Size MicroVM Pool & Eval Contract', href: '/studio/#agent-eval' },
    secondaryCta: { label: 'Read 3-Tier Sandbox Blueprint', href: '/playbooks/agentic-rag-evals/02-sandboxed-agent-harness' },
    accelerator: { label: 'Reference 3-Tier Agent Harness ↗', href: 'https://github.com/jluocsa/personal-assistant-agent-harness' },
  },
  {
    id: 'sovereign-multi-region-bcp',
    domain: 'sovereign',
    code: 'REFERENCE ARCHITECTURE 03 · SOVEREIGN BCP & DR',
    tier: 'GLOBAL · DATA ZONE · REGIONAL RESIDENCY',
    tone: 'amber',
    title: 'Sovereign Multi-Region Microsoft Foundry BCP & Cold-Cache Failover Stamp',
    workloadProfile: 'Mission-critical regulated AI workloads requiring strict Data Zone / Regional residency and sub-15-second regional failover',
    failureModeSolved:
      'Prevents secondary-region meltdowns when 0%-warm KV caches trigger a 2×+ failover TPM surge or when pinned model snapshots and search indexes drift.',
    impactMetric: '<15s RTO · 0 Drift',
    impactLabel: 'APIM gateway cutover · Pinned model snapshot parity',
    summary:
      'Aligns Global, Data Zone, and Regional PTU-M boundaries to sovereignty tiers, budgets a 15-minute cold-cache warm-up surge absorbed by Standard PAYG overflow, synchronizes Cosmos DB and Azure AI Search replicas per stamp, and validates readiness via quarterly chaos Game-Day drills.',
    diagram: {
      src: '/architectures/arch-03-sovereign-multi-region-bcp.png',
      filename: 'arch-03-sovereign-multi-region-bcp.png',
      alt: 'Reference Architecture 03: Sovereign Multi-Region Microsoft Foundry BCP and Cold-Cache Failover Stamp showing APIM multi-region Retry-After failover under 15 seconds from Primary PTU-M stamp to Secondary DR stamp with Standard PAYG cold-cache surge buffer, RA-GZRS ADLS and Cosmos DB geo-sync, and zero snapshot drift parity.',
      caption: 'Stamp-level continuity: APIM <15s Retry-After failover + 15-min cold-cache PAYG surge buffer + Cosmos/AI Search geo-sync + bcp_snapshot_gate.py parity.',
    },
    architectureStack: [
      'APIM backend-pool Retry-After circuit breakers automating <15s regional stamp failover',
      'Cold-cache cutover surge modeling ensuring secondary PAYG/PTU capacity absorbs 0%-hit warm-up traffic',
      'Automated bcp_snapshot_gate.py snapshot parity verification + App Insights failover KQL workbook',
    ],
    interlockingModules: ['Blueprint 03 (Multi-Region BCP)', 'Blueprint 02 (APIM Gateway)', 'BCP Surge Advisor', 'bcp_snapshot_gate.py', 'B1–B12 Gates'],
    primaryCta: { label: 'Model Cold-Cache Failover Surge', href: '/studio/#bcp' },
    secondaryCta: { label: 'Read Multi-Region BCP Blueprint', href: '/playbooks/multi-region-bcp/01-executive-thesis' },
  },
  {
    id: 'unified-fabric-foundry-data-plane',
    domain: 'sovereign',
    code: 'REFERENCE ARCHITECTURE 04 · UNIFIED AI DATA PLANE',
    tier: 'FABRIC IQ · PURVIEW DSPM · COSMOS DISKANN+RRF',
    tone: 'emerald',
    title: 'Tri-Store Enterprise AI Data Plane (Fabric–Foundry & Purview Governance)',
    workloadProfile: 'Enterprise copilots combining governed financial/operational KPIs, unstructured policies, and tenant-scoped agent memory',
    failureModeSolved:
      'Eliminates hallucinated KPI math from flat vector dumps, stripped sensitivity labels, stale ACL crawlers, and immutable Cosmos vector rebuild cliffs.',
    impactMetric: '≤5m ACL · 100%',
    impactLabel: 'Regulated ACL tombstoning SLA · Purview label inheritance',
    summary:
      'Routes structured analytical KPIs to Microsoft Fabric / OneLake & Fabric IQ on dedicated interactive F-SKUs, unstructured corpora to Foundry IQ / Azure AI Search with alias swaps, and operational agent state to tenant-partitioned Azure Cosmos DB DiskANN + RRF hybrid search—governed end-to-end by Purview DSPM for AI.',
    diagram: {
      src: '/architectures/arch-04-unified-fabric-foundry-data-plane.png',
      filename: 'arch-04-unified-fabric-foundry-data-plane.png',
      alt: 'Reference Architecture 04: Tri-Store Enterprise AI Data Plane spanning Microsoft Purview DSPM for AI across OneLake Shortcuts, Content Understanding hygiene, Entra ACL tombstoning, Fabric IQ structured KPIs, Azure AI Search Foundry IQ, Cosmos DB DiskANN plus RRF hybrid memory, and OneLake Gold eval flywheel.',
      caption: 'Governed tri-store architecture: Purview DSPM & ≤5m ACL tombstoning spanning Fabric IQ (OBO), Foundry IQ (aliases), and Cosmos DiskANN + RRF.',
    },
    architectureStack: [
      'Tri-store separation: Fabric IQ (structured BI) · AI Search (corpora) · Cosmos DiskANN + RRF (agent memory)',
      'Dedicated interactive F-SKU isolation preventing batch Lakehouse ETL from throttling live agent queries',
      'Event-driven Entra ACL revocation tombstoning + automated data_readiness_gate.py (DRG001–DRG007) CI enforcement',
    ],
    interlockingModules: ['Blueprint 05 (AI Data Strategy)', 'AI Data Strategy Advisor', 'data_readiness_gate.py', 'data-grounding-freshness-gate.kql', 'D1–D12 Gates'],
    primaryCta: { label: 'Launch AI Data Strategy Advisor', href: '/studio/#data-strategy' },
    secondaryCta: { label: 'Read AI Data Strategy Blueprint', href: '/playbooks/ai-data-strategy/01-executive-thesis' },
    demoCta: { label: 'Watch 2:02 Data Security Demo', href: '/#data-security-demo' },
    accelerator: { label: 'Multi-Turn Safety Eval Harness (sentinel-evals) ↗', href: 'https://github.com/jluocsa/sentinel-evals' },
  },
]

const filteredArchitectures = computed(() => {
  if (activeFilter.value === 'all') return architectures
  return architectures.filter(a => a.domain === activeFilter.value)
})

const expandedArch = ref<ReferenceArchitecture | null>(null)

function openDiagram(arch: ReferenceArchitecture) {
  expandedArch.value = arch
  if (typeof document !== 'undefined') {
    document.body.style.overflow = 'hidden'
  }
}

function closeDiagram() {
  expandedArch.value = null
  if (typeof document !== 'undefined') {
    document.body.style.overflow = ''
  }
}

function onKeydown(ev: KeyboardEvent) {
  if (ev.key === 'Escape' && expandedArch.value) {
    closeDiagram()
  }
}

onMounted(() => {
  window.addEventListener('keydown', onKeydown)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeydown)
  if (typeof document !== 'undefined') {
    document.body.style.overflow = ''
  }
})

const platformProof = [
  { label: 'Capacity Modeling', value: '2.56× Lower Peak PTUs', note: 'Modeled on 100 RPM · 10K in / 500 out (170 vs. 435 PTUs)' },
  { label: 'Seasonal Economics', value: '71% Cliff TCO Modeled', note: 'Steady PTU-M baseline + APIM Retry-After PAYG spillover' },
  { label: 'Resiliency Targets', value: '<15s RTO · ≤5m ACL', note: 'Cold-cache surge buffering + Purview DSPM revocation target' },
  { label: 'Executable Gates', value: '64 Gates · 8 MIT Kits', note: '4 Python CLIs, 1 APIM XML policy & 3 KQL workbooks' },
]
</script>

<template>
  <div class="ea-page">
    <section class="ea-hero">
      <div class="ea-hero-bg" aria-hidden="true"></div>
      <div class="ms-container ea-hero-inner">
        <div class="ms-eyebrow">
          <span class="ms-eyebrow-dot"></span>
          <span>ENTERPRISE REFERENCE ARCHITECTURES &middot; MICROSOFT FOUNDRY</span>
        </div>
        <h1 class="ea-title">
          Production Reference Architectures
          <span class="ms-hero-accent">Four Enterprise Topologies Distilled From Large-Scale Workloads</span>
        </h1>
        <p class="ea-lead">
          Each sanitized reference topology composes the hub's interlocking <strong>Blueprints</strong>,
          <strong>Browser-Native Calculators</strong>, and <strong>MIT CI Release Gates</strong> to address a recurring
          large-enterprise production boundary—from regulated ethical walls and filing-season cliffs to microVM agent
          isolation, sovereign regional failover, and unified Fabric–Foundry data governance.
        </p>

        <div class="ea-metrics">
          <div v-for="m in platformProof" :key="m.label" class="ea-metric-card">
            <span class="ea-metric-lbl">{{ m.label }}</span>
            <strong class="ea-metric-val">{{ m.value }}</strong>
            <span class="ea-metric-note">{{ m.note }}</span>
          </div>
        </div>
      </div>
    </section>

    <section class="ea-body">
      <div class="ms-container">
        <div class="ea-toolbar">
          <div>
            <span class="ea-kicker">SANITIZED ENTERPRISE TOPOLOGIES &middot; FILTER BY WORKLOAD BOUNDARY</span>
            <h2 class="ea-h2">Large-Scale Enterprise Reference Archetypes</h2>
          </div>

          <div class="ea-pills" role="group" aria-label="Filter reference architectures by domain">
            <button type="button" :class="['ea-pill', { active: activeFilter === 'all' }]" @click="activeFilter = 'all'">
              All 4 Architectures
            </button>
            <button type="button" :class="['ea-pill', { active: activeFilter === 'regulated' }]" @click="activeFilter = 'regulated'">
              Regulated &amp; Financial
            </button>
            <button type="button" :class="['ea-pill', { active: activeFilter === 'agentic' }]" @click="activeFilter = 'agentic'">
              Agentic Platforms
            </button>
            <button type="button" :class="['ea-pill', { active: activeFilter === 'sovereign' }]" @click="activeFilter = 'sovereign'">
              Sovereign BCP &amp; Data Plane
            </button>
          </div>
        </div>

        <div class="ea-cards">
          <article
            v-for="arch in filteredArchitectures"
            :id="arch.id"
            :key="arch.id"
            :class="['ea-card', `tone-${arch.tone}`]"
          >
            <div class="ea-card-top">
              <span class="ea-card-code">{{ arch.code }}</span>
              <span class="ea-card-tier">{{ arch.tier }}</span>
            </div>

            <div class="ea-card-head">
              <div>
                <h3 class="ea-card-title">{{ arch.title }}</h3>
                <p class="ea-card-sub"><strong>Workload Profile:</strong> {{ arch.workloadProfile }}</p>
              </div>
              <div class="ea-impact-box">
                <strong class="ea-impact-val">{{ arch.impactMetric }}</strong>
                <span class="ea-impact-lbl">{{ arch.impactLabel }}</span>
              </div>
            </div>

            <div class="ea-failure-bar">
              <span class="ea-failure-kicker">PRODUCTION FAILURE MODE PREVENTED:</span>
              <span>{{ arch.failureModeSolved }}</span>
            </div>

            <p class="ea-card-desc">{{ arch.summary }}</p>

            <figure class="ea-diagram-frame">
              <div class="ea-diagram-bar">
                <div class="ea-diagram-meta">
                  <span class="ea-diagram-badge">HIGH-DPI REFERENCE TOPOLOGY &middot; 2400&times;1320 PNG</span>
                  <figcaption class="ea-diagram-caption">{{ arch.diagram.caption }}</figcaption>
                </div>
                <div class="ea-diagram-tools">
                  <button
                    type="button"
                    class="ea-diagram-btn"
                    :aria-label="`Expand full-resolution diagram for ${arch.title}`"
                    @click="openDiagram(arch)"
                  >
                    Expand Full-Res &#x2922;
                  </button>
                  <a
                    class="ea-diagram-btn ea-diagram-dl"
                    :href="withBase(arch.diagram.src)"
                    :download="arch.diagram.filename"
                    target="_blank"
                    rel="noopener"
                  >
                    Download PNG &darr;
                  </a>
                </div>
              </div>
              <button
                type="button"
                class="ea-diagram-trigger"
                :aria-label="`Zoom reference architecture diagram: ${arch.title}`"
                @click="openDiagram(arch)"
              >
                <img
                  :src="withBase(arch.diagram.src)"
                  :alt="arch.diagram.alt"
                  width="2400"
                  height="1320"
                  loading="lazy"
                  decoding="async"
                />
              </button>
            </figure>

            <ul class="ea-arch-list">
              <li v-for="pt in arch.architectureStack" :key="pt">{{ pt }}</li>
            </ul>

            <div class="ea-tags">
              <span v-for="mod in arch.interlockingModules" :key="mod" class="ea-tag">{{ mod }}</span>
            </div>

            <div class="ea-actions">
              <a class="ms-btn ms-btn-primary" :href="withBase(arch.primaryCta.href)">
                {{ arch.primaryCta.label }} &rarr;
              </a>
              <a class="ms-btn ms-btn-secondary" :href="withBase(arch.secondaryCta.href)">
                {{ arch.secondaryCta.label }} &rarr;
              </a>
              <a v-if="arch.demoCta" class="ms-btn ms-btn-secondary" :href="withBase(arch.demoCta.href)">
                &#9654; {{ arch.demoCta.label }}
              </a>
              <a
                v-if="arch.accelerator"
                class="ms-btn ms-btn-ghost"
                :href="arch.accelerator.href"
                target="_blank"
                rel="noopener"
              >
                {{ arch.accelerator.label }}
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- Autonomous Governance Engine Blueprint -->
    <section id="autonomous-governance-engine" class="ea-deep">
      <div class="ms-container">
        <div class="ea-deep-head">
          <span class="ea-kicker">BUILT-IN PLATFORM GOVERNANCE &middot; DUAL-AGENT VERIFICATION LOOP</span>
          <h2 class="ea-h2">Autonomous Drift Detection &amp; Independent Read-Only ARB Gate</h2>
          <p class="ea-deep-sub">
            Enterprise architecture standards decay rapidly as models and Azure SKUs evolve. This repository embeds a
            strictly privilege-separated dual-agent verification loop: a scoped <strong>Author Agent</strong> working in
            an isolated Git worktree gated by deterministic <strong>6-stage CI verification</strong> and an independent
            <strong>Read-Only Critic Agent</strong> emitting machine-verifiable JSON release verdicts.
          </p>
        </div>

        <div class="arch-diagram">
          <svg
            viewBox="0 0 780 184"
            role="img"
            aria-labelledby="dual-gov-title dual-gov-desc"
            font-family="Segoe UI, Inter, -apple-system, sans-serif"
          >
            <title id="dual-gov-title">Dual-Agent Privilege-Separated Governance and Verification Loop</title>
            <desc id="dual-gov-desc">Shows Cycle Memory and Freshness Planner feeding an Isolated Git Worktree Author Agent with tool-denial guardrails, running 6 Automated Verification Gates, audited by an Independent Read-Only Critic Agent emitting a deterministic JSON verdict before Release Promotion.</desc>
            <defs>
              <marker id="ea-arr" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
                <path d="M0 0 L8 4 L0 8Z" fill="#0f766e" />
              </marker>
            </defs>

            <rect x="8" y="24" width="136" height="106" rx="7" fill="#edf3fb" stroke="#0284c7" stroke-width="1.5" />
            <text x="16" y="43" font-size="8.8" font-weight="700" fill="#183e62">1. Drift &amp; Memory</text>
            <text x="16" y="59" font-size="8.0" fill="#334e68">Track freshness ledger</text>
            <text x="16" y="73" font-size="8.0" fill="#334e68">Prior critic rejections</text>
            <text x="16" y="87" font-size="8.0" fill="#334e68">Queued spec backlog</text>
            <text x="16" y="112" font-size="7.7" font-weight="700" fill="#1d4ed8">[Stateful Planner]</text>

            <path d="M144 77 H164" stroke="#0f766e" stroke-width="1.8" marker-end="url(#ea-arr)" />

            <rect x="168" y="24" width="144" height="106" rx="7" fill="#f5f3ff" stroke="#7c3aed" stroke-width="1.5" />
            <text x="176" y="43" font-size="8.8" font-weight="700" fill="#5b21b6">2. Author Agent</text>
            <text x="176" y="59" font-size="8.0" fill="#334e68">Ephemeral Git worktree</text>
            <text x="176" y="73" font-size="8.0" fill="#334e68">Hard --deny-tool walls</text>
            <text x="176" y="87" font-size="8.0" fill="#334e68">1 scoped surgical diff</text>
            <text x="176" y="112" font-size="7.7" font-weight="700" fill="#6d28d9">[Write Sandbox]</text>

            <path d="M312 77 H332" stroke="#0f766e" stroke-width="1.8" marker-end="url(#ea-arr)" />

            <rect x="336" y="24" width="136" height="106" rx="7" fill="#eaf7f5" stroke="#0f766e" stroke-width="1.5" />
            <text x="344" y="43" font-size="8.8" font-weight="700" fill="#115e59">3. 6-Gate Verify</text>
            <text x="344" y="59" font-size="8.0" fill="#334e68">Sanitization + CLI tests</text>
            <text x="344" y="73" font-size="8.0" fill="#334e68">36 Studio unit tests</text>
            <text x="344" y="87" font-size="8.0" fill="#334e68">Build + Links + XML</text>
            <text x="344" y="112" font-size="7.7" font-weight="700" fill="#0f766e">[Deterministic CI]</text>

            <path d="M472 77 H492" stroke="#0f766e" stroke-width="1.8" marker-end="url(#ea-arr)" />

            <rect x="496" y="24" width="136" height="106" rx="7" fill="#fff7eb" stroke="#d97706" stroke-width="1.5" />
            <text x="504" y="43" font-size="8.8" font-weight="700" fill="#92400e">4. Critic Agent</text>
            <text x="504" y="59" font-size="8.0" fill="#334e68">100% read-only audit</text>
            <text x="504" y="73" font-size="8.0" fill="#334e68">Checks PR diff &amp; math</text>
            <text x="504" y="87" font-size="8.0" fill="#334e68">Emits JSON verdict</text>
            <text x="504" y="112" font-size="7.7" font-weight="700" fill="#b45309">[Zero Self-Approval]</text>

            <path d="M632 77 H652" stroke="#0f766e" stroke-width="1.8" marker-end="url(#ea-arr)" />

            <rect x="656" y="24" width="116" height="106" rx="7" fill="#eaf4f5" stroke="#0f766e" stroke-width="1.5" />
            <text x="664" y="43" font-size="8.8" font-weight="700" fill="#115e59">5. Verified Ship</text>
            <text x="664" y="59" font-size="8.0" fill="#334e68">Merge &amp; publish</text>
            <text x="664" y="73" font-size="8.0" fill="#334e68">Update static site</text>
            <text x="664" y="87" font-size="8.0" fill="#334e68">Record audit trail</text>
            <text x="664" y="112" font-size="7.7" font-weight="700" fill="#0f766e">[Release Gate]</text>

            <path d="M564 130 V156 H76 V134" stroke="#b45309" stroke-width="1.4" stroke-dasharray="4 3" fill="none" marker-end="url(#ea-arr)" />
            <text x="202" y="151" font-size="8.0" font-weight="600" fill="#92400e">Rejected diffs record structured remediation notes into Cycle Memory — never merged silently</text>
          </svg>
        </div>

        <div class="ea-cta-band">
          <div>
            <strong>Explore All 5 Full-Stack Blueprints &amp; Live Engineering Simulators</strong>
            <p>
              Dive into all 39 deep-dive chapters across Prompt Caching &amp; PTU, APIM AI Gateway, Multi-Region BCP,
              Agentic RAG + Evals, and AI Data Strategy—or launch the 6-tool Decision Studio to size your exact workload.
            </p>
          </div>
          <div class="ea-cta-btns">
            <a class="ms-btn ms-btn-primary" :href="withBase('/#autonomous-demo')">
              Watch 1:38 Autonomous Agent Demo &rarr;
            </a>
            <a class="ms-btn ms-btn-secondary" :href="withBase('/playbooks/')">
              Explore 5 Production Blueprints
            </a>
            <a class="ms-btn ms-btn-secondary" :href="withBase('/studio/')">
              Launch 6-Tool Decision Studio
            </a>
            <a class="ms-btn ms-btn-secondary" :href="withBase('/papers/engineering-kits')">
              Download 8 MIT Release Kits
            </a>
          </div>
        </div>
      </div>
    </section>

    <!-- Full-Resolution Architecture Diagram Lightbox -->
    <div
      v-if="expandedArch"
      class="ea-lightbox"
      role="dialog"
      aria-modal="true"
      :aria-label="expandedArch.title"
      @click.self="closeDiagram"
    >
      <div class="ea-lightbox-panel">
        <div class="ea-lightbox-head">
          <div>
            <span class="ea-lightbox-code">{{ expandedArch.code }}</span>
            <strong class="ea-lightbox-title">{{ expandedArch.title }}</strong>
          </div>
          <div class="ea-lightbox-actions">
            <a
              class="ea-diagram-btn ea-diagram-dl"
              :href="withBase(expandedArch.diagram.src)"
              :download="expandedArch.diagram.filename"
              target="_blank"
              rel="noopener"
            >
              Download 2400&times;1320 PNG &darr;
            </a>
            <button
              type="button"
              class="ea-lightbox-close"
              aria-label="Close full-resolution diagram"
              @click="closeDiagram"
            >
              Close (Esc) &times;
            </button>
          </div>
        </div>
        <div class="ea-lightbox-stage">
          <img
            :src="withBase(expandedArch.diagram.src)"
            :alt="expandedArch.diagram.alt"
            width="2400"
            height="1320"
          />
        </div>
        <p class="ea-lightbox-cap">{{ expandedArch.diagram.caption }}</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.ea-page { width: 100%; color: var(--vp-c-text-1); }
.ea-hero { position: relative; overflow: hidden; padding: 50px 0 38px; background: var(--ms-hero-bg); border-bottom: 1px solid var(--ms-border-subtle); }
.ea-hero-bg { position: absolute; inset: 0; background-image: linear-gradient(to right, var(--ms-hero-grid-line) 1px, transparent 1px), linear-gradient(to bottom, var(--ms-hero-grid-line) 1px, transparent 1px); background-size: 36px 36px; mask-image: radial-gradient(ellipse 88% 78% at 50% 24%, #000 45%, transparent 100%); -webkit-mask-image: radial-gradient(ellipse 88% 78% at 50% 24%, #000 45%, transparent 100%); pointer-events: none; }
.ea-hero-inner { position: relative; z-index: 1; }
.ea-title { margin: 0 0 14px; font-size: clamp(2rem, 3.3vw, 2.95rem); font-weight: 700; line-height: 1.12; letter-spacing: -0.028em; }
.ea-lead { margin: 0 0 26px; max-width: 840px; font-size: 1.03rem; line-height: 1.64; color: var(--vp-c-text-2); }
.ea-lead strong { color: var(--vp-c-text-1); }
.ea-metrics { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 14px; }
@media (max-width: 960px) { .ea-metrics { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (max-width: 560px) { .ea-metrics { grid-template-columns: 1fr; } }
.ea-metric-card { display: flex; flex-direction: column; padding: 15px 17px; border-radius: 10px; border: 1px solid var(--ms-border-subtle); border-top: 3px solid #0078d4; background: var(--ms-surface-card); box-shadow: var(--ms-shadow-sm); }
.ea-metric-lbl { font-size: 0.7rem; font-weight: 700; letter-spacing: 0.06em; text-transform: uppercase; color: var(--vp-c-text-2); margin-bottom: 4px; }
.ea-metric-val { font-size: 1.2rem; font-weight: 720; color: var(--vp-c-brand-1); margin-bottom: 4px; }
.ea-metric-note { font-size: 0.78rem; line-height: 1.44; color: var(--vp-c-text-2); }
.ea-body { padding: 46px 0 54px; background: var(--vp-c-bg); }
.ea-toolbar { display: flex; justify-content: space-between; align-items: flex-end; flex-wrap: wrap; gap: 16px; margin-bottom: 24px; }
.ea-kicker { display: inline-block; font-size: 0.71rem; font-weight: 700; letter-spacing: 0.08em; color: var(--vp-c-brand-1); margin-bottom: 6px; }
.ea-h2 { margin: 0 !important; padding: 0 !important; border: none !important; font-size: clamp(1.42rem, 2.25vw, 1.88rem); font-weight: 680; letter-spacing: -0.022em; line-height: 1.22; }
.ea-pills { display: flex; flex-wrap: wrap; gap: 8px; }
.ea-pill { padding: 6px 14px; border-radius: 999px; border: 1px solid var(--ms-border-subtle); background: var(--ms-surface-card); color: var(--vp-c-text-2); font-family: inherit; font-size: 0.8rem; font-weight: 600; cursor: pointer; transition: all 0.14s ease; }
.ea-pill:hover { border-color: var(--vp-c-brand-1); color: var(--vp-c-brand-1); }
.ea-pill.active { background: #0078d4; border-color: #0078d4; color: #ffffff; }
.ea-cards { display: flex; flex-direction: column; gap: 22px; }
.ea-card { padding: 24px 26px; border-radius: 12px; border: 1px solid var(--ms-border-subtle); border-top: 3px solid #0078d4; background: var(--ms-surface-card); box-shadow: var(--ms-shadow-sm); transition: box-shadow 0.16s ease; }
.ea-card:hover { box-shadow: var(--ms-shadow-md); }
.ea-card.tone-violet { border-top-color: #7c3aed; }
.ea-card.tone-amber { border-top-color: #d97706; }
.ea-card.tone-emerald { border-top-color: #059669; }
.ea-card-top { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 8px; margin-bottom: 12px; }
.ea-card-code { font-size: 0.71rem; font-weight: 700; letter-spacing: 0.065em; color: var(--vp-c-brand-1); }
.ea-card-tier { font-size: 0.69rem; font-weight: 700; padding: 3px 9px; border-radius: 999px; background: rgba(15, 118, 110, 0.10); color: var(--ms-accent-teal); }
.ea-card-head { display: flex; justify-content: space-between; align-items: flex-start; gap: 20px; margin-bottom: 12px; }
@media (max-width: 820px) { .ea-card-head { flex-direction: column; } }
.ea-card-title { margin: 0 0 5px; font-size: 1.24rem; font-weight: 680; line-height: 1.28; }
.ea-card-sub { margin: 0; font-size: 0.87rem; color: var(--vp-c-text-2); line-height: 1.48; }
.ea-impact-box { flex-shrink: 0; min-width: 220px; padding: 10px 14px; border-radius: 8px; border: 1px solid var(--ms-border-subtle); background: var(--vp-c-bg-soft); }
.ea-impact-val { display: block; font-size: 1.05rem; font-weight: 740; color: var(--vp-c-brand-1); margin-bottom: 2px; }
.ea-impact-lbl { display: block; font-size: 0.74rem; line-height: 1.35; color: var(--vp-c-text-2); }
.ea-failure-bar { padding: 8px 12px; margin-bottom: 12px; border-radius: 7px; border-left: 3px solid #d97706; background: rgba(180, 83, 9, 0.06); font-size: 0.82rem; line-height: 1.48; color: var(--vp-c-text-1); }
.ea-failure-kicker { font-size: 0.69rem; font-weight: 750; letter-spacing: 0.06em; color: var(--ms-accent-amber); margin-right: 6px; }
.ea-card-desc { margin: 0 0 14px; font-size: 0.91rem; line-height: 1.62; color: var(--vp-c-text-2); }
.ea-diagram-frame { margin: 0 0 16px; border-radius: 12px; overflow: hidden; border: 1px solid rgba(56, 189, 248, 0.28); background: #061327; box-shadow: 0 10px 28px rgba(4, 14, 30, 0.22); }
.ea-diagram-bar { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px; padding: 10px 14px; background: linear-gradient(90deg, #07162e 0%, #0b203f 100%); border-bottom: 1px solid rgba(148, 163, 184, 0.18); }
.ea-diagram-meta { display: flex; flex-direction: column; gap: 2px; min-width: 0; flex: 1; }
.ea-diagram-badge { font-size: 0.67rem; font-weight: 800; letter-spacing: 0.08em; color: #7dd3fc; text-transform: uppercase; }
.ea-diagram-caption { font-size: 0.78rem; line-height: 1.4; color: #cbd5e1; }
.ea-diagram-tools { display: flex; flex-wrap: wrap; gap: 7px; flex-shrink: 0; }
.ea-diagram-btn { display: inline-flex; align-items: center; gap: 5px; padding: 5px 10px; border-radius: 7px; border: 1px solid rgba(56, 189, 248, 0.36); background: rgba(15, 28, 49, 0.9); color: #e2e8f0 !important; font-family: inherit; font-size: 0.75rem; font-weight: 650; text-decoration: none !important; cursor: pointer; transition: all 0.14s ease; }
.ea-diagram-btn:hover { border-color: #38bdf8; background: rgba(2, 132, 199, 0.28); color: #ffffff !important; }
.ea-diagram-dl { border-color: rgba(45, 212, 191, 0.38); color: #99f6e4 !important; }
.ea-diagram-dl:hover { border-color: #2dd4bf; background: rgba(13, 148, 136, 0.28); color: #ffffff !important; }
.ea-diagram-trigger { display: block; width: 100%; padding: 0; border: 0; background: #061327; cursor: zoom-in; line-height: 0; }
.ea-diagram-trigger img { display: block; width: 100%; height: auto; transition: transform 0.22s ease; }
.ea-diagram-trigger:hover img { transform: scale(1.006); }
.ea-arch-list { margin: 0 0 14px; padding-left: 18px; display: grid; gap: 5px; font-size: 0.85rem; line-height: 1.5; color: var(--vp-c-text-1); }
.ea-tags { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 18px; }
.ea-tag { font-size: 0.72rem; font-weight: 600; padding: 3px 9px; border-radius: 5px; background: var(--vp-c-bg-soft); border: 1px solid var(--ms-border-subtle); color: var(--vp-c-text-2); }
.ea-actions { display: flex; flex-wrap: wrap; gap: 10px; }
.ea-deep { padding: 52px 0 64px; background: var(--ms-surface-subtle); border-top: 1px solid var(--ms-border-subtle); }
.ea-deep-head { max-width: 820px; margin-bottom: 22px; }
.ea-deep-sub { margin: 8px 0 0; font-size: 0.95rem; line-height: 1.6; color: var(--vp-c-text-2); }
.ea-cta-band { margin-top: 26px; padding: 24px 26px; border-radius: 12px; border: 1px solid var(--ms-border-subtle); border-left: 4px solid #0078d4; background: var(--ms-surface-card); box-shadow: var(--ms-shadow-sm); display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 18px; }
.ea-cta-band > div:first-child { max-width: 620px; }
.ea-cta-band strong { display: block; font-size: 1.05rem; margin-bottom: 5px; }
.ea-cta-band p { margin: 0; font-size: 0.88rem; line-height: 1.56; color: var(--vp-c-text-2); }
.ea-cta-btns { display: flex; flex-wrap: wrap; gap: 10px; }
.ea-lightbox { position: fixed; inset: 0; z-index: 200; background: rgba(3, 9, 20, 0.86); backdrop-filter: blur(6px); display: flex; align-items: center; justify-content: center; padding: 20px; }
.ea-lightbox-panel { width: min(1440px, 100%); max-height: calc(100vh - 40px); display: flex; flex-direction: column; border-radius: 14px; overflow: hidden; background: #061327; border: 1px solid rgba(56, 189, 248, 0.38); box-shadow: 0 24px 64px rgba(0, 0, 0, 0.65); }
.ea-lightbox-head { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px; padding: 12px 16px; background: #07162e; border-bottom: 1px solid rgba(148, 163, 184, 0.22); }
.ea-lightbox-code { display: block; font-size: 0.68rem; font-weight: 800; letter-spacing: 0.08em; color: #7dd3fc; text-transform: uppercase; }
.ea-lightbox-title { display: block; font-size: 0.98rem; font-weight: 720; color: #ffffff; }
.ea-lightbox-actions { display: flex; align-items: center; gap: 8px; }
.ea-lightbox-close { padding: 5px 12px; border-radius: 7px; border: 1px solid rgba(148, 163, 184, 0.36); background: rgba(30, 41, 59, 0.85); color: #f8fafc; font-family: inherit; font-size: 0.76rem; font-weight: 700; cursor: pointer; }
.ea-lightbox-close:hover { border-color: #f8fafc; background: rgba(51, 65, 85, 0.95); }
.ea-lightbox-stage { flex: 1; overflow: auto; padding: 12px; background: #040c1a; display: flex; align-items: center; justify-content: center; }
.ea-lightbox-stage img { display: block; max-width: 100%; max-height: calc(100vh - 150px); width: auto; height: auto; border-radius: 8px; }
.ea-lightbox-cap { margin: 0; padding: 9px 16px; font-size: 0.8rem; color: #cbd5e1; background: #07162e; border-top: 1px solid rgba(148, 163, 184, 0.18); }
</style>
