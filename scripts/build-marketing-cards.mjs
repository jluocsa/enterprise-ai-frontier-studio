#!/usr/bin/env node
/**
 * Deterministic Marketing Visual Asset Builder for Enterprise AI Frontier Studio.
 *
 * Renders pixel-crisp 2x supersampled PNGs via headless Chromium/Edge CDP:
 *   1. docs/public/og-card.png                                      (1200x630 LinkedIn / OpenGraph card)
 *   2. docs/public/video/enterprise-ai-frontier-studio-intro-poster.png (1920x1080 video poster)
 *   3. docs/public/video/readme-video-card.png                      (1920x1080 clickable README play card)
 */

import fs from 'node:fs'
import http from 'node:http'
import os from 'node:os'
import path from 'node:path'
import { spawn } from 'node:child_process'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, '..')
const OG_OUT = path.join(ROOT, 'docs', 'public', 'og-card.png')
const POSTER_OUT = path.join(ROOT, 'docs', 'public', 'video', 'enterprise-ai-frontier-studio-intro-poster.png')
const CARD_OUT = path.join(ROOT, 'docs', 'public', 'video', 'readme-video-card.png')

function findBrowser() {
  if (process.env.BROWSER_PATH && fs.existsSync(process.env.BROWSER_PATH)) {
    return process.env.BROWSER_PATH
  }
  const winCandidates = [
    path.join(process.env.ProgramFiles || 'C:\\Program Files', 'Google', 'Chrome', 'Application', 'chrome.exe'),
    path.join(process.env['ProgramFiles(x86)'] || 'C:\\Program Files (x86)', 'Microsoft', 'Edge', 'Application', 'msedge.exe'),
    path.join(process.env.ProgramFiles || 'C:\\Program Files', 'Microsoft', 'Edge', 'Application', 'msedge.exe'),
  ]
  for (const c of winCandidates) {
    if (fs.existsSync(c)) return c
  }
  throw new Error('Chrome/Edge not found. Set BROWSER_PATH.')
}

