<script setup lang="ts">
import { computed, ref } from 'vue'
import { withBase } from 'vitepress'

type Category = 'all' | 'agents' | 'safety' | 'platform'

const activeCategory = ref<Category>('all')

interface FrontierProject {
  id: string
  category: Exclude<Category, 'all'>
  code: string
  status: string
  tone: 'blue' | 'violet' | 'teal' | 'amber' | 'emerald' | 'cyan'
  title: string
  subtitle: string
  trendTag: string
  impactMetric: string
  impactLabel: string
  summary: string
  architecturePoints: string[]
  stack: string[]
  primaryCta: { label: string; href: string; external?: boolean }
  secondaryCta: { label: string; href: string; external?: boolean }
  tertiaryCta?: { label: string; href: string; external?: boolean }
}

const projects: FrontierProject[] = [
  {
    id: 'frontier-decision-studio',
    category: 'platform',
    code: 'FLAGSHIP 01 · INTERACTIVE PLATFORM',
    status: 'LIVE WEB STUDIO + ACTION @v1',
    tone: 'blue',
    title: 'Enterprise AI Frontier Studio & 6-Tool Architecture Workbench',
    subtitle: 'Full-stack Microsoft Foundry production reference platform, browser simulators & drop-in CI gates',
    trendTag: 'Reasoning Economics · Sovereign Gateway · Unified AI Data Plane',
    impactMetric: '2.56× / 71%',
    impactLabel: 'PTU spike eliminated · Peak-season TCO saved',
    summary:
      'Turns complex Microsoft Foundry production trade-offs into interactive engineering software: 6 client-side calculators (two-regime GPT-5.6/6/6.1 PTU sizing, APIM spillover XML builder, multi-region cold-cache surge modeler, ACA sandbox & eval builder, AI Data Strategy advisor, and 30-min triage), 5 deep-dive blueprints (39 chapters), 7 MIT kits, and a reusable GitHub Action.',
    architecturePoints: [
      'Deterministic Pos 1–6 KV prefix caching + >15 RPM prompt_cache_key sharding',
      'SKU-aware Azure APIM Retry-After 429 spillover with unbuffered SSE & out-of-band FinOps OTel',
      'Zero-dependency MIT Python CI gates (PCR001–006, ARG001–007, DRG001–007) + 3 KQL workbooks',
    ],
    stack: ['Microsoft Foundry', 'GPT-5.6 / 6 / 6.1', 'Azure APIM', 'Fabric IQ', 'Purview DSPM', 'Cosmos DiskANN', 'Vue 3 / VitePress'],
    primaryCta: { label: 'Launch 6-Tool Decision Studio', href: '/studio/' },
    secondaryCta: { label: 'Explore 5 Blueprints (39 Ch)', href: '/playbooks/' },
    tertiaryCta: { label: 'MIT Kits & Action @v1', href: '/papers/engineering-kits' },
  },
  {
    id: 'sandboxed-agent-harness',
    category: 'agents',
    code: 'FLAGSHIP 02 · AG-UI + MICROVM AGENTS',
    status: 'PUBLIC OSS · PYTHON + ACA',
    tone: 'violet',
    title: 'Sandboxed App-Operating Agent Harness',
    subtitle: 'personal-assistant-agent-harness — Embedded AI agent that operates real web app state inside microVMs',
    trendTag: 'App-Operating Agents · AG-UI Protocol · MicroVM Sandboxing',
    impactMetric: '3-Tier Isolation',
    impactLabel: 'Orchestrator · ACA Dynamic Sessions · Foundry IQ',
    summary:
      'Moves beyond passive chat sidebars by embedding an agent directly inside a live web application to navigate views, execute real CRUD state mutations, run grounded document RAG with citations, and draft/edit files — backed by hardware-isolated Azure Container Apps Dynamic Sessions and line-by-line AG-UI SSE streaming.',
    architecturePoints: [
      'Split-screen copilot + full workbench where every agent tool call mutates real persisted app state',
      'Three-tier security boundary separating web orchestrator from ephemeral ACA microVM execution',
      'Grounded document retrieval via Foundry IQ + Azure AI Content Understanding ingestion',
    ],
    stack: ['AG-UI SSE', 'FastAPI', 'ACA Dynamic Sessions', 'Foundry IQ', 'Content Understanding', 'Python'],
    primaryCta: { label: 'Inspect GitHub Repository', href: 'https://github.com/jluocsa/personal-assistant-agent-harness', external: true },
    secondaryCta: { label: 'Read 3-Tier Sandbox Blueprint', href: '/playbooks/agentic-rag-evals/02-sandboxed-agent-harness' },
    tertiaryCta: { label: 'Size MicroVM Pools', href: '/studio/#agent-eval' },
  },
  {
    id: 'multi-agent-critic-pipeline',
    category: 'agents',
    code: 'FLAGSHIP 03 · MULTI-AGENT MAF + MCP',
    status: 'PUBLIC OSS · ★5 COMBINED',
    tone: 'teal',
    title: 'Multi-Agent Autonomous PR Triage & Self-Review Critic Suite',
    subtitle: 'oss-tracker-agent & oss-status-tracker — Production multi-agent workflows on Microsoft Agent Framework',
    trendTag: 'Multi-Agent Critic Loops · Declarative MAF + MCP · Hybrid Determinism',
    impactMetric: '5-Stage Loop',
    impactLabel: 'Analyzer · CI Deep-Dive · Executor · Drafter · Self-Review Critic',
    summary:
      'A pair of real-world Microsoft Agent Framework (MAF) production pipelines on Azure OpenAI and GitHub Actions. Combines specialized LLM reasoning agents (triage analyzer, gated CI failure log investigator, digest drafter, and an independent self-review critic that audits claims before dispatch) with deterministic executors and declarative MCP workflows.',
    architecturePoints: [
      'Gated deep-dive investigator pulls failed CI logs only for flagged PRs to control token spend',
      'Self-review critic agent cross-checks drafted digests against raw classifications before alerting',
      'Companion oss-status-tracker pairs deterministic gh-CLI mode with declarative MAF WatcherAgent + TrackerAgent',
    ],
    stack: ['Microsoft Agent Framework', 'Azure OpenAI', 'MCP', 'GitHub Actions', 'Python', 'Declarative YAML'],
    primaryCta: { label: 'Explore oss-tracker-agent', href: 'https://github.com/jluocsa/oss-tracker-agent', external: true },
    secondaryCta: { label: 'Explore oss-status-tracker', href: 'https://github.com/jluocsa/oss-status-tracker', external: true },
    tertiaryCta: { label: 'Agentic Release Gates', href: '/playbooks/agentic-rag-evals/01-executive-thesis' },
  },
  {
    id: 'adversarial-safety-evals',
    category: 'safety',
    code: 'FLAGSHIP 04 · ADVERSARIAL SAFETY & EVALS',
    status: 'PUBLIC OSS · PYTHON + PYTORCH',
    tone: 'amber',
    title: 'Sentinel Evals & Deterministic CI Acceptance Contracts',
    subtitle: 'sentinel-evals + agent_release_gate.py — Reproducible multi-turn red-teaming & deterministic CI gates',
    trendTag: 'Multi-Turn Adversarial Red-Teaming · Deterministic Eval Contracts',
    impactMetric: '4 Attack Vectors',
    impactLabel: 'Role-Play · Stateful Confirmation · Language Mixing · Obfuscation',
    summary:
      'Replaces opaque aggregate accuracy scores with auditable, reproducible safety and reliability gates. sentinel-evals mutates synthetic multi-turn scenarios to measure unsafe-allow rate, over-refusal rate, and worst-category accuracy with PyTorch baselines — paired with this studio’s deterministic ARG001–ARG007 CI contract CLI and microsoft/waza skill benchmarks.',
    architecturePoints: [
      'Clean-room multi-turn adversarial benchmark exposing safety regressions hidden by single-turn averages',
      'Tracks unsafe-allow vs. over-refusal frontier alongside per-mutation & worst-category breakdowns',
      'Pairs offline PyTorch safety baselines with zero-dep CI contracts (citations, allowlists, cache & p95 SLOs)',
    ],
    stack: ['PyTorch', 'Multi-Turn Red-Teaming', 'ARG001–ARG007', 'Waza Skill Evals', 'HTML Reports', 'Python'],
    primaryCta: { label: 'Inspect sentinel-evals Repo', href: 'https://github.com/jluocsa/sentinel-evals', external: true },
    secondaryCta: { label: 'Open Eval Contract Builder', href: '/studio/#agent-eval' },
    tertiaryCta: { label: 'Deterministic Evals Blueprint', href: '/playbooks/agentic-rag-evals/04-deterministic-eval-contracts' },
  },
  {
    id: 'regulatory-agentic-rag',
    category: 'platform',
    code: 'FLAGSHIP 05 · .NET 10 AGENTIC RAG',
    status: 'PUBLIC OSS · .NET 10 + MAF',
    tone: 'emerald',
    title: 'Effective-Date Regulatory Horizon-Scanning Agentic RAG',
    subtitle: 'agentic-rag-scanner — Audit-ready regulatory intelligence built on .NET 10 & Microsoft Agent Framework',
    trendTag: 'Regulated Enterprise RAG · Temporal Grounding · .NET 10 AI',
    impactMetric: 'Audit-Ready Lineage',
    impactLabel: 'Publication vs. In-Force vs. Tax-Year Effective Dates',
    summary:
      'Production-patterned .NET 10 and Microsoft Agent Framework (MAF) agentic RAG pipeline built for regulated assurance and compliance workflows. Searches authoritative primary legislative sources by jurisdiction and topic groups, evaluates relevance, resolves effective-date semantics, and persists versioned audit trails with CSV/Excel export.',
    architecturePoints: [
      'Effective-date aware reasoning distinguishing publication date, in-force date, and tax-year scope',
      'Authoritative source allowlists with structured relevance scoring and versioned per-run persistence',
      'Directly aligns with this studio’s Regulated Multi-Engagement Ethical-Wall Profile & Purview DSPM gates',
    ],
    stack: ['.NET 10', 'C#', 'Microsoft Agent Framework', 'Agentic RAG', 'Audit Lineage', 'Regulated AI'],
    primaryCta: { label: 'Inspect agentic-rag-scanner', href: 'https://github.com/jluocsa/agentic-rag-scanner', external: true },
    secondaryCta: { label: 'Regulated Ethical-Wall Profile', href: '/playbooks/prompt-caching/profiles/regulated-multi-engagement' },
    tertiaryCta: { label: 'AI Data Governance (PB05)', href: '/playbooks/ai-data-strategy/01-executive-thesis' },
  },
  {
    id: 'autonomous-dual-agent',
    category: 'safety',
    code: 'FLAGSHIP 06 · AUTONOMOUS DUAL-AGENT LOOP',
    status: 'BUILT-IN FRONTIER ARCHITECTURE',
    tone: 'cyan',
    title: '24/7 Dual-Agent Self-Evolving Architecture & ARB Critic Engine',
    subtitle: 'Closed-loop Author Agent + Independent Read-Only Critic with worktree isolation & deterministic verdicts',
    trendTag: 'Autonomous Software Evolution · Read-Only Critic Separation · Guardrailed Loops',
    impactMetric: 'Zero-Trust Loop',
    impactLabel: 'Isolated Worktree Author + Independent Read-Only ARB Critic',
    summary:
      'Demonstrates how to run autonomous engineering agents safely in production without blind self-approval. A stateful orchestrator balances improvements across all 6 platform tracks, dispatches a scoped Author Agent inside an isolated Git worktree with hard tool-denial boundaries, and requires a separate Read-Only Critic Agent to emit a deterministic JSON verdict before merge and deployment.',
    architecturePoints: [
      'Strict privilege separation: Author writes inside an ephemeral worktree; Critic is 100% read-only',
      'Persistent closed-loop memory ledger learns from past merges, queued backlogs & critic rejections',
      'Automated 6-gate verification (sanitization, CLI self-tests, Vue tests, build, link & XML validation)',
    ],
    stack: ['Copilot SDK Agents', 'Isolated Git Worktrees', 'JSON Verdict Gates', 'Cross-Platform Watchdog', 'Node.js'],
    primaryCta: { label: 'Inspect Dual-Agent Topology Below', href: '#autonomous-dual-agent-blueprint' },
    secondaryCta: { label: 'OTel & Release Gates (PB04)', href: '/playbooks/agentic-rag-evals/05-otel-tracing-release-gates' },
    tertiaryCta: { label: 'View Repo Source', href: 'https://github.com/jluocsa/enterprise-ai-frontier-studio/tree/main/.github/agents', external: true },
  },
]

