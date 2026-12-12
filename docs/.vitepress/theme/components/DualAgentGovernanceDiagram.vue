<script setup lang="ts">
import { useId } from 'vue'

const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
const id = (suffix: string) => `dag-${uid}-${suffix}`
</script>

<template>
  <div class="studio-diagram">
    <svg
      viewBox="0 0 1360 442"
      role="img"
      :aria-labelledby="`${id('title')} ${id('desc')}`"
    >
      <title :id="id('title')">Dual-Agent Privilege-Separated Governance and Verification Loop</title>
      <desc :id="id('desc')">
        Shows Stage 1 Drift and Memory stateful planner feeding Stage 2 Isolated Git Worktree Author Agent with hard tool-denial guardrails, running Stage 3 6-Gate Deterministic CI Verification, audited by Stage 4 Independent Read-Only Critic Agent emitting a machine-verifiable JSON verdict before Stage 5 Verified Ship, with rejected diffs feeding structured remediation notes back into Cycle Memory.
      </desc>

      <defs>
        <linearGradient :id="id('bg')" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color: var(--sd-bg-1)" />
          <stop offset="52%" style="stop-color: var(--sd-bg-2)" />
          <stop offset="100%" style="stop-color: var(--sd-bg-3)" />
        </linearGradient>

        <radialGradient :id="id('glow-blue')" cx="88%" cy="12%" r="50%">
          <stop offset="0%" style="stop-color: var(--sd-glow-blue); stop-opacity: var(--sd-glow-blue-op)" />
          <stop offset="100%" style="stop-color: var(--sd-glow-blue); stop-opacity: 0" />
        </radialGradient>

        <radialGradient :id="id('glow-teal')" cx="12%" cy="88%" r="44%">
          <stop offset="0%" style="stop-color: var(--sd-glow-teal); stop-opacity: var(--sd-glow-teal-op)" />
          <stop offset="100%" style="stop-color: var(--sd-glow-teal); stop-opacity: 0" />
        </radialGradient>

        <linearGradient :id="id('ribbon')" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#0078d4" />
          <stop offset="48%" stop-color="#00b7c3" />
          <stop offset="100%" stop-color="#7c3aed" />
        </linearGradient>

        <linearGradient :id="id('card-default')" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" style="stop-color: var(--sd-card-default-1)" />
          <stop offset="100%" style="stop-color: var(--sd-card-default-2)" />
        </linearGradient>

        <linearGradient :id="id('card-violet')" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" style="stop-color: var(--sd-card-violet-1)" />
          <stop offset="100%" style="stop-color: var(--sd-card-violet-2)" />
        </linearGradient>

        <linearGradient :id="id('card-teal')" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" style="stop-color: var(--sd-card-teal-1)" />
          <stop offset="100%" style="stop-color: var(--sd-card-teal-2)" />
        </linearGradient>

        <linearGradient :id="id('card-amber')" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" style="stop-color: var(--sd-card-amber-1)" />
          <stop offset="100%" style="stop-color: var(--sd-card-amber-2)" />
        </linearGradient>

        <linearGradient :id="id('card-emerald')" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" style="stop-color: var(--sd-card-emerald-1)" />
          <stop offset="100%" style="stop-color: var(--sd-card-emerald-2)" />
        </linearGradient>

        <pattern :id="id('grid')" width="32" height="32" patternUnits="userSpaceOnUse">
          <path
            d="M 32 0 L 0 0 0 32"
            fill="none"
            style="stroke: var(--sd-grid-stroke); stroke-opacity: var(--sd-grid-op)"
            stroke-width="1"
          />
        </pattern>

        <clipPath :id="id('clip')">
          <rect x="0" y="0" width="1360" height="442" rx="16" />
        </clipPath>

        <marker :id="id('arr-cyan')" viewBox="0 0 10 10" markerWidth="8.5" markerHeight="8.5" refX="8" refY="5" orient="auto" markerUnits="userSpaceOnUse">
          <path d="M1 1.5 L9 5 L1 8.5 L3 5 Z" fill="var(--sd-cyan)" />
        </marker>
        <marker :id="id('arr-violet')" viewBox="0 0 10 10" markerWidth="8.5" markerHeight="8.5" refX="8" refY="5" orient="auto" markerUnits="userSpaceOnUse">
          <path d="M1 1.5 L9 5 L1 8.5 L3 5 Z" fill="var(--sd-violet)" />
        </marker>
        <marker :id="id('arr-teal')" viewBox="0 0 10 10" markerWidth="8.5" markerHeight="8.5" refX="8" refY="5" orient="auto" markerUnits="userSpaceOnUse">
          <path d="M1 1.5 L9 5 L1 8.5 L3 5 Z" fill="var(--sd-teal)" />
        </marker>
        <marker :id="id('arr-emerald')" viewBox="0 0 10 10" markerWidth="8.5" markerHeight="8.5" refX="8" refY="5" orient="auto" markerUnits="userSpaceOnUse">
          <path d="M1 1.5 L9 5 L1 8.5 L3 5 Z" fill="var(--sd-emerald)" />
        </marker>
        <marker :id="id('arr-amber')" viewBox="0 0 10 10" markerWidth="8.5" markerHeight="8.5" refX="8" refY="5" orient="auto" markerUnits="userSpaceOnUse">
          <path d="M1 1.5 L9 5 L1 8.5 L3 5 Z" fill="var(--sd-amber)" />
        </marker>
      </defs>

      <!-- Canvas & Studio Frame -->
      <g :clip-path="`url(#${id('clip')})`">
        <rect x="0" y="0" width="1360" height="442" :fill="`url(#${id('bg')})`" />
        <rect x="0" y="0" width="1360" height="442" :fill="`url(#${id('glow-blue')})`" />
        <rect x="0" y="0" width="1360" height="442" :fill="`url(#${id('glow-teal')})`" />
        <rect x="0" y="0" width="1360" height="442" :fill="`url(#${id('grid')})`" />
        <rect x="0" y="0" width="1360" height="4" :fill="`url(#${id('ribbon')})`" />
      </g>
      <rect x="0.75" y="0.75" width="1358.5" height="440.5" rx="15.5" fill="none" stroke="var(--sd-outer-border)" stroke-width="1.5" />

      <!-- Header -->
      <g class="sd-sans">
        <rect x="34" y="22" width="424" height="24" rx="12" fill="var(--sd-header-pill-bg)" stroke="var(--sd-header-pill-border)" stroke-opacity="0.7" stroke-width="1" />
        <circle cx="49" cy="34" r="3.5" fill="var(--sd-header-pill-dot)" />
        <text x="60" y="38" font-size="10.4" font-weight="700" letter-spacing="0.85" fill="var(--sd-header-pill-text)">
          BUILT-IN PLATFORM GOVERNANCE · DUAL-AGENT LOOP
        </text>

        <text x="34" y="75" font-size="26" font-weight="700" letter-spacing="-0.4">
          <tspan fill="var(--sd-title-1)">Privilege-Separated </tspan>
          <tspan fill="var(--sd-title-accent)">Verification &amp; ARB Gate</tspan>
        </text>
        <text x="34" y="97" font-size="12.6" fill="var(--sd-subtitle)">
          Scoped write-sandboxed Author Agent, 6 deterministic CI verification gates &amp; independent read-only Critic Agent
        </text>

        <!-- Legend -->
        <rect x="854" y="22" width="472" height="72" rx="11" fill="var(--sd-legend-bg)" style="fill-opacity: var(--sd-legend-op)" stroke="var(--sd-legend-border)" stroke-width="1.2" />
        <text x="872" y="39" font-size="9.6" font-weight="700" letter-spacing="0.9" fill="var(--sd-legend-kicker)">PRIVILEGE SEPARATION LEGEND</text>

        <circle cx="878" cy="57" r="4.5" fill="var(--sd-violet)" />
        <text x="890" y="61" font-size="11.2" fill="var(--sd-text-2)">Scoped Author Sandbox</text>
        <circle cx="1090" cy="57" r="4.5" fill="var(--sd-teal)" />
        <text x="1102" y="61" font-size="11.2" fill="var(--sd-text-2)">6-Stage Deterministic CI</text>

        <circle cx="878" cy="79" r="4.5" fill="var(--sd-amber)" />
        <text x="890" y="83" font-size="11.2" fill="var(--sd-text-2)">Read-Only Critic (No Self-Approve)</text>
        <circle cx="1090" cy="79" r="4.5" fill="var(--sd-emerald)" />
        <text x="1102" y="83" font-size="11.2" fill="var(--sd-text-2)">Verified Merge &amp; Publish</text>
      </g>

      <!-- Main Loop Container -->
      <g class="sd-sans">
        <rect x="34" y="114" width="1292" height="304" rx="14" fill="var(--sd-panel-bg)" style="fill-opacity: var(--sd-panel-op)" stroke="var(--sd-panel-border)" stroke-width="1.2" />

        <!-- STEP 1 -->
        <g class="sd-shadow">
          <rect x="52" y="136" width="224" height="196" rx="11" :fill="`url(#${id('card-default')})`" stroke="var(--sd-cyan)" stroke-width="1.55" />
          <rect x="52" y="136" width="224" height="4" rx="2" fill="var(--sd-cyan)" />
          <rect x="68" y="152" width="64" height="19" rx="9.5" fill="var(--sd-cyan-soft)" stroke="var(--sd-cyan)" stroke-opacity="0.55" stroke-width="1" />
          <text x="100" y="165" text-anchor="middle" font-size="9.6" font-weight="700" letter-spacing="0.7" fill="var(--sd-cyan-text)">STEP 01</text>

          <text x="68" y="193" font-size="15" font-weight="700" fill="var(--sd-text-1)">Drift &amp; Memory</text>
          <text x="68" y="218" font-size="11.6" fill="var(--sd-text-2)">• Track freshness ledger</text>
          <text x="68" y="239" font-size="11.6" fill="var(--sd-text-2)">• Prior critic rejections</text>
          <text x="68" y="260" font-size="11.6" fill="var(--sd-text-2)">• Queued spec backlog</text>

          <rect x="68" y="294" width="124" height="22" rx="6" fill="var(--sd-cyan-soft)" stroke="var(--sd-cyan)" stroke-opacity="0.55" stroke-width="0.9" />
          <text x="130" y="309" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--sd-cyan-text)">Stateful Planner</text>
        </g>

        <path d="M 276 234 H 306" stroke="var(--sd-cyan)" stroke-width="2" fill="none" :marker-end="`url(#${id('arr-cyan')})`" />

        <!-- STEP 2 -->
        <g class="sd-shadow">
          <rect x="310" y="136" width="224" height="196" rx="11" :fill="`url(#${id('card-violet')})`" stroke="var(--sd-violet)" stroke-width="1.65" />
          <rect x="310" y="136" width="224" height="4" rx="2" fill="var(--sd-violet)" />
          <rect x="326" y="152" width="64" height="19" rx="9.5" fill="var(--sd-violet-soft)" stroke="var(--sd-violet)" stroke-opacity="0.6" stroke-width="1" />
          <text x="358" y="165" text-anchor="middle" font-size="9.6" font-weight="700" letter-spacing="0.7" fill="var(--sd-violet-text)">STEP 02</text>

          <text x="326" y="193" font-size="15" font-weight="700" fill="var(--sd-text-1)">Author Agent</text>
          <text x="326" y="218" font-size="11.6" fill="var(--sd-text-2)">• Ephemeral Git worktree</text>
          <text x="326" y="239" font-size="11.6" fill="var(--sd-text-2)">• Hard --deny-tool walls</text>
          <text x="326" y="260" font-size="11.6" fill="var(--sd-text-2)">• 1 scoped surgical diff</text>

          <rect x="326" y="294" width="122" height="22" rx="6" fill="var(--sd-violet-soft)" stroke="var(--sd-violet)" stroke-opacity="0.55" stroke-width="0.9" />
          <text x="387" y="309" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--sd-violet-text)">Write Sandbox</text>
        </g>

        <path d="M 534 234 H 564" stroke="var(--sd-violet)" stroke-width="2" fill="none" :marker-end="`url(#${id('arr-violet')})`" />

        <!-- STEP 3 -->
        <g class="sd-shadow">
          <rect x="568" y="136" width="224" height="196" rx="11" :fill="`url(#${id('card-teal')})`" stroke="var(--sd-teal)" stroke-width="1.6" />
          <rect x="568" y="136" width="224" height="4" rx="2" fill="var(--sd-teal)" />
          <rect x="584" y="152" width="64" height="19" rx="9.5" fill="var(--sd-teal-soft)" stroke="var(--sd-teal)" stroke-opacity="0.6" stroke-width="1" />
          <text x="616" y="165" text-anchor="middle" font-size="9.6" font-weight="700" letter-spacing="0.7" fill="var(--sd-teal-text)">STEP 03</text>

          <text x="584" y="193" font-size="15" font-weight="700" fill="var(--sd-text-1)">6-Gate Verify</text>
          <text x="584" y="218" font-size="11.6" fill="var(--sd-text-2)">• Sanitization + CLI tests</text>
          <text x="584" y="239" font-size="11.6" fill="var(--sd-text-2)">• 36 Studio unit tests</text>
          <text x="584" y="260" font-size="11.6" fill="var(--sd-text-2)">• Build + Links + XML</text>

          <rect x="584" y="294" width="128" height="22" rx="6" fill="var(--sd-teal-soft)" stroke="var(--sd-teal)" stroke-opacity="0.55" stroke-width="0.9" />
          <text x="648" y="309" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--sd-teal-text)">Deterministic CI</text>
        </g>

        <path d="M 792 234 H 822" stroke="var(--sd-teal)" stroke-width="2" fill="none" :marker-end="`url(#${id('arr-teal')})`" />

        <!-- STEP 4 -->
        <g class="sd-shadow">
          <rect x="826" y="136" width="224" height="196" rx="11" :fill="`url(#${id('card-amber')})`" stroke="var(--sd-amber)" stroke-width="1.65" />
          <rect x="826" y="136" width="224" height="4" rx="2" fill="var(--sd-amber)" />
          <rect x="842" y="152" width="64" height="19" rx="9.5" fill="var(--sd-amber-soft)" stroke="var(--sd-amber)" stroke-opacity="0.6" stroke-width="1" />
          <text x="874" y="165" text-anchor="middle" font-size="9.6" font-weight="700" letter-spacing="0.7" fill="var(--sd-amber-text)">STEP 04</text>

          <text x="842" y="193" font-size="15" font-weight="700" fill="var(--sd-text-1)">Critic Agent</text>
          <text x="842" y="218" font-size="11.6" fill="var(--sd-text-2)">• 100% read-only audit</text>
          <text x="842" y="239" font-size="11.6" fill="var(--sd-text-2)">• Checks PR diff &amp; math</text>
          <text x="842" y="260" font-size="11.6" fill="var(--sd-text-2)">• Emits JSON verdict</text>

          <rect x="842" y="294" width="142" height="22" rx="6" fill="var(--sd-amber-soft)" stroke="var(--sd-amber)" stroke-opacity="0.6" stroke-width="0.9" />
          <text x="913" y="309" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--sd-amber-text)">Zero Self-Approval</text>
        </g>

        <path d="M 1050 234 H 1080" stroke="var(--sd-emerald)" stroke-width="2.1" fill="none" :marker-end="`url(#${id('arr-emerald')})`" />

        <!-- STEP 5 -->
        <g class="sd-shadow">
          <rect x="1084" y="136" width="224" height="196" rx="11" :fill="`url(#${id('card-emerald')})`" stroke="var(--sd-emerald)" stroke-width="1.75" />
          <rect x="1084" y="136" width="224" height="4.5" rx="2" fill="var(--sd-emerald)" />
          <rect x="1100" y="152" width="64" height="19" rx="9.5" fill="var(--sd-emerald-soft)" stroke="var(--sd-emerald)" stroke-opacity="0.6" stroke-width="1" />
          <text x="1132" y="165" text-anchor="middle" font-size="9.6" font-weight="700" letter-spacing="0.7" fill="var(--sd-emerald-text)">STEP 05</text>

          <text x="1100" y="193" font-size="15" font-weight="700" fill="var(--sd-text-1)">Verified Ship</text>
          <text x="1100" y="218" font-size="11.6" fill="var(--sd-text-2)">• Atomic merge &amp; publish</text>
          <text x="1100" y="239" font-size="11.6" fill="var(--sd-text-2)">• Update live static site</text>
          <text x="1100" y="260" font-size="11.6" fill="var(--sd-text-2)">• Record immutable trail</text>

          <rect x="1100" y="294" width="114" height="22" rx="6" fill="var(--sd-emerald-soft)" stroke="var(--sd-emerald)" stroke-opacity="0.6" stroke-width="0.9" />
          <text x="1157" y="309" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--sd-emerald-text)">Release Gate</text>
        </g>

        <!-- Dashed Rejection Feedback Bus (Step 4 -> Step 1) -->
        <path
          d="M 938 332 V 376 Q 938 384 930 384 H 172 Q 164 384 164 376 V 336"
          stroke="var(--sd-amber)"
          stroke-width="2"
          stroke-dasharray="6 4"
          fill="none"
          :marker-end="`url(#${id('arr-amber')})`"
        />
        <rect x="278" y="370" width="546" height="28" rx="14" fill="var(--sd-amber-soft)" stroke="var(--sd-amber)" stroke-opacity="0.7" stroke-width="1.1" />
        <text x="551" y="388" text-anchor="middle" font-size="11.2" font-weight="700" fill="var(--sd-amber-text)">
          Rejected diffs record structured remediation notes into Cycle Memory — never merged silently
        </text>
      </g>
    </svg>
  </div>
</template>