function buildOgCardHtml() {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body {
    width: 1200px; height: 630px; overflow: hidden;
    font-family: "Segoe UI Variable Display", "Segoe UI", -apple-system, Inter, sans-serif;
    background: #061327;
    color: #f8fafc;
    -webkit-font-smoothing: antialiased;
  }
  .canvas {
    position: relative;
    width: 1200px; height: 630px;
    padding: 40px 54px 36px;
    background:
      radial-gradient(680px 380px at 88% 12%, rgba(0, 183, 195, 0.22), transparent 68%),
      radial-gradient(620px 360px at 12% 8%, rgba(0, 120, 212, 0.28), transparent 68%),
      radial-gradient(500px 320px at 56% 92%, rgba(124, 58, 237, 0.16), transparent 68%),
      linear-gradient(180deg, #07162e 0%, #061124 62%, #050d1c 100%);
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }
  .ribbon {
    position: absolute; top: 0; left: 0; right: 0; height: 6px;
    background: linear-gradient(90deg, #0078d4 0%, #00b7c3 52%, #8b5cf6 100%);
  }
  .grid {
    position: absolute; inset: 0;
    background-image:
      linear-gradient(to right, rgba(56, 189, 248, 0.065) 1px, transparent 1px),
      linear-gradient(to bottom, rgba(56, 189, 248, 0.065) 1px, transparent 1px);
    background-size: 40px 40px;
    pointer-events: none;
  }
  .top-row {
    position: relative; z-index: 2;
    display: flex; align-items: center; justify-content: space-between;
  }
  .eyebrow-group {
    display: inline-flex; align-items: center; gap: 10px;
  }
  .eyebrow {
    display: inline-flex; align-items: center; gap: 10px;
    padding: 7px 16px; border-radius: 999px;
    background: rgba(14, 165, 233, 0.12);
    border: 1px solid rgba(56, 189, 248, 0.35);
    font-size: 13px; font-weight: 700; letter-spacing: 0.10em;
    color: #7dd3fc; text-transform: uppercase;
  }
  .oss-pill {
    display: inline-flex; align-items: center;
    padding: 7px 14px; border-radius: 999px;
    background: rgba(16, 185, 129, 0.16);
    border: 1px solid rgba(52, 211, 153, 0.38);
    font-size: 13px; font-weight: 800; letter-spacing: 0.10em;
    color: #34d399; text-transform: uppercase;
  }
  .dot {
    width: 9px; height: 9px; border-radius: 50%;
    background: #2dd4bf;
    box-shadow: 0 0 12px rgba(45, 212, 191, 0.9);
  }
  .edition-pill {
    padding: 7px 14px; border-radius: 999px;
    background: rgba(15, 23, 42, 0.72);
    border: 1px solid rgba(148, 163, 184, 0.28);
    font-size: 12px; font-weight: 700; letter-spacing: 0.08em;
    color: #cbd5e1; text-transform: uppercase;
  }
  .hero {
    position: relative; z-index: 2;
    margin-top: 8px;
  }
  h1 {
    font-size: 62px; font-weight: 800; line-height: 1.06;
    letter-spacing: -0.03em; color: #ffffff;
  }
  .accent {
    display: block;
    background: linear-gradient(92deg, #38bdf8 0%, #2dd4bf 55%, #a78bfa 100%);
    -webkit-background-clip: text; background-clip: text; color: transparent;
  }
  .lead {
    margin-top: 14px;
    font-size: 18px; line-height: 1.44; font-weight: 450;
    color: #cbd5e1; max-width: 1110px;
  }
  .lead strong { color: #f8fafc; font-weight: 700; }
  .kpi-strip {
    position: relative; z-index: 2;
    display: flex; align-items: center; gap: 14px;
    margin-top: 16px;
  }
  .kpi-chip {
    display: inline-flex; align-items: center; gap: 8px;
    padding: 7px 14px; border-radius: 8px;
    background: rgba(15, 28, 49, 0.85);
    border: 1px solid rgba(56, 189, 248, 0.25);
    font-size: 14px; color: #cbd5e1; font-weight: 600;
  }
  .kpi-chip strong { color: #38bdf8; font-weight: 800; font-size: 15px; }
  .kpi-chip.teal strong { color: #2dd4bf; }
  .kpi-chip.amber strong { color: #fbbf24; }
  .kpi-chip.violet strong { color: #c4b5fd; }
  .cards {
    position: relative; z-index: 2;
    display: grid; grid-template-columns: repeat(5, 1fr); gap: 14px;
    margin-top: 18px;
  }
  .card {
    background: rgba(11, 22, 40, 0.88);
    border: 1px solid rgba(148, 163, 184, 0.20);
    border-top: 3px solid #38bdf8;
    border-radius: 11px;
    padding: 15px 15px 14px;
    display: flex; flex-direction: column; justify-content: space-between;
    min-height: 146px;
  }
  .card.c2 { border-top-color: #a78bfa; }
  .card.c3 { border-top-color: #2dd4bf; }
  .card.c4 { border-top-color: #fbbf24; }
  .card.c5 { border-top-color: #34d399; }
  .ck {
    font-size: 10.5px; font-weight: 750; letter-spacing: 0.08em;
    text-transform: uppercase; color: #38bdf8; margin-bottom: 6px;
  }
  .c2 .ck { color: #c4b5fd; }
  .c3 .ck { color: #2dd4bf; }
  .c4 .ck { color: #fbbf24; }
  .c5 .ck { color: #34d399; }
  .ct {
    font-size: 16.5px; font-weight: 750; line-height: 1.22;
    color: #f8fafc; margin-bottom: 6px;
  }
  .cd {
    font-size: 12.5px; line-height: 1.38; color: #94a3b8;
  }
  .cf {
    margin-top: 10px;
    font-size: 10.5px; font-weight: 700; letter-spacing: 0.06em;
    color: #64748b; text-transform: uppercase;
  }
</style>
</head>
<body>
  <div class="canvas">
    <div class="ribbon"></div>
    <div class="grid"></div>

    <div class="top-row">
      <div class="eyebrow-group">
        <div class="eyebrow">
          <span class="dot"></span>
          <span>CSA ARCHITECTURE WORKBENCH FOR MICROSOFT FOUNDRY</span>
        </div>
        <span class="oss-pill">OPEN-SOURCE</span>
      </div>
      <div class="edition-pill">MIT &amp; CC BY 4.0 &middot; V2.1</div>
    </div>

    <div class="hero">
      <h1>
        Enterprise AI Frontier Studio
        <span class="accent" style="font-size:32.5px; margin-top:4px; white-space:nowrap;">Field Architecture Incubation &amp; CSA Workbench for Microsoft Foundry</span>
      </h1>
      <p class="lead">
        <strong>Peer-Learning Blueprints (39 Chapters)</strong>, <strong>ADS Sizing Calculators</strong>,
        4 Enterprise Topologies &amp; <strong>8 Executable MIT CI Gates</strong>.
      </p>
      <div class="kpi-strip">
        <div class="kpi-chip"><strong>2.56×</strong> Modeled PTU Spike Avoided</div>
        <div class="kpi-chip teal"><strong>71%</strong> Seasonal TCO Modeled</div>
        <div class="kpi-chip amber"><strong>&lt;15s</strong> Target Regional RTO</div>
        <div class="kpi-chip violet"><strong>64 Gates</strong> + Action @v1</div>
      </div>
    </div>

    <div class="cards">
      <div class="card c1">
        <div>
          <div class="ck">LAYER 01 · ECONOMICS</div>
          <div class="ct">GPT-5.6 / 6 / 6.1 / 6.2 PTU</div>
          <div class="cd">Pos 1–6 KV prefixes, &gt;15 RPM sharding &amp; two-regime PTU math</div>
        </div>
        <div class="cf">15 CHAPTERS · SIMULATOR</div>
      </div>
      <div class="card c2">
        <div>
          <div class="ck">LAYER 02 · GATEWAY</div>
          <div class="ct">Multi-Backend APIM AI Gateway</div>
          <div class="cd">Managed Identity, Retry-After 429 spillover, SSE &amp; FinOps OTel</div>
        </div>
        <div class="cf">6 CHAPTERS · XML BUILDER</div>
      </div>
      <div class="card c3">
        <div>
          <div class="ck">LAYER 03 · SOVEREIGN BCP</div>
          <div class="ct">Multi-Region Failover &amp; DR</div>
          <div class="cd">Data Zone residency, cold-cache surge math &amp; &lt;15s Game-Days</div>
        </div>
        <div class="cf">6 CHAPTERS · SURGE ADVISOR</div>
      </div>
      <div class="card c4">
        <div>
          <div class="ck">LAYER 04 · AGENTS &amp; EVALS</div>
          <div class="ct">ACA MicroVMs, RAG &amp; CI Contracts</div>
          <div class="cd">3-tier AG-UI sandboxes, Foundry IQ citations &amp; <span style="white-space:nowrap;">ARG001–009</span></div>
        </div>
        <div class="cf">6 CHAPTERS · EVAL BUILDER</div>
      </div>
      <div class="card c5">
        <div>
          <div class="ck">LAYER 05 · AI DATA PLANE</div>
          <div class="ct">Fabric IQ · Purview · Cosmos</div>
          <div class="cd">Tri-store grounding, &le;5m ACL revocation &amp; DiskANN + RRF</div>
        </div>
        <div class="cf">6 CHAPTERS · DATA ADVISOR</div>
      </div>
    </div>
  </div>
</body>
</html>`
}

function buildPosterHtml(withPlayButton) {
  const playButtonHtml = withPlayButton
    ? `
    <div class="play-wrap">
      <div class="play-pill">
        <div class="play-circle">
          <svg viewBox="0 0 24 24" width="34" height="34"><path fill="#ffffff" d="M8 5.14v14l11-7-11-7Z"/></svg>
        </div>
        <div class="play-text">
          <div class="play-main">Watch Full-Stack Architecture Walkthrough (5:47)</div>
          <div class="play-sub">1080p HD &middot; Voiceover + Score &middot; 11 Chapters &amp; Captions</div>
        </div>
      </div>
    </div>`
    : ''

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body {
    width: 1920px; height: 1080px; overflow: hidden;
    font-family: "Segoe UI Variable Display", "Segoe UI", -apple-system, Inter, sans-serif;
    background: #050d1c; color: #f8fafc;
    -webkit-font-smoothing: antialiased;
  }
  .stage {
    position: relative; width: 1920px; height: 1080px;
    background:
      radial-gradient(960px 540px at 84% 16%, rgba(0, 183, 195, 0.20), transparent 68%),
      radial-gradient(920px 520px at 14% 12%, rgba(0, 120, 212, 0.26), transparent 68%),
      radial-gradient(840px 440px at 52% 92%, rgba(124, 58, 237, 0.16), transparent 70%),
      linear-gradient(180deg, #06142a 0%, #050e1f 62%, #040915 100%);
    padding: 36px 76px 34px;
    display: flex; flex-direction: column; justify-content: space-between;
  }
  .ribbon {
    position: absolute; top: 0; left: 0; right: 0; height: 6px;
    background: linear-gradient(90deg, #0078d4 0%, #00b7c3 52%, #8b5cf6 100%);
  }
  .grid {
    position: absolute; inset: 0;
    background-image:
      linear-gradient(to right, rgba(56, 189, 248, 0.055) 1px, transparent 1px),
      linear-gradient(to bottom, rgba(56, 189, 248, 0.055) 1px, transparent 1px);
    background-size: 48px 48px;
    pointer-events: none;
  }
  .topbar {
    position: relative; z-index: 2;
    display: flex; align-items: center; justify-content: space-between;
  }
  .brand {
    display: flex; align-items: center; gap: 14px;
    font-size: 16px; font-weight: 750; letter-spacing: 0.11em;
    text-transform: uppercase; color: #e2e8f0;
  }
  .mark {
    width: 34px; height: 34px; border-radius: 9px;
    background: linear-gradient(135deg, #0078d4 0%, #00b7c3 60%, #7c3aed 100%);
    display: grid; place-items: center;
    box-shadow: 0 0 22px rgba(0, 183, 195, 0.4);
  }
  .brand span { color: #38bdf8; }
  .top-badges { display: flex; gap: 12px; }
  .tbadge {
    padding: 8px 16px; border-radius: 999px;
    background: rgba(15, 23, 42, 0.78);
    border: 1px solid rgba(56, 189, 248, 0.30);
    font-size: 13px; font-weight: 700; letter-spacing: 0.08em;
    color: #93c5fd; text-transform: uppercase;
  }
  .tbadge.teal {
    border-color: rgba(45, 212, 191, 0.38);
    color: #5eead4;
  }
  .center {
    position: relative; z-index: 2;
    display: flex; flex-direction: column; gap: 26px;
    margin-top: -10px;
  }
  .window {
    background: rgba(9, 19, 36, 0.90);
    border: 1px solid rgba(148, 163, 184, 0.24);
    border-radius: 18px;
    overflow: hidden;
    box-shadow: 0 28px 80px rgba(0, 0, 0, 0.55);
  }
  .win-chrome {
    height: 48px; padding: 0 22px;
    background: rgba(15, 28, 49, 0.94);
    border-bottom: 1px solid rgba(148, 163, 184, 0.16);
    display: flex; align-items: center; justify-content: space-between;
  }
  .dots { display: flex; gap: 9px; }
  .dots i { width: 12px; height: 12px; border-radius: 50%; display: block; }
  .dots i:nth-child(1) { background: #ef4444; }
  .dots i:nth-child(2) { background: #f59e0b; }
  .dots i:nth-child(3) { background: #10b981; }
  .url-bar {
    padding: 6px 26px; border-radius: 999px;
    background: rgba(5, 13, 28, 0.86);
    border: 1px solid rgba(148, 163, 184, 0.22);
    font-family: "Cascadia Code", Consolas, monospace;
    font-size: 14px; color: #94a3b8;
  }
  .win-meta {
    font-size: 13px; font-weight: 700; letter-spacing: 0.08em;
    color: #5eead4; text-transform: uppercase;
  }
  .win-body { padding: 38px 46px 42px; }
  .win-kicker {
    display: inline-block; padding: 7px 16px; border-radius: 999px;
    background: rgba(0, 120, 212, 0.16);
    border: 1px solid rgba(56, 189, 248, 0.36);
    font-size: 13px; font-weight: 750; letter-spacing: 0.09em;
    color: #7dd3fc; text-transform: uppercase; margin-bottom: 18px;
  }
  .win-title {
    font-size: 62px; font-weight: 800; line-height: 1.08;
    letter-spacing: -0.028em; color: #ffffff; margin-bottom: 16px;
  }
  .win-title span {
    background: linear-gradient(92deg, #38bdf8 0%, #2dd4bf 52%, #a78bfa 100%);
    -webkit-background-clip: text; background-clip: text; color: transparent;
  }
  .win-lead {
    font-size: 24px; line-height: 1.48; color: #cbd5e1;
    max-width: 1520px; margin-bottom: 24px;
  }
  .win-lead strong { color: #ffffff; font-weight: 700; }
  .pills { display: flex; flex-wrap: wrap; gap: 12px; }
  .pill {
    padding: 9px 18px; border-radius: 999px;
    font-size: 15px; font-weight: 700;
    border: 1px solid rgba(56, 189, 248, 0.34);
    background: rgba(14, 165, 233, 0.12);
    color: #7dd3fc;
  }
  .pill.p2 { border-color: rgba(167, 139, 250, 0.38); background: rgba(124, 58, 237, 0.15); color: #ddd6fe; }
  .pill.p3 { border-color: rgba(45, 212, 191, 0.38); background: rgba(15, 118, 110, 0.18); color: #5eead4; }
  .pill.p4 { border-color: rgba(251, 191, 36, 0.36); background: rgba(180, 83, 9, 0.16); color: #fde68a; }
  .pill.p5 { border-color: rgba(52, 211, 153, 0.38); background: rgba(5, 150, 105, 0.16); color: #6ee7b7; }
  .kpi-grid {
    display: grid; grid-template-columns: repeat(4, 1fr); gap: 22px;
  }
  .kpi {
    background: rgba(10, 21, 39, 0.90);
    border: 1px solid rgba(148, 163, 184, 0.22);
    border-top: 4px solid #38bdf8;
    border-radius: 14px;
    padding: 24px 26px;
  }
  .kpi.k2 { border-top-color: #2dd4bf; }
  .kpi.k3 { border-top-color: #fbbf24; }
  .kpi.k4 { border-top-color: #a78bfa; }
  .kval { font-size: 42px; font-weight: 800; line-height: 1.1; color: #38bdf8; margin-bottom: 6px; }
  .k2 .kval { color: #2dd4bf; }
  .k3 .kval { color: #fbbf24; }
  .k4 .kval { color: #c4b5fd; }
  .klbl { font-size: 19px; font-weight: 700; color: #f8fafc; margin-bottom: 8px; }
  .ktxt { font-size: 15.5px; line-height: 1.44; color: #94a3b8; }
  .play-wrap {
    position: relative; z-index: 3;
    display: flex; justify-content: center; margin-top: 4px;
  }
  .play-pill {
    display: inline-flex; align-items: center; gap: 22px;
    padding: 16px 40px 16px 22px;
    border-radius: 999px;
    background: rgba(6, 17, 34, 0.95);
    border: 3px solid rgba(56, 189, 248, 0.92);
    box-shadow: 0 0 0 10px rgba(0, 140, 228, 0.18), 0 16px 40px rgba(0, 0, 0, 0.55);
  }
  .play-circle {
    width: 68px; height: 68px; border-radius: 50%;
    background: linear-gradient(135deg, #0078d4 0%, #0284c7 100%);
    display: grid; place-items: center;
    box-shadow: 0 4px 18px rgba(0, 120, 212, 0.55);
  }
  .play-main { font-size: 30px; font-weight: 800; color: #ffffff; line-height: 1.18; }
  .play-sub { font-size: 19px; color: #7dd3fc; font-weight: 500; margin-top: 2px; }
  .bottombar {
    position: relative; z-index: 2;
    display: flex; align-items: center; justify-content: space-between;
    font-size: 15px; color: #94a3b8;
  }
  .bottombar strong { color: #e2e8f0; }
  .bottombar code {
    font-family: "Cascadia Code", Consolas, monospace;
    color: #7dd3fc; font-size: 15px;
  }
</style>
</head>
<body>
  <div class="stage">
    <div class="ribbon"></div>
    <div class="grid"></div>

    <div class="topbar">
      <div class="brand">
        <div class="mark">
          <svg viewBox="0 0 24 24" width="20" height="20"><path fill="#ffffff" d="M12 2 3 7v10l9 5 9-5V7l-9-5Zm0 2.3L18.7 8 12 11.7 5.3 8 12 4.3ZM5 9.8l6 3.3v6.6l-6-3.3V9.8Zm14 6.6-6 3.3v-6.6l6-3.3v6.6Z"/></svg>
        </div>
        MICROSOFT FOUNDRY &amp; AZURE AI &middot; <span>OPEN-SOURCE PRODUCTION REFERENCE</span>
      </div>
      <div class="top-badges">
        <div class="tbadge">MIT &amp; CC BY 4.0 &middot; V2.1</div>
        <div class="tbadge teal">&bull; FULL-STACK ARCHITECTURE WALKTHROUGH</div>
      </div>
    </div>

    <div class="center">
      <div class="window">
        <div class="win-chrome">
          <div class="dots"><i></i><i></i><i></i></div>
          <div class="url-bar">https://jluocsa.github.io/enterprise-ai-frontier-studio/</div>
          <div class="win-meta">OPEN SOURCE &middot; ZERO TELEMETRY</div>
        </div>
        <div class="win-body">
          <div class="win-kicker">PRODUCTION BLUEPRINTS, CALCULATORS &amp; CI GATES FOR MICROSOFT FOUNDRY</div>
          <div class="win-title">Enterprise AI Frontier Studio &mdash; <span>Reference Hub</span></div>
          <div class="win-lead">
            Open-source engineering workbench distilled from large regulated deployments: <strong>5 full-stack Microsoft Foundry blueprints (39 chapters)</strong>,
            <strong>4 enterprise reference architectures</strong>,
            <strong>6 zero-backend calculators</strong>, and <strong>8 executable MIT CI/CD kits</strong>.
          </div>
          <div class="pills">
            <span class="pill">GPT-5.6 / 6 / 6.1 / 6.2 PTU</span>
            <span class="pill p2">APIM Retry-After AI Gateway</span>
            <span class="pill p3">Multi-Region BCP (&lt;15s RTO)</span>
            <span class="pill p4">ACA MicroVMs &amp; Deterministic Evals</span>
            <span class="pill p5">Fabric IQ &middot; Purview &middot; Cosmos Hybrid</span>
          </div>
        </div>
      </div>

      <div class="kpi-grid">
        <div class="kpi k1">
          <div class="kval">5 Blueprints</div>
          <div class="klbl">39 Deep-Dive Chapters</div>
          <div class="ktxt">Caching &amp; PTU, APIM AI Gateway, Multi-Region BCP, Sandboxed Agentic RAG &amp; AI Data Plane.</div>
        </div>
        <div class="kpi k2">
          <div class="kval">6 Simulators</div>
          <div class="klbl">Live Decision Studio</div>
          <div class="ktxt">Zero-backend PTU/TCO, APIM XML, BCP cold-cache surge, microVM/eval, Data Strategy &amp; triage.</div>
        </div>
        <div class="kpi k3">
          <div class="kval">4 Topologies</div>
          <div class="klbl">Enterprise Reference Stacks</div>
          <div class="ktxt">Regulated Ethical Walls, 3-Tier MicroVM Agents, Sovereign Multi-Region DR &amp; Fabric–Foundry Data.</div>
        </div>
        <div class="kpi k4">
          <div class="kval">64 Gates</div>
          <div class="klbl">8 MIT Kits + Action @v1</div>
          <div class="ktxt">Modeled 2.56&times; PTU spike avoided &middot; 71% seasonal TCO &middot; &lt;15s RTO target &middot; &le;5m ACL SLA.</div>
        </div>
      </div>

      ${playButtonHtml}
    </div>

    <div class="bottombar">
      <div><strong>Enterprise AI Frontier Studio</strong> &middot; 5 Blueprints &middot; 6 Simulators &middot; 8 MIT Kits &middot; 64 Gates</div>
      <code>https://jluocsa.github.io/enterprise-ai-frontier-studio/</code>
    </div>
  </div>
</body>
</html>`
}

async function renderHtmlToPng(browserBin, html, width, height, outPath) {
  const userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'frontier-card-'))
  const port = 19222 + Math.floor(Math.random() * 4000)
  const proc = spawn(
    browserBin,
    [
      '--headless=new',
      `--remote-debugging-port=${port}`,
      `--user-data-dir=${userDataDir}`,
      '--no-first-run',
      '--no-default-browser-check',
      '--hide-scrollbars',
      '--force-device-scale-factor=1',
      `--window-size=${width},${height}`,
      'about:blank',
    ],
    { stdio: 'ignore', windowsHide: true }
  )

  try {
    let wsUrl = null
    for (let i = 0; i < 80; i++) {
      try {
        const pages = await new Promise((resolve, reject) => {
          http
            .get(`http://127.0.0.1:${port}/json/list`, res => {
              let body = ''
              res.on('data', chunk => (body += chunk))
              res.on('end', () => {
                try {
                  resolve(JSON.parse(body))
                } catch (err) {
                  reject(err)
                }
              })
            })
            .on('error', reject)
        })
        const page = pages.find(p => p.type === 'page' && p.webSocketDebuggerUrl)
        if (page) {
          wsUrl = page.webSocketDebuggerUrl
          break
        }
      } catch {}
      await new Promise(r => setTimeout(r, 120))
    }
    if (!wsUrl) throw new Error('Timed out connecting to headless browser CDP')

    const ws = new WebSocket(wsUrl)
    await new Promise((resolve, reject) => {
      ws.addEventListener('open', resolve, { once: true })
      ws.addEventListener('error', reject, { once: true })
    })

    let nextId = 1
    const pending = new Map()
    ws.addEventListener('message', ev => {
      const msg = JSON.parse(ev.data.toString())
      if (msg.id && pending.has(msg.id)) {
        const { resolve, reject } = pending.get(msg.id)
        pending.delete(msg.id)
        if (msg.error) reject(new Error(msg.error.message))
        else resolve(msg.result)
      }
    })
    const send = (method, params = {}) =>
      new Promise((resolve, reject) => {
        const id = nextId++
        pending.set(id, { resolve, reject })
        ws.send(JSON.stringify({ id, method, params }))
      })

    await send('Page.enable')
    await send('Emulation.setDeviceMetricsOverride', {
      width,
      height,
      deviceScaleFactor: 1,
      mobile: false,
    })

    const htmlPath = path.join(userDataDir, 'card.html')
    fs.writeFileSync(htmlPath, html, 'utf8')
    const fileUrl = `file:///${htmlPath.replace(/\\/g, '/')}`
    await send('Page.navigate', { url: fileUrl })
    await new Promise(r => setTimeout(r, 450))

    const { data } = await send('Page.captureScreenshot', {
      format: 'png',
      clip: { x: 0, y: 0, width, height, scale: 1 },
    })

    fs.mkdirSync(path.dirname(outPath), { recursive: true })
    fs.writeFileSync(outPath, Buffer.from(data, 'base64'))
    ws.close()
    console.log(`✅ Rendered ${path.relative(ROOT, outPath)} (${width}x${height})`)
  } finally {
    try {
      proc.kill()
    } catch {}
    await new Promise(r => setTimeout(r, 250))
    try {
      fs.rmSync(userDataDir, { recursive: true, force: true })
    } catch {}
  }
}

async function main() {
  const browserBin = findBrowser()
  await renderHtmlToPng(browserBin, buildOgCardHtml(), 1200, 630, OG_OUT)
  await renderHtmlToPng(browserBin, buildPosterHtml(false), 1920, 1080, POSTER_OUT)
  await renderHtmlToPng(browserBin, buildPosterHtml(true), 1920, 1080, CARD_OUT)
}

main().catch(err => {
  console.error('❌ Failed to render marketing cards:', err)
  process.exit(1)
})