const filteredProjects = computed(() => {
  if (activeCategory.value === 'all') return projects
  return projects.filter(p => p.category === activeCategory.value)
})

const ecosystemHighlights = [
  { label: 'Frontier Projects', value: '6 Live Systems', note: 'Spanning Python, .NET 10, Vue 3, PyTorch & Azure APIM XML' },
  { label: 'Interactive Simulators', value: '6 Browser Tools', note: 'Zero-backend engineering calculators & policy generators' },
  { label: 'Production Blueprints', value: '5 Tracks · 39 Ch', note: 'Caching/PTU, APIM Gateway, BCP, Agentic RAG & AI Data Plane' },
  { label: 'Automated Gates', value: '7 MIT Kits · 64 Checks', note: 'Reusable GitHub Action @v1 + Log Analytics KQL workbooks' },
]
</script>

<template>
  <div class="fs-page">
    <!-- Hero -->
    <section class="fs-hero">
      <div class="fs-hero-bg" aria-hidden="true"></div>
      <div class="ms-container fs-hero-inner">
        <div class="ms-eyebrow">
          <span class="ms-eyebrow-dot"></span>
          <span>FLAGSHIP PORTFOLIO &middot; VERIFIED PUBLIC FRONTIER SYSTEMS</span>
        </div>
        <h1 class="fs-title">
          Frontier AI Project Showcase
          <span class="ms-hero-accent">Six Production-Patterned Systems Built for 2026 Enterprise Scale</span>
        </h1>
        <p class="fs-lead">
          Every project below is a real, inspectable engineering artifact spanning <strong>Microsoft Foundry</strong>,
          <strong>Microsoft Agent Framework</strong>, <strong>AG-UI + ACA MicroVMs</strong>,
          <strong>Multi-Turn Adversarial Safety</strong>, <strong>.NET 10 Agentic RAG</strong>, and
          <strong>Autonomous Dual-Agent Loops</strong>—uniting live code with interactive calculators and verifiable release math.
        </p>

        <div class="fs-metrics">
          <div v-for="m in ecosystemHighlights" :key="m.label" class="fs-metric-card">
            <span class="fs-metric-lbl">{{ m.label }}</span>
            <strong class="fs-metric-val">{{ m.value }}</strong>
            <span class="fs-metric-note">{{ m.note }}</span>
          </div>
        </div>
      </div>
    </section>

    <!-- Filterable Project Grid -->
    <section class="fs-grid-sec">
      <div class="ms-container">
        <div class="fs-toolbar">
          <div>
            <span class="fs-kicker">CURATED SHOWCASE &middot; CLICK TO EXPLORE CODE &amp; BLUEPRINTS</span>
            <h2 class="fs-h2">Flagship Engineering Portfolio</h2>
          </div>

          <div class="fs-pills" role="group" aria-label="Filter frontier projects by domain">
            <button type="button" :class="['fs-pill', { active: activeCategory === 'all' }]" @click="activeCategory = 'all'">
              All 6 Projects
            </button>
            <button type="button" :class="['fs-pill', { active: activeCategory === 'agents' }]" @click="activeCategory = 'agents'">
              Agentic Systems (2)
            </button>
            <button type="button" :class="['fs-pill', { active: activeCategory === 'safety' }]" @click="activeCategory = 'safety'">
              Safety, Evals &amp; Autonomous Loops (2)
            </button>
            <button type="button" :class="['fs-pill', { active: activeCategory === 'platform' }]" @click="activeCategory = 'platform'">
              Foundry Platform &amp; RAG (2)
            </button>
          </div>
        </div>

        <div class="fs-cards">
          <article
            v-for="p in filteredProjects"
            :id="p.id"
            :key="p.id"
            :class="['fs-card', `tone-${p.tone}`]"
          >
            <div class="fs-card-top">
              <span class="fs-card-code">{{ p.code }}</span>
              <span class="fs-card-status">{{ p.status }}</span>
            </div>

            <div class="fs-card-head">
              <div>
                <h3 class="fs-card-title">{{ p.title }}</h3>
                <p class="fs-card-sub">{{ p.subtitle }}</p>
              </div>
              <div class="fs-impact-box">
                <strong class="fs-impact-val">{{ p.impactMetric }}</strong>
                <span class="fs-impact-lbl">{{ p.impactLabel }}</span>
              </div>
            </div>

            <div class="fs-trend-line">
              <span class="fs-trend-kicker">2026 FRONTIER TREND:</span>
              <span>{{ p.trendTag }}</span>
            </div>

            <p class="fs-card-desc">{{ p.summary }}</p>

            <ul class="fs-arch-list">
              <li v-for="pt in p.architecturePoints" :key="pt">{{ pt }}</li>
            </ul>

            <div class="fs-stack-tags">
              <span v-for="tech in p.stack" :key="tech" class="fs-tag">{{ tech }}</span>
            </div>

            <div class="fs-card-actions">
              <a
                class="ms-btn ms-btn-primary"
                :href="p.primaryCta.external ? p.primaryCta.href : withBase(p.primaryCta.href)"
                :target="p.primaryCta.external ? '_blank' : undefined"
                :rel="p.primaryCta.external ? 'noopener' : undefined"
              >
                <span>{{ p.primaryCta.label }}</span>
                <span aria-hidden="true">{{ p.primaryCta.external ? '↗' : '→' }}</span>
              </a>
              <a
                class="ms-btn ms-btn-secondary"
                :href="p.secondaryCta.external ? p.secondaryCta.href : withBase(p.secondaryCta.href)"
                :target="p.secondaryCta.external ? '_blank' : undefined"
                :rel="p.secondaryCta.external ? 'noopener' : undefined"
              >
                <span>{{ p.secondaryCta.label }}</span>
                <span aria-hidden="true">{{ p.secondaryCta.external ? '↗' : '→' }}</span>
              </a>
              <a
                v-if="p.tertiaryCta"
                class="ms-btn ms-btn-ghost"
                :href="p.tertiaryCta.external ? p.tertiaryCta.href : withBase(p.tertiaryCta.href)"
                :target="p.tertiaryCta.external ? '_blank' : undefined"
                :rel="p.tertiaryCta.external ? 'noopener' : undefined"
              >
                <span>{{ p.tertiaryCta.label }}</span>
                <span aria-hidden="true">{{ p.tertiaryCta.external ? '↗' : '→' }}</span>
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- Featured Architecture Deep-Dive: Autonomous Dual-Agent Self-Evolving Loop -->
    <section id="autonomous-dual-agent-blueprint" class="fs-deep-sec">
      <div class="ms-container">
        <div class="fs-deep-head">
          <span class="fs-kicker">FRONTIER ARCHITECTURE SPOTLIGHT &middot; GOVERNED AUTONOMY</span>
          <h2 class="fs-h2">Inside the Dual-Agent Self-Evolving Architecture Engine</h2>
          <p class="fs-deep-sub">
            Why single-agent coding loops drift in enterprise repos—and how privilege separation between an isolated
            <strong>Author Agent</strong>, deterministic <strong>6-Gate Verification</strong>, and a
            <strong>Read-Only Critic Agent</strong> produces safe, auditable continuous evolution.
          </p>
        </div>

        <div class="arch-diagram">
          <svg
            viewBox="0 0 780 184"
            role="img"
            aria-labelledby="dual-agent-title dual-agent-desc"
            font-family="Segoe UI, Inter, -apple-system, sans-serif"
          >
            <title id="dual-agent-title">Dual-Agent Self-Evolving Architecture and Read-Only Critic Loop</title>
            <desc id="dual-agent-desc">Shows Persistent Memory and Track Balancer feeding an Isolated Git Worktree Author Agent with tool-denial boundaries, running 6 Automated CI Verification Gates, audited by an Independent Read-Only ARB Critic Agent emitting a deterministic JSON verdict before Squash-Merge and Live Pages Deployment.</desc>
            <defs>
              <marker id="fs-arr" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
                <path d="M0 0 L8 4 L0 8Z" fill="#0f766e" />
              </marker>
            </defs>

            <rect x="8" y="24" width="136" height="106" rx="7" fill="#edf3fb" stroke="#0284c7" stroke-width="1.5" />
            <text x="16" y="43" font-size="8.8" font-weight="700" fill="#183e62">1. Memory &amp; Planner</text>
            <text x="16" y="59" font-size="8.0" fill="#334e68">Track freshness score</text>
            <text x="16" y="73" font-size="8.0" fill="#334e68">Prior critic lessons</text>
            <text x="16" y="87" font-size="8.0" fill="#334e68">Queued backlog state</text>
            <text x="16" y="112" font-size="7.7" font-weight="700" fill="#1d4ed8">[Closed-Loop Ledger]</text>

            <path d="M144 77 H164" stroke="#0f766e" stroke-width="1.8" marker-end="url(#fs-arr)" />

            <rect x="168" y="24" width="144" height="106" rx="7" fill="#f5f3ff" stroke="#7c3aed" stroke-width="1.5" />
            <text x="176" y="43" font-size="8.8" font-weight="700" fill="#5b21b6">2. Author Agent</text>
            <text x="176" y="59" font-size="8.0" fill="#334e68">Ephemeral Git worktree</text>
            <text x="176" y="73" font-size="8.0" fill="#334e68">Hard --deny-tool walls</text>
            <text x="176" y="87" font-size="8.0" fill="#334e68">1 surgical diff + spec</text>
            <text x="176" y="112" font-size="7.7" font-weight="700" fill="#6d28d9">[Scoped Write Sandbox]</text>

            <path d="M312 77 H332" stroke="#0f766e" stroke-width="1.8" marker-end="url(#fs-arr)" />

            <rect x="336" y="24" width="136" height="106" rx="7" fill="#eaf7f5" stroke="#0f766e" stroke-width="1.5" />
            <text x="344" y="43" font-size="8.8" font-weight="700" fill="#115e59">3. 6-Gate Verify</text>
            <text x="344" y="59" font-size="8.0" fill="#334e68">Sanitization + CLI tests</text>
            <text x="344" y="73" font-size="8.0" fill="#334e68">Vue studio unit tests</text>
            <text x="344" y="87" font-size="8.0" fill="#334e68">Build + Links + XML</text>
            <text x="344" y="112" font-size="7.7" font-weight="700" fill="#0f766e">[Deterministic CI]</text>

            <path d="M472 77 H492" stroke="#0f766e" stroke-width="1.8" marker-end="url(#fs-arr)" />

            <rect x="496" y="24" width="136" height="106" rx="7" fill="#fff7eb" stroke="#d97706" stroke-width="1.5" />
            <text x="504" y="43" font-size="8.8" font-weight="700" fill="#92400e">4. Critic Agent</text>
            <text x="504" y="59" font-size="8.0" fill="#334e68">100% read-only audit</text>
            <text x="504" y="73" font-size="8.0" fill="#334e68">Checks PR diff &amp; facts</text>
            <text x="504" y="87" font-size="8.0" fill="#334e68">Emits JSON verdict</text>
            <text x="504" y="112" font-size="7.7" font-weight="700" fill="#b45309">[Zero Self-Approval]</text>

            <path d="M632 77 H652" stroke="#0f766e" stroke-width="1.8" marker-end="url(#fs-arr)" />

            <rect x="656" y="24" width="116" height="106" rx="7" fill="#eaf4f5" stroke="#0f766e" stroke-width="1.5" />
            <text x="664" y="43" font-size="8.8" font-weight="700" fill="#115e59">5. Live Ship</text>
            <text x="664" y="59" font-size="8.0" fill="#334e68">Squash-merge PR</text>
            <text x="664" y="73" font-size="8.0" fill="#334e68">Deploy live Pages</text>
            <text x="664" y="87" font-size="8.0" fill="#334e68">Feed next memory</text>
            <text x="664" y="112" font-size="7.7" font-weight="700" fill="#0f766e">[Verified Release]</text>

            <path d="M564 130 V156 H76 V134" stroke="#b45309" stroke-width="1.4" stroke-dasharray="4 3" fill="none" marker-end="url(#fs-arr)" />
            <text x="206" y="151" font-size="8.0" font-weight="600" fill="#92400e">Rejected diffs write structured lessons back into Cycle Memory — never merged silently</text>
          </svg>
        </div>

        <div class="fs-cta-band">
          <div>
            <strong>Want to explore the trends driving these six systems?</strong>
            <p>
              Open the 2026 Enterprise Frontier AI Trends Radar to see the exact architectural shifts separating scalable
              Foundry platforms from stalled AI pilots—or test the live calculators directly in your browser.
            </p>
          </div>
          <div class="fs-cta-btns">
            <a class="ms-btn ms-btn-primary" :href="withBase('/trends/')">
              Explore 2026 AI Trends Radar &rarr;
            </a>
            <a class="ms-btn ms-btn-secondary" :href="withBase('/studio/')">
              Launch 6-Tool Decision Studio
            </a>
            <a
              class="ms-btn ms-btn-secondary"
              href="https://www.linkedin.com/in/jluous/"
              target="_blank"
              rel="noopener"
            >
              Connect on LinkedIn &nearr;
            </a>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.fs-page {
  width: 100%;
  color: var(--vp-c-text-1);
}

.fs-hero {
  position: relative;
  overflow: hidden;
  padding: 50px 0 38px;
  background: var(--ms-hero-bg);
  border-bottom: 1px solid var(--ms-border-subtle);
}

.fs-hero-bg {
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

.fs-hero-inner {
  position: relative;
  z-index: 1;
}

.fs-title {
  margin: 0 0 14px;
  font-size: clamp(2rem, 3.3vw, 2.95rem);
  font-weight: 700;
  line-height: 1.12;
  letter-spacing: -0.028em;
}

.fs-lead {
  margin: 0 0 26px;
  max-width: 820px;
  font-size: 1.03rem;
  line-height: 1.64;
  color: var(--vp-c-text-2);
}

.fs-lead strong {
  color: var(--vp-c-text-1);
}

.fs-metrics {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 14px;
}

@media (max-width: 960px) {
  .fs-metrics {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 560px) {
  .fs-metrics {
    grid-template-columns: 1fr;
  }
}

.fs-metric-card {
  display: flex;
  flex-direction: column;
  padding: 15px 17px;
  border-radius: 10px;
  border: 1px solid var(--ms-border-subtle);
  border-top: 3px solid #0078d4;
  background: var(--ms-surface-card);
  box-shadow: var(--ms-shadow-sm);
}

.fs-metric-lbl {
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--vp-c-text-2);
  margin-bottom: 4px;
}

.fs-metric-val {
  font-size: 1.24rem;
  font-weight: 720;
  color: var(--vp-c-brand-1);
  margin-bottom: 4px;
}

.fs-metric-note {
  font-size: 0.78rem;
  line-height: 1.44;
  color: var(--vp-c-text-2);
}

.fs-grid-sec {
  padding: 46px 0 54px;
  background: var(--vp-c-bg);
}

.fs-toolbar {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  flex-wrap: wrap;
  gap: 16px;
  margin-bottom: 24px;
}

.fs-kicker {
  display: inline-block;
  font-size: 0.71rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  color: var(--vp-c-brand-1);
  margin-bottom: 6px;
}

.fs-h2 {
  margin: 0 !important;
  padding: 0 !important;
  border: none !important;
  font-size: clamp(1.42rem, 2.25vw, 1.88rem);
  font-weight: 680;
  letter-spacing: -0.022em;
  line-height: 1.22;
}

.fs-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.fs-pill {
  padding: 6px 14px;
  border-radius: 999px;
  border: 1px solid var(--ms-border-subtle);
  background: var(--ms-surface-card);
  color: var(--vp-c-text-2);
  font-family: inherit;
  font-size: 0.8rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.14s ease;
}

.fs-pill:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}

.fs-pill.active {
  background: #0078d4;
  border-color: #0078d4;
  color: #ffffff;
}

.fs-cards {
  display: flex;
  flex-direction: column;
  gap: 22px;
}

.fs-card {
  padding: 24px 26px;
  border-radius: 12px;
  border: 1px solid var(--ms-border-subtle);
  border-top: 3px solid #0078d4;
  background: var(--ms-surface-card);
  box-shadow: var(--ms-shadow-sm);
  transition: box-shadow 0.16s ease, border-color 0.16s ease;
}

.fs-card:hover {
  box-shadow: var(--ms-shadow-md);
}

.fs-card.tone-violet { border-top-color: #7c3aed; }
.fs-card.tone-teal { border-top-color: #0f766e; }
.fs-card.tone-amber { border-top-color: #d97706; }
.fs-card.tone-emerald { border-top-color: #059669; }
.fs-card.tone-cyan { border-top-color: #0284c7; }

.fs-card-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 12px;
}

.fs-card-code {
  font-size: 0.71rem;
  font-weight: 700;
  letter-spacing: 0.065em;
  color: var(--vp-c-brand-1);
}

.fs-card-status {
  font-size: 0.69rem;
  font-weight: 700;
  padding: 3px 9px;
  border-radius: 999px;
  background: rgba(15, 118, 110, 0.10);
  color: var(--ms-accent-teal);
}

.fs-card-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 20px;
  margin-bottom: 12px;
}

@media (max-width: 820px) {
  .fs-card-head {
    flex-direction: column;
  }
}

.fs-card-title {
  margin: 0 0 4px;
  font-size: 1.24rem;
  font-weight: 680;
  line-height: 1.28;
  color: var(--vp-c-text-1);
}

.fs-card-sub {
  margin: 0;
  font-size: 0.88rem;
  color: var(--vp-c-text-2);
}

.fs-impact-box {
  flex-shrink: 0;
  min-width: 220px;
  padding: 10px 14px;
  border-radius: 8px;
  border: 1px solid var(--ms-border-subtle);
  background: var(--vp-c-bg-soft);
}

.fs-impact-val {
  display: block;
  font-size: 1.05rem;
  font-weight: 740;
  color: var(--vp-c-brand-1);
  margin-bottom: 2px;
}

.fs-impact-lbl {
  display: block;
  font-size: 0.74rem;
  line-height: 1.35;
  color: var(--vp-c-text-2);
}

.fs-trend-line {
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  padding: 5px 11px;
  margin-bottom: 12px;
  border-radius: 6px;
  background: var(--vp-c-brand-soft);
  font-size: 0.78rem;
  font-weight: 600;
  color: var(--vp-c-text-1);
}

.fs-trend-kicker {
  font-size: 0.68rem;
  font-weight: 750;
  letter-spacing: 0.06em;
  color: var(--vp-c-brand-1);
}

.fs-card-desc {
  margin: 0 0 12px;
  font-size: 0.91rem;
  line-height: 1.62;
  color: var(--vp-c-text-2);
}

.fs-arch-list {
  margin: 0 0 14px;
  padding-left: 18px;
  display: grid;
  gap: 5px;
  font-size: 0.85rem;
  line-height: 1.5;
  color: var(--vp-c-text-1);
}

.fs-stack-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 18px;
}

.fs-tag {
  font-size: 0.72rem;
  font-weight: 600;
  padding: 3px 9px;
  border-radius: 5px;
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--ms-border-subtle);
  color: var(--vp-c-text-2);
}

.fs-card-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.fs-deep-sec {
  padding: 52px 0 64px;
  background: var(--ms-surface-subtle);
  border-top: 1px solid var(--ms-border-subtle);
}

.fs-deep-head {
  max-width: 820px;
  margin-bottom: 22px;
}

.fs-deep-sub {
  margin: 8px 0 0;
  font-size: 0.95rem;
  line-height: 1.6;
  color: var(--vp-c-text-2);
}

.fs-cta-band {
  margin-top: 26px;
  padding: 24px 26px;
  border-radius: 12px;
  border: 1px solid var(--ms-border-subtle);
  border-left: 4px solid #0078d4;
  background: var(--ms-surface-card);
  box-shadow: var(--ms-shadow-sm);
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 18px;
}

.fs-cta-band > div:first-child {
  max-width: 620px;
}

.fs-cta-band strong {
  display: block;
  font-size: 1.05rem;
  margin-bottom: 5px;
}

.fs-cta-band p {
  margin: 0;
  font-size: 0.88rem;
  line-height: 1.56;
  color: var(--vp-c-text-2);
}

.fs-cta-btns {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}
</style>
