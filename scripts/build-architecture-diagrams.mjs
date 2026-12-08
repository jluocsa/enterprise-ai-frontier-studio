#!/usr/bin/env node
/**
 * Deterministic High-DPI Architecture Diagram Builder for Enterprise AI Frontier Studio.
 *
 * Renders four 2400x1320 (1600x880 @ 1.5x Retina) enterprise topology diagrams under
 * docs/public/architectures/ using headless Chromium/Edge CDP and DOM-measured SVG
 * routing connectors so every curve, rail, arrowhead, and label aligns pixel-precisely
 * with zero collisions.
 */

import fs from 'node:fs'
import http from 'node:http'
import os from 'node:os'
import path from 'node:path'
import { spawn } from 'node:child_process'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, '..')
const OUT_DIR = path.join(ROOT, 'docs', 'public', 'architectures')

const WIDTH = 1600
const HEIGHT = 880
const SCALE = 1.5

function findBrowser() {
  if (process.env.BROWSER_PATH && fs.existsSync(process.env.BROWSER_PATH)) return process.env.BROWSER_PATH
  const candidates = [
    path.join(process.env.ProgramFiles || 'C:\\Program Files', 'Google', 'Chrome', 'Application', 'chrome.exe'),
    path.join(process.env['ProgramFiles(x86)'] || 'C:\\Program Files (x86)', 'Microsoft', 'Edge', 'Application', 'msedge.exe'),
    path.join(process.env.ProgramFiles || 'C:\\Program Files', 'Microsoft', 'Edge', 'Application', 'msedge.exe'),
  ]
  for (const c of candidates) {
    if (fs.existsSync(c)) return c
  }
  throw new Error('Chrome/Edge not found. Set BROWSER_PATH.')
}

const SHARED_CSS = `
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body {
    width: ${WIDTH}px; height: ${HEIGHT}px; overflow: hidden;
    font-family: "Segoe UI Variable Display", "Segoe UI", -apple-system, Inter, sans-serif;
    background: #061327; color: #f8fafc;
    -webkit-font-smoothing: antialiased;
  }
  code, .mono {
    font-family: "Cascadia Code", "JetBrains Mono", Consolas, monospace;
  }
  .canvas {
    position: relative;
    width: ${WIDTH}px; height: ${HEIGHT}px;
    padding: 20px 26px 18px;
    background:
      radial-gradient(760px 420px at 88% 10%, rgba(0, 183, 195, 0.16), transparent 68%),
      radial-gradient(740px 420px at 14% 8%, rgba(0, 120, 212, 0.24), transparent 68%),
      radial-gradient(560px 360px at 60% 94%, rgba(139, 92, 246, 0.14), transparent 68%),
      linear-gradient(180deg, #07162e 0%, #051022 60%, #040c1a 100%);
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }
  .ribbon {
    position: absolute; top: 0; left: 0; right: 0; height: 5px;
    background: linear-gradient(90deg, #0078d4 0%, #00b7c3 50%, #8b5cf6 100%);
    z-index: 15;
  }
  .grid-bg {
    position: absolute; inset: 0;
    background-image:
      linear-gradient(to right, rgba(56, 189, 248, 0.048) 1px, transparent 1px),
      linear-gradient(to bottom, rgba(56, 189, 248, 0.048) 1px, transparent 1px);
    background-size: 32px 32px;
    pointer-events: none;
  }
  #arrows {
    position: absolute; inset: 0; width: ${WIDTH}px; height: ${HEIGHT}px;
    pointer-events: none; z-index: 10;
  }

  /* Header */
  .header {
    position: relative; z-index: 4;
    display: flex; align-items: flex-end; justify-content: space-between; gap: 16px;
    padding-bottom: 11px;
    border-bottom: 1px solid rgba(148, 163, 184, 0.18);
  }
  .title-block .eyebrow {
    display: inline-flex; align-items: center; gap: 8px;
    font-size: 10.6px; font-weight: 800; letter-spacing: 0.10em; text-transform: uppercase;
    color: #7dd3fc; margin-bottom: 3px;
  }
  .eyebrow-dot {
    width: 8px; height: 8px; border-radius: 50%;
    background: #2dd4bf; box-shadow: 0 0 10px rgba(45, 212, 191, 0.9);
  }
  .eyebrow-dot.violet { background: #a78bfa; box-shadow: 0 0 10px rgba(167, 139, 250, 0.9); }
  .eyebrow-dot.amber { background: #fbbf24; box-shadow: 0 0 10px rgba(251, 191, 36, 0.9); }
  .eyebrow-dot.emerald { background: #34d399; box-shadow: 0 0 10px rgba(52, 211, 153, 0.9); }
  .title-block h1 {
    font-size: 24px; font-weight: 800; letter-spacing: -0.025em; color: #ffffff; line-height: 1.15;
  }
  .title-block .sub {
    margin-top: 3px; font-size: 12px; color: #94a3b8; font-weight: 500; white-space: nowrap;
  }
  .title-block .sub strong { color: #e2e8f0; font-weight: 700; }

  .legend {
    display: flex; align-items: center; gap: 7px; flex-wrap: nowrap; flex-shrink: 0;
  }
  .leg-item {
    display: inline-flex; align-items: center; gap: 6px;
    padding: 4px 8.5px; border-radius: 999px;
    background: rgba(15, 28, 49, 0.85);
    border: 1px solid rgba(148, 163, 184, 0.24);
    font-size: 10.2px; font-weight: 650; color: #cbd5e1; white-space: nowrap;
  }
  .leg-line { width: 16px; height: 0; border-top: 2.4px solid #38bdf8; }
  .leg-line.amber { border-top-color: #fbbf24; border-top-style: dashed; }
  .leg-line.violet { border-top-color: #a78bfa; }
  .leg-line.teal { border-top-color: #2dd4bf; }
  .leg-line.emerald { border-top-color: #34d399; }
  .leg-line.pink { border-top-color: #f472b6; border-top-style: dashed; }
  .leg-line.muted { border-top-color: #94a3b8; border-top-style: dotted; }

  /* Generic Boxes & Cards */
  .box {
    border-radius: 12px;
    background: rgba(10, 22, 42, 0.92);
    border: 1px solid rgba(56, 189, 248, 0.28);
    box-shadow: 0 10px 26px rgba(2, 6, 18, 0.45);
    padding: 13px 14px;
    position: relative;
  }
  .box.b-violet { border-color: rgba(167, 139, 250, 0.36); background: rgba(14, 20, 44, 0.90); }
  .box.b-teal { border-color: rgba(45, 212, 191, 0.36); }
  .box.b-amber { border-color: rgba(251, 191, 36, 0.38); background: rgba(24, 22, 34, 0.86); }
  .box.b-emerald { border-color: rgba(52, 211, 153, 0.38); }
  .box-kicker {
    font-size: 9.8px; font-weight: 800; letter-spacing: 0.09em; text-transform: uppercase;
    color: #38bdf8; margin-bottom: 4px;
    display: flex; align-items: center; justify-content: space-between; gap: 6px;
  }
  .b-violet .box-kicker { color: #c4b5fd; }
  .b-teal .box-kicker { color: #5eead4; }
  .b-amber .box-kicker { color: #fde68a; }
  .b-emerald .box-kicker { color: #6ee7b7; }
  .box-title { font-size: 14.2px; font-weight: 780; color: #ffffff; line-height: 1.24; }
  .box-desc { margin-top: 4px; font-size: 11px; color: #94a3b8; line-height: 1.4; }
  .box-desc strong { color: #e2e8f0; }
  .box-desc code { color: #93c5fd; font-size: 10.2px; }

  /* Hero Pipeline Card */
  .hero-card {
    border-radius: 14px;
    background: linear-gradient(180deg, rgba(8, 29, 62, 0.96) 0%, rgba(7, 20, 44, 0.96) 100%);
    border: 1.5px solid rgba(56, 189, 248, 0.55);
    box-shadow: 0 14px 40px rgba(0, 120, 212, 0.22), inset 0 1px 0 rgba(125, 211, 252, 0.22);
    padding: 14px 15px 13px;
    position: relative;
  }
  .hero-card.hc-violet {
    background: linear-gradient(180deg, rgba(31, 20, 66, 0.96) 0%, rgba(14, 17, 42, 0.96) 100%);
    border-color: rgba(167, 139, 250, 0.58);
    box-shadow: 0 14px 40px rgba(124, 58, 237, 0.22), inset 0 1px 0 rgba(196, 181, 253, 0.22);
  }
  .hero-head {
    display: flex; align-items: center; gap: 10px;
    padding-bottom: 9px;
    border-bottom: 1px solid rgba(56, 189, 248, 0.22);
    margin-bottom: 9px;
  }
  .hc-violet .hero-head { border-bottom-color: rgba(167, 139, 250, 0.25); }
  .hero-icon {
    width: 34px; height: 34px; border-radius: 9px;
    background: linear-gradient(135deg, #0078d4 0%, #00b7c3 100%);
    display: flex; align-items: center; justify-content: center;
    box-shadow: 0 4px 14px rgba(0, 120, 212, 0.45);
    flex-shrink: 0;
  }
  .hc-violet .hero-icon {
    background: linear-gradient(135deg, #7c3aed 0%, #0284c7 100%);
    box-shadow: 0 4px 14px rgba(124, 58, 237, 0.45);
  }
  .hero-title { font-size: 15px; font-weight: 800; color: #ffffff; line-height: 1.15; }
  .hero-sub { font-size: 10.6px; color: #7dd3fc; font-weight: 650; margin-top: 2px; }
  .hc-violet .hero-sub { color: #c4b5fd; }

  .stage-list { display: flex; flex-direction: column; gap: 6.5px; }
  .stage {
    padding: 7.5px 10px; border-radius: 8px;
    background: rgba(6, 16, 34, 0.82);
    border: 1px solid rgba(148, 163, 184, 0.18);
    border-left: 3px solid #38bdf8;
  }
  .stage.s-guard { border-left-color: #f472b6; }
  .stage.s-amber { border-left-color: #fbbf24; }
  .stage.s-teal { border-left-color: #2dd4bf; }
  .stage.s-violet { border-left-color: #a78bfa; }
  .stage.s-emerald { border-left-color: #34d399; }
  .stage-head {
    display: flex; align-items: center; justify-content: space-between; gap: 6px;
    font-size: 10.8px; font-weight: 800; color: #f1f5f9;
  }
  .stage-tag {
    font-size: 9.2px; font-weight: 800; letter-spacing: 0.05em; text-transform: uppercase;
    padding: 2px 6px; border-radius: 4px; white-space: nowrap;
    background: rgba(56, 189, 248, 0.14); color: #7dd3fc;
  }
  .stage-tag.mono { text-transform: none; letter-spacing: 0; font-size: 9.3px; }
  .s-guard .stage-tag { background: rgba(244, 114, 182, 0.16); color: #f9a8d4; }
  .s-amber .stage-tag { background: rgba(251, 191, 36, 0.16); color: #fde68a; }
  .s-teal .stage-tag { background: rgba(45, 212, 191, 0.16); color: #5eead4; }
  .s-violet .stage-tag { background: rgba(167, 139, 250, 0.18); color: #ddd6fe; }
  .s-emerald .stage-tag { background: rgba(52, 211, 153, 0.16); color: #6ee7b7; }
  .stage-body { margin-top: 2.5px; font-size: 10.4px; color: #cbd5e1; line-height: 1.36; }
  .stage-body code { color: #93c5fd; font-size: 9.9px; font-weight: 600; }

  .hero-foot {
    margin-top: 9px; padding-top: 7.5px;
    border-top: 1px dashed rgba(56, 189, 248, 0.24);
    display: flex; justify-content: space-between; align-items: center;
    font-size: 10px; color: #94a3b8; font-weight: 650;
  }
  .hero-foot strong { color: #5eead4; }

  /* Containers / Regions */
  .zone {
    border-radius: 13px;
    background: rgba(9, 20, 39, 0.80);
    border: 1px solid rgba(56, 189, 248, 0.26);
    padding: 11px 13px 12px;
    position: relative;
  }
  .zone.z-teal { border-color: rgba(45, 212, 191, 0.36); }
  .zone.z-amber { border-color: rgba(251, 191, 36, 0.36); }
  .zone.z-violet { border-color: rgba(167, 139, 250, 0.38); }
  .zone.z-emerald { border-color: rgba(52, 211, 153, 0.38); }
  .zone-head {
    display: flex; align-items: center; justify-content: space-between; gap: 8px;
    margin-bottom: 8px;
  }
  .zone-label {
    display: inline-flex; align-items: center; gap: 7px;
    font-size: 11px; font-weight: 850; letter-spacing: 0.08em; text-transform: uppercase;
    color: #7dd3fc;
  }
  .z-teal .zone-label { color: #5eead4; }
  .z-amber .zone-label { color: #fde68a; }
  .z-violet .zone-label { color: #ddd6fe; }
  .z-emerald .zone-label { color: #6ee7b7; }
  .zone-pill {
    font-size: 9.8px; font-weight: 700; color: #94a3b8;
    padding: 2px 8px; border-radius: 999px; white-space: nowrap;
    background: rgba(15, 23, 42, 0.88);
    border: 1px solid rgba(148, 163, 184, 0.24);
  }

  /* Sub-cards inside zones */
  .subcard {
    border-radius: 10px;
    background: rgba(13, 27, 50, 0.94);
    border: 1px solid rgba(148, 163, 184, 0.24);
    border-top: 3px solid #38bdf8;
    padding: 9px 11px;
    position: relative;
  }
  .subcard.sc-teal { border-top-color: #2dd4bf; }
  .subcard.sc-amber { border-top-color: #fbbf24; }
  .subcard.sc-violet { border-top-color: #a78bfa; }
  .subcard.sc-emerald { border-top-color: #34d399; }
  .subcard.sc-pink { border-top-color: #f472b6; }
  .sc-top {
    display: flex; align-items: center; justify-content: space-between; gap: 6px;
    margin-bottom: 5px;
  }
  .sc-name { font-size: 12.6px; font-weight: 800; color: #ffffff; }
  .sc-badge {
    font-size: 9.2px; font-weight: 800; letter-spacing: 0.05em; text-transform: uppercase;
    padding: 2px 6px; border-radius: 4px; white-space: nowrap;
    background: rgba(56, 189, 248, 0.15); color: #7dd3fc;
  }
  .sc-badge.teal { background: rgba(45, 212, 191, 0.16); color: #5eead4; }
  .sc-badge.amber { background: rgba(251, 191, 36, 0.16); color: #fde68a; }
  .sc-badge.violet { background: rgba(167, 139, 250, 0.18); color: #ddd6fe; }
  .sc-badge.emerald { background: rgba(52, 211, 153, 0.16); color: #6ee7b7; }
  .sc-badge.pink { background: rgba(244, 114, 182, 0.16); color: #f9a8d4; }

  .kv-list { display: flex; flex-direction: column; gap: 4.5px; }
  .kv-row {
    display: flex; align-items: center; justify-content: space-between; gap: 8px;
    padding: 4.5px 8px; border-radius: 6px;
    background: rgba(6, 16, 33, 0.78);
    border: 1px solid rgba(148, 163, 184, 0.14);
    font-size: 10.5px;
  }
  .kv-row.warn {
    border-color: rgba(251, 191, 36, 0.34);
    background: rgba(217, 119, 6, 0.11);
  }
  .kv-row.good {
    border-color: rgba(45, 212, 191, 0.30);
    background: rgba(13, 148, 136, 0.10);
  }
  .kv-key { font-weight: 750; color: #f8fafc; font-size: 10.5px; }
  .kv-val { font-size: 9.8px; color: #94a3b8; font-weight: 620; white-space: nowrap; }
  .kv-val.amber { color: #fde68a; }
  .kv-val.teal { color: #5eead4; }
  .kv-val.blue { color: #93c5fd; }
  .kv-val.violet { color: #ddd6fe; }
  .kv-val.emerald { color: #6ee7b7; }
  .kv-val.pink { color: #f9a8d4; }

  .chip-row { display: flex; flex-wrap: wrap; gap: 5px; margin-top: 7px; }
  .pill {
    padding: 3px 7px; border-radius: 5px;
    background: rgba(15, 23, 42, 0.88);
    border: 1px solid rgba(148, 163, 184, 0.24);
    font-size: 9.7px; font-weight: 700; color: #cbd5e1; white-space: nowrap;
  }
  .pill.blue { border-color: rgba(56, 189, 248, 0.40); color: #bae6fd; background: rgba(2, 132, 199, 0.15); }
  .pill.teal { border-color: rgba(45, 212, 191, 0.40); color: #99f6e4; background: rgba(13, 148, 136, 0.16); }
  .pill.amber { border-color: rgba(251, 191, 36, 0.42); color: #fde68a; background: rgba(217, 119, 6, 0.16); }
  .pill.violet { border-color: rgba(167, 139, 250, 0.40); color: #ddd6fe; background: rgba(124, 58, 237, 0.15); }
  .pill.emerald { border-color: rgba(52, 211, 153, 0.40); color: #a7f3d0; background: rgba(5, 150, 105, 0.15); }
  .pill.pink { border-color: rgba(244, 114, 182, 0.40); color: #fbcfe8; background: rgba(219, 39, 119, 0.14); }

  /* Footer Control Plane Bar */
  .footer {
    position: relative; z-index: 4;
    display: flex; align-items: center; justify-content: space-between; gap: 14px;
    padding: 9px 15px;
    border-radius: 10px;
    background: rgba(8, 20, 40, 0.94);
    border: 1px solid rgba(56, 189, 248, 0.24);
  }
  .foot-left {
    display: flex; align-items: center; gap: 8px; flex-wrap: nowrap;
    font-size: 11px; color: #cbd5e1; font-weight: 650;
  }
  .foot-kicker {
    font-size: 9.8px; font-weight: 850; letter-spacing: 0.08em; text-transform: uppercase;
    color: #38bdf8; padding-right: 3px; white-space: nowrap;
  }
  .pipe-chip {
    padding: 3px 8px; border-radius: 5px;
    background: rgba(15, 28, 49, 0.95);
    border: 1px solid rgba(56, 189, 248, 0.28);
    color: #e2e8f0; font-size: 10.6px; font-weight: 700; white-space: nowrap;
  }
  .pipe-chip.teal { border-color: rgba(45, 212, 191, 0.38); color: #99f6e4; }
  .pipe-chip.amber { border-color: rgba(251, 191, 36, 0.40); color: #fde68a; }
  .pipe-chip.violet { border-color: rgba(167, 139, 250, 0.40); color: #ddd6fe; }
  .pipe-chip.emerald { border-color: rgba(52, 211, 153, 0.40); color: #a7f3d0; }
  .pipe-sep { color: #38bdf8; font-weight: 800; }
  .foot-right {
    font-size: 10.8px; color: #94a3b8; font-weight: 650; white-space: nowrap;
  }
  .foot-right strong { color: #5eead4; }
`

const CONNECTOR_HELPERS = `
  const svg = document.getElementById('arrows')
  const canvasRect = document.getElementById('canvas').getBoundingClientRect()
  const ns = 'http://www.w3.org/2000/svg'

  function rect(id) {
    const r = document.getElementById(id).getBoundingClientRect()
    return {
      left: r.left - canvasRect.left,
      right: r.right - canvasRect.left,
      top: r.top - canvasRect.top,
      bottom: r.bottom - canvasRect.top,
      cx: (r.left + r.right) / 2 - canvasRect.left,
      cy: (r.top + r.bottom) / 2 - canvasRect.top,
      w: r.width,
      h: r.height,
    }
  }

  function el(tag, attrs, parent = svg) {
    const n = document.createElementNS(ns, tag)
    for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, String(v))
    parent.appendChild(n)
    return n
  }

  const defs = el('defs', {})
  const colors = {
    blue: '#38bdf8',
    amber: '#fbbf24',
    violet: '#a78bfa',
    teal: '#2dd4bf',
    emerald: '#34d399',
    pink: '#f472b6',
    muted: '#64748b',
  }
  for (const [name, fill] of Object.entries(colors)) {
    const m = el('marker', {
      id: 'arr-' + name,
      viewBox: '0 0 10 10',
      refX: '8.5',
      refY: '5',
      markerWidth: '6.5',
      markerHeight: '6.5',
      orient: 'auto-start-reverse',
    }, defs)
    el('path', { d: 'M 0 1 L 10 5 L 0 9 z', fill }, m)
  }

  function addLabel(x, y, text, color, bg = '#071429', fontSize = 9.8) {
    const g = el('g', {})
    const padX = fontSize < 9.5 ? 6 : 8
    const approxW = text.length * (fontSize * 0.605) + padX * 2
    const h = fontSize < 9.5 ? 18 : 21
    el('rect', {
      x: x - approxW / 2,
      y: y - h / 2,
      width: approxW,
      height: h,
      rx: 6,
      fill: bg,
      stroke: color,
      'stroke-opacity': '0.72',
      'stroke-width': '1.2',
    }, g)
    const t = el('text', {
      x,
      y: y + (fontSize < 9.5 ? 3.2 : 3.5),
      'text-anchor': 'middle',
      fill: '#f1f5f9',
      'font-family': '"Cascadia Code", Consolas, monospace',
      'font-size': String(fontSize),
      'font-weight': '700',
    }, g)
    t.textContent = text
  }

  function drawCurve(x1, y1, x2, y2, colorKey, opts = {}) {
    const dx = Math.abs(x2 - x1)
    const c1x = opts.c1x ?? (x1 + dx * 0.48)
    const c2x = opts.c2x ?? (x2 - dx * 0.48)
    const d = 'M ' + x1 + ' ' + y1 + ' C ' + c1x + ' ' + y1 + ', ' + c2x + ' ' + y2 + ', ' + x2 + ' ' + y2
    el('path', {
      d,
      fill: 'none',
      stroke: colors[colorKey],
      'stroke-width': opts.width || '2.2',
      'stroke-dasharray': opts.dash || '',
      'stroke-opacity': opts.opacity || '0.95',
      'marker-end': 'url(#arr-' + colorKey + ')',
      'marker-start': opts.both ? 'url(#arr-' + colorKey + ')' : '',
    })
    if (!opts.noDot && !opts.both) {
      el('circle', { cx: x1, cy: y1, r: '3.2', fill: colors[colorKey] })
    }
    if (opts.label) {
      const lx = opts.lx ?? (x1 + x2) / 2
      const ly = opts.ly ?? (y1 + y2) / 2
      addLabel(lx, ly, opts.label, colors[colorKey], '#071429', opts.fontSize || 9.8)
    }
  }

  function drawLine(x1, y1, x2, y2, colorKey, opts = {}) {
    el('path', {
      d: 'M ' + x1 + ' ' + y1 + ' L ' + x2 + ' ' + y2,
      fill: 'none',
      stroke: colors[colorKey],
      'stroke-width': opts.width || '2.2',
      'stroke-dasharray': opts.dash || '',
      'stroke-opacity': opts.opacity || '0.95',
      'marker-end': 'url(#arr-' + colorKey + ')',
      'marker-start': opts.both ? 'url(#arr-' + colorKey + ')' : '',
    })
    if (!opts.noDot && !opts.both) {
      el('circle', { cx: x1, cy: y1, r: '3.1', fill: colors[colorKey] })
    }
    if (opts.label) {
      const lx = opts.lx ?? (x1 + x2) / 2
      const ly = opts.ly ?? (y1 + y2) / 2
      addLabel(lx, ly, opts.label, colors[colorKey], '#071429', opts.fontSize || 9.6)
    }
  }
`

function wrapHtml(extraCss, bodyHtml, connectorScript) {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<style>
${SHARED_CSS}
${extraCss}
</style>
</head>
<body>
  <div class="canvas" id="canvas">
    <div class="ribbon"></div>
    <div class="grid-bg"></div>
    <svg id="arrows" viewBox="0 0 ${WIDTH} ${HEIGHT}" xmlns="http://www.w3.org/2000/svg"></svg>
    ${bodyHtml}
  </div>
<script>
window.drawConnectors = function () {
${CONNECTOR_HELPERS}
${connectorScript}
}
</script>
</body>
</html>`
}

/* ==========================================================================
   ARCH 01 · Regulated Multi-Engagement Ethical-Wall & Filing-Cliff Capacity
   ========================================================================== */
function buildArch01Html() {
  const extraCss = `
    .main {
      position: relative; z-index: 4; flex: 1;
      display: grid;
      grid-template-columns: 344px 48px 362px 156px 1fr;
      align-items: stretch;
      margin: 14px 0 11px;
    }
    .col-left { display: flex; flex-direction: column; justify-content: center; gap: 38px; }
    .col-mid { display: flex; flex-direction: column; justify-content: center; }
    .col-right { display: flex; flex-direction: column; justify-content: space-between; gap: 11px; }
    .prefix-stack { margin-top: 8px; display: flex; flex-direction: column; gap: 6px; }
    .p-layer {
      padding: 7px 9px; border-radius: 7px;
      border: 1px solid rgba(56, 189, 248, 0.28);
      background: rgba(6, 16, 33, 0.85);
    }
    .p-layer.l-t0 { border-left: 3px solid #2dd4bf; background: rgba(13, 148, 136, 0.12); }
    .p-layer.l-l2 { border-left: 3px solid #38bdf8; }
    .p-layer.l-vol { border-left: 3px solid #fbbf24; background: rgba(217, 119, 6, 0.10); }
    .p-head { display: flex; justify-content: space-between; align-items: center; gap: 6px; font-size: 10.2px; font-weight: 800; color: #f8fafc; white-space: nowrap; }
    .p-sub { margin-top: 2.5px; font-size: 9.8px; color: #cbd5e1; line-height: 1.34; }
    .hdr-strip {
      margin-top: 8px; padding: 7px 9px; border-radius: 7px;
      background: rgba(124, 58, 237, 0.14);
      border: 1px solid rgba(167, 139, 250, 0.34);
      font-size: 10.1px; color: #ddd6fe; line-height: 1.42;
    }
    .hdr-strip code { color: #f5f3ff; font-weight: 700; }
    .obs-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 9px; }
  `

  const bodyHtml = `
    <div class="header">
      <div class="title-block">
        <div class="eyebrow"><span class="eyebrow-dot"></span><span>REFERENCE ARCHITECTURE 01 &middot; REGULATED FINANCIAL, ASSURANCE, TAX &amp; LEGAL</span></div>
        <h1>Multi-Engagement Ethical-Wall &amp; Filing-Cliff Capacity Platform</h1>
        <div class="sub">
          <strong>Pos 1&ndash;6 Prefix Discipline</strong> &middot; <strong>&gt;15 RPM Key Sharding</strong> &middot; <strong>Posture A/B Ethical Walls</strong> &middot; <strong>2.56&times; PTU Spike Avoided</strong> &middot; <strong>71% Seasonal TCO Saved</strong>
        </div>
      </div>
      <div class="legend">
        <div class="leg-item"><span class="leg-line teal"></span>P1 PTU-M Baseline</div>
        <div class="leg-item"><span class="leg-line amber"></span>429 Filing-Cliff Spillover</div>
        <div class="leg-item"><span class="leg-line violet"></span>Out-of-Band FinOps OTel</div>
        <div class="leg-item"><span class="leg-line pink"></span>Ethical-Wall Guard</div>
      </div>
    </div>

    <div class="main">
      <!-- Column 1: Callers & Pos 1-6 Prefix Assembly -->
      <div class="col-left">
        <div class="box" id="a1-callers">
          <div class="box-kicker"><span>MULTI-ENGAGEMENT RUNTIME</span><span style="color:#5eead4">5,000+ ENGAGEMENTS</span></div>
          <div class="box-title">Stateless Advisory, Audit &amp; Compliance Agents</div>
          <div class="box-desc">Concurrent engagements rehydrate system rubrics &amp; tools per HTTP turn. Billing identifiers stay strictly <strong>out of the prompt body</strong>.</div>
          <div class="hdr-strip mono">
            Header: <code>x-cost-center</code> &middot; <code>x-practice-id</code><br/>
            Cache Key: <code>practice:node:v4:shard-k</code> (N=&lceil;RPM&divide;12&rceil;)
          </div>
          <div class="chip-row">
            <span class="pill blue">Entra ID JWT</span>
            <span class="pill pink">Strict Ethical Wall</span>
            <span class="pill teal">&ge;80% Repeat Hit</span>
          </div>
        </div>

        <div class="box b-teal" id="a1-prefix">
          <div class="box-kicker"><span>CONTEXT MIDDLEWARE</span><span style="color:#7dd3fc">POS 1&ndash;6 ORDER</span></div>
          <div class="box-title">Scope &times; Volatility Prefix Taxonomy</div>
          <div class="prefix-stack">
            <div class="p-layer l-t0">
              <div class="p-head"><span>Pos 1&ndash;3 &middot; Practice T0 (Zero Client)</span><span class="kv-val teal">BP #1 &middot; Cached</span></div>
              <div class="p-sub"><code>response_format</code> + static rubric + sorted <code>tools[]</code> (<code>sort_keys=True</code>)</div>
            </div>
            <div class="p-layer l-l2">
              <div class="p-head"><span>Pos 4&ndash;5 &middot; L2 Matter + L1 History</span><span class="kv-val blue">Posture A: 0 KV / B: BP #2</span></div>
              <div class="p-sub">Posture A keeps client context uncached; Posture B requires exact-prefix isolation</div>
            </div>
            <div class="p-layer l-vol">
              <div class="p-head"><span>Pos 6 &middot; Volatile Tail (Last Only)</span><span class="kv-val amber">Uncached Tail</span></div>
              <div class="p-sub">Live RAG / MCP chunks, user turn, request UUID &amp; UTC timestamps</div>
            </div>
          </div>
        </div>
      </div>

      <div></div>

      <!-- Column 2: APIM AI Gateway -->
      <div class="col-mid">
        <div class="hero-card" id="a1-apim">
          <div class="hero-head">
            <div class="hero-icon">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#ffffff" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">
                <path d="M4 6h7l3 6-3 6H4" /><path d="M14 12h6" /><path d="M17 9l3 3-3 3" />
              </svg>
            </div>
            <div>
              <div class="hero-title">Azure API Management AI Gateway</div>
              <div class="hero-sub"><code>apim-foundry-spillover-policy.xml</code> &middot; Keyless MI</div>
            </div>
          </div>

          <div class="stage-list">
            <div class="stage s-guard">
              <div class="stage-head"><span>1. Entra JWT &amp; Ethical-Wall RBAC</span><span class="stage-tag">Zero Bleed</span></div>
              <div class="stage-body">Validates caller claims &amp; practice scope; strips inbound client keys at the edge.</div>
            </div>
            <div class="stage s-violet">
              <div class="stage-head"><span>2. Out-of-Band FinOps Telemetry</span><span class="stage-tag">Strip Header</span></div>
              <div class="stage-body">Extracts <code>x-cost-center</code> to OTel <code>finops.cost_center</code> &amp; strips before LLM so shared cache keys never fragment.</div>
            </div>
            <div class="stage s-amber">
              <div class="stage-head"><span>3. SKU-Aware Breakpoint Guard</span><span class="stage-tag">GPT-5.6</span></div>
              <div class="stage-body">Strips <code>prompt_cache_breakpoint</code> / <code>options</code> on 5.6 PTU-M; restores verbatim on Standard PAYG spillover.</div>
            </div>
            <div class="stage">
              <div class="stage-head"><span>4. Priority Pool &amp; 429 Circuit Breaker</span><span class="stage-tag">Retry-After</span></div>
              <div class="stage-body">Routes steady load to P1 PTU-M; absorbs <code>3&times;&ndash;6&times;</code> filing-cliff bursts onto P2 Standard PAYG up to cap.</div>
            </div>
            <div class="stage s-teal">
              <div class="stage-head"><span>5. Managed Identity &amp; Unbuffered SSE</span><span class="stage-tag">G1&ndash;G12</span></div>
              <div class="stage-body">Upstream Entra MI bearer auth (<code>disableLocalAuth: true</code>); <code>buffer-response="false"</code> (&lt;35ms TTFT delta).</div>
            </div>
          </div>

          <div class="hero-foot">
            <span>Auth: <strong>Managed Identity RBAC</strong></span>
            <span>Spillover: <strong>429 / 5xx Bounded</strong></span>
          </div>
        </div>
      </div>

      <div></div>

      <!-- Column 3: Foundry Serving Plane + FinOps & Compliance -->
      <div class="col-right">
        <div class="zone z-teal" id="a1-ptu">
          <div class="zone-head">
            <div class="zone-label">&#9670; Priority 1 &middot; Year-Round PTU-M Baseline (Data Zone / Regional)</div>
            <div class="zone-pill">10-Month Steady Envelope</div>
          </div>
          <div class="subcard sc-teal">
            <div class="sc-top">
              <span class="sc-name">Microsoft Foundry PTU-M (GPT-5.6 / 6 / 6.1 / 6.2)</span>
              <span class="sc-badge teal">170 vs. 435 PTUs</span>
            </div>
            <div class="kv-list">
              <div class="kv-row good">
                <span class="kv-key">Two-Regime PTU Accounting [M]</span>
                <span class="kv-val teal">5.6: 0% cached &middot; 6+: 0.10x/0.05x read, 1.25x write</span>
              </div>
              <div class="kv-row">
                <span class="kv-key">Ethical-Wall Cache Boundary</span>
                <span class="kv-val blue">Posture A: T0 only (0 client KV) &middot; Zero cross-sub sharing [M]</span>
              </div>
              <div class="kv-row">
                <span class="kv-key">Steady Reservation Right-Sizing</span>
                <span class="kv-val">Sized &lt;70% peak util (e.g. 110&ndash;170 PTUs) &middot; Lowest P95 TTFT</span>
              </div>
            </div>
          </div>
        </div>

        <div class="zone z-amber" id="a1-payg">
          <div class="zone-head">
            <div class="zone-label">&#9670; Priority 2 &middot; Filing-Cliff &amp; Deal-Sprint Spillover (Same Data Zone)</div>
            <div class="zone-pill">71% Seasonal TCO Saved</div>
          </div>
          <div class="subcard sc-amber">
            <div class="sc-top">
              <span class="sc-name">Microsoft Foundry Standard PAYG Overflow</span>
              <span class="sc-badge amber">4&times; Peak Absorption</span>
            </div>
            <div class="kv-list">
              <div class="kv-row warn">
                <span class="kv-key">Identical Pinned Model Snapshot</span>
                <span class="kv-val amber">Exact date pin guarantees C-WP1&ndash;C-WP4 workpaper parity</span>
              </div>
              <div class="kv-row">
                <span class="kv-key">Full Explicit Breakpoint Support</span>
                <span class="kv-val">Preserves sharded prompt_cache_key &amp; 30m/12h TTL options</span>
              </div>
            </div>
          </div>
        </div>

        <div class="zone z-violet" id="a1-obs">
          <div class="zone-head">
            <div class="zone-label">&#9670; FinOps Chargeback, Purview DSPM &amp; Workpaper Lineage</div>
            <div class="zone-pill">No Prompt PII in Logs</div>
          </div>
          <div class="obs-grid">
            <div class="subcard sc-violet">
              <div class="sc-top"><span class="sc-name" style="font-size:11.6px">App Insights &amp; KQL Gate</span><span class="sc-badge violet">FinOps</span></div>
              <div class="box-desc" style="margin-top:2px;font-size:10.1px">Tracks <code>DeployPeakNormTPM</code>, <code>cached_tokens</code>, spillover %, and per-<code>cost_center</code> token spend.</div>
            </div>
            <div class="subcard sc-pink">
              <div class="sc-top"><span class="sc-name" style="font-size:11.6px">Purview DSPM &amp; Lineage</span><span class="sc-badge pink">&le;5m ACL</span></div>
              <div class="box-desc" style="margin-top:2px;font-size:10.1px">100% sensitivity-label inheritance, Entra ACL tombstoning &amp; metadata-only <code>schema_sha256</code> workpaper audit.</div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="footer">
      <div class="foot-left">
        <span class="foot-kicker">EXECUTABLE CI &amp; RELEASE GATES</span>
        <span class="pipe-chip mono">pcr_lint.py (PCR001&ndash;006)</span>
        <span class="pipe-sep">&rarr;</span>
        <span class="pipe-chip teal mono">apim-foundry-spillover-policy.xml</span>
        <span class="pipe-sep">&rarr;</span>
        <span class="pipe-chip violet mono">ptu-cache-release-gate.kql</span>
        <span class="pipe-sep">&rarr;</span>
        <span class="pipe-chip amber">C1&ndash;C15 + C-WP1&ndash;C-WP4 + G1&ndash;G12</span>
      </div>
      <div class="foot-right"><strong>Zero Cross-Engagement Bleed</strong> &middot; Enterprise AI Frontier Studio</div>
    </div>
  `

  const connectorScript = `
    const callers = rect('a1-callers')
    const prefix = rect('a1-prefix')
    const apim = rect('a1-apim')
    const ptu = rect('a1-ptu')
    const payg = rect('a1-payg')
    const obs = rect('a1-obs')

    // Callers -> Prefix (vertical)
    drawLine(callers.cx, callers.bottom + 2, prefix.cx, prefix.top - 5, 'teal', {
      width: '2.2',
      label: 'assemble Pos 1-6',
      lx: callers.cx,
      ly: (callers.bottom + prefix.top) / 2,
      fontSize: 9.1,
    })

    // Prefix -> APIM
    drawCurve(prefix.right + 2, prefix.cy, apim.left - 5, apim.top + apim.h * 0.68, 'blue', { width: '2.5' })
    // Callers -> APIM (headers)
    drawCurve(callers.right + 2, callers.cy, apim.left - 5, apim.top + apim.h * 0.28, 'violet', {
      width: '2.0',
      dash: '5,3',
    })

    const gutterMid = (apim.right + ptu.left) / 2
    const apimX = apim.right + 2

    // APIM -> P1 PTU-M
    const p1StartY = apim.top + apim.h * 0.24
    drawCurve(apimX, p1StartY, ptu.left - 5, ptu.cy, 'teal', {
      width: '2.6',
      label: 'P1 Steady (>=80% hit)',
      lx: gutterMid,
      ly: (p1StartY + ptu.cy) / 2,
      fontSize: 9.2,
    })

    // APIM -> P2 Standard PAYG
    const p2StartY = apim.top + apim.h * 0.54
    drawCurve(apimX, p2StartY, payg.left - 5, payg.cy, 'amber', {
      width: '2.3',
      dash: '7,4',
      label: '429 Cliff (4x PAYG)',
      lx: gutterMid,
      ly: (p2StartY + payg.cy) / 2,
      fontSize: 9.2,
    })

    // APIM -> Observability / FinOps
    const p3StartY = apim.top + apim.h * 0.82
    drawCurve(apimX, p3StartY, obs.left - 5, obs.cy, 'violet', {
      width: '2.1',
      label: 'OTel FinOps (No PII)',
      lx: gutterMid,
      ly: (p3StartY + obs.cy) / 2,
      fontSize: 9.1,
    })
  `

  return wrapHtml(extraCss, bodyHtml, connectorScript)
}

/* ==========================================================================
   ARCH 02 · 3-Tier MicroVM-Sandboxed Agentic RAG & Deterministic Eval Stack
   ========================================================================== */
function buildArch02Html() {
  const extraCss = `
    .main {
      position: relative; z-index: 4; flex: 1;
      display: grid;
      grid-template-columns: 310px 88px 344px 138px 1fr;
      align-items: stretch;
      margin: 14px 0 11px;
    }
    .col-left { display: flex; flex-direction: column; justify-content: center; gap: 44px; }
    .col-mid { display: flex; flex-direction: column; justify-content: center; }
    .col-right { display: flex; flex-direction: column; justify-content: space-between; gap: 11px; }
    .vm-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
    .t3-grid { display: grid; grid-template-columns: 1.06fr 1fr; gap: 10px; }
    .iso-wall {
      margin-top: 7px; padding: 5px 8px; border-radius: 6px;
      background: rgba(124, 58, 237, 0.14);
      border: 1px dashed rgba(167, 139, 250, 0.45);
      font-size: 9.8px; color: #ddd6fe; text-align: center; font-weight: 700;
    }
    .sse-chips { display: flex; flex-wrap: wrap; gap: 4.5px; margin-top: 8px; }
    .sse-chip {
      padding: 3px 6.5px; border-radius: 5px;
      background: rgba(2, 132, 199, 0.15);
      border: 1px solid rgba(56, 189, 248, 0.34);
      font-size: 9.2px; font-weight: 700; color: #bae6fd;
    }
    .eval-grid { display: grid; grid-template-columns: 1.15fr 1fr; gap: 10px; }
  `

  const bodyHtml = `
    <div class="header">
      <div class="title-block">
        <div class="eyebrow"><span class="eyebrow-dot violet"></span><span>REFERENCE ARCHITECTURE 02 &middot; ENTERPRISE AGENTIC PLATFORMS &amp; COPILOTS</span></div>
        <h1>3-Tier MicroVM-Sandboxed Agentic RAG &amp; Deterministic Eval Stack</h1>
        <div class="sub">
          <strong>SDK-Free Orchestrator</strong> &middot; <strong>Per-Session ACA Dynamic Sessions MicroVM</strong> &middot; <strong>Unbuffered AG-UI SSE</strong> &middot; <strong>Foundry IQ MCP</strong> &middot; <strong>&ge;95% Citation Precision</strong>
        </div>
      </div>
      <div class="legend">
        <div class="leg-item"><span class="leg-line"></span>Unbuffered AG-UI SSE</div>
        <div class="leg-item"><span class="leg-line violet"></span>MicroVM Isolated Turn</div>
        <div class="leg-item"><span class="leg-line teal"></span>Grounded MCP / Foundry</div>
        <div class="leg-item"><span class="leg-line amber"></span>Document (.md) &amp; Eval</div>
      </div>
    </div>

    <div class="main">
      <!-- Column 1: Client UI & Document Conversion -->
      <div class="col-left">
        <div class="box" id="a2-client">
          <div class="box-kicker"><span>CLIENT SURFACE</span><span style="color:#7dd3fc">TYPED STREAMING</span></div>
          <div class="box-title">Enterprise Copilot &amp; App-Operating UI</div>
          <div class="box-desc">Deterministic <code>useReducer</code> UI rendering live token &amp; tool state transitions over typed <strong>AG-UI SSE</strong> frames with zero buffering stalls.</div>
          <div class="sse-chips mono">
            <span class="sse-chip">RUN_STARTED</span>
            <span class="sse-chip">TEXT_MESSAGE_*</span>
            <span class="sse-chip">TOOL_CALL_*</span>
            <span class="sse-chip">RUN_FINISHED</span>
          </div>
          <div class="chip-row">
            <span class="pill blue">POST /sessions/{id}/upload (&le;50 MB)</span>
            <span class="pill teal">Verifiable Citations</span>
          </div>
        </div>

        <div class="box b-amber" id="a2-docs">
          <div class="box-kicker"><span>LAYOUT-FAITHFUL INGESTION</span><span style="color:#fde68a">FAIL-CLOSED 503</span></div>
          <div class="box-title">ADLS Gen2 + Azure Content Understanding</div>
          <div class="box-desc">Persists raw binaries (<code>PDF / DOCX / XLSX / PPTX</code>) and converts tables faithfully into clean <code>.md</code> siblings inside the session <code>WORKSPACE</code>.</div>
          <div class="kv-list" style="margin-top:8px">
            <div class="kv-row warn">
              <span class="kv-key">Zero Lossy Fallback</span>
              <span class="kv-val amber">Explicit 503 on conversion error</span>
            </div>
            <div class="kv-row">
              <span class="kv-key">Path Guard</span>
              <span class="kv-val blue">PurePosixPath + realpath(WORKSPACE)</span>
            </div>
          </div>
        </div>
      </div>

      <div></div>

      <!-- Column 2: Tier 1 Stateless Orchestrator -->
      <div class="col-mid">
        <div class="hero-card hc-violet" id="a2-orch">
          <div class="hero-head">
            <div class="hero-icon">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#ffffff" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">
                <rect x="3" y="4" width="18" height="6" rx="2" /><rect x="3" y="14" width="18" height="6" rx="2" /><line x1="7" y1="7" x2="7.01" y2="7" /><line x1="7" y1="17" x2="7.01" y2="17" />
              </svg>
            </div>
            <div>
              <div class="hero-title">Tier 1 &middot; Stateless Orchestrator</div>
              <div class="hero-sub">100% SDK-Free Control Plane &middot; Zero Local Tool Exec</div>
            </div>
          </div>

          <div class="stage-list">
            <div class="stage s-guard">
              <div class="stage-head"><span>1. Session &amp; Upload Sanitizer</span><span class="stage-tag mono">^[0-9a-f]{16}$</span></div>
              <div class="stage-body">Validates strict 16-hex session IDs, extension allowlists &amp; <code>50 MB</code> streaming upload caps.</div>
            </div>
            <div class="stage s-teal">
              <div class="stage-head"><span>2. Short-Lived Entra Token Broker</span><span class="stage-tag">Managed ID</span></div>
              <div class="stage-body">Mints scoped <code>DefaultAzureCredential</code> Cognitive Services bearer tokens per turn; zero static keys.</div>
            </div>
            <div class="stage">
              <div class="stage-head"><span>3. Line-by-Line AG-UI SSE Proxy</span><span class="stage-tag">0 Buffering</span></div>
              <div class="stage-body">Forwards typed SSE frames immediately (<code>buffer-response="false"</code>); suppresses internal SDK plumbing tools.</div>
            </div>
            <div class="stage s-violet">
              <div class="stage-head"><span>4. Immutable Git-SHA Revisions</span><span class="stage-tag mono">repo:$SHA</span></div>
              <div class="stage-body">Deploys ACA apps &amp; session pools strictly by commit SHA (never <code>:latest</code>, preventing silent revision no-ops).</div>
            </div>
          </div>

          <div class="hero-foot">
            <span>Blast Radius: <strong>Zero Shared FS</strong></span>
            <span>Pool Cap: <strong>&le;600 Sessions [M]</strong></span>
          </div>
        </div>
      </div>

      <div></div>

      <!-- Column 3: Tier 2 ACA MicroVMs + Tier 3 Grounding/Foundry + Eval Gate -->
      <div class="col-right">
        <div class="zone z-violet" id="a2-tier2">
          <div class="zone-head">
            <div class="zone-label">&#9670; Tier 2 &middot; ACA Dynamic Sessions (Hypervisor MicroVM Pool)</div>
            <div class="zone-pill">Cooldown 300&ndash;3600s &middot; Ready Buffer</div>
          </div>
          <div class="vm-grid">
            <div class="subcard sc-violet">
              <div class="sc-top"><span class="sc-name">Session MicroVM #A</span><span class="sc-badge violet">Tenant A</span></div>
              <div class="kv-list">
                <div class="kv-row"><span class="kv-key">Isolated Agent SDK</span><span class="kv-val violet">Python / Shell / Tools</span></div>
                <div class="kv-row"><span class="kv-key">Dedicated WORKSPACE</span><span class="kv-val">Raw + .md + state</span></div>
              </div>
            </div>
            <div class="subcard sc-violet">
              <div class="sc-top"><span class="sc-name">Session MicroVM #B</span><span class="sc-badge violet">Tenant B</span></div>
              <div class="kv-list">
                <div class="kv-row"><span class="kv-key">Hypervisor Boundary [M]</span><span class="kv-val teal">Zero Memory / Net Bleed</span></div>
                <div class="kv-row"><span class="kv-key">Ephemeral Lifecycle</span><span class="kv-val">Auto-recycled post-idle</span></div>
              </div>
            </div>
          </div>
          <div class="iso-wall">100% Per-Session Hypervisor Isolation &mdash; Compromised Tool Execution Cannot Escape to Orchestrator or Peer Sessions</div>
        </div>

        <div class="zone z-teal" id="a2-tier3">
          <div class="zone-head">
            <div class="zone-label">&#9670; Tier 3 &middot; Grounded Retrieval &amp; Governed Inference</div>
            <div class="zone-pill">Zero-Trust RBAC &middot; Pos 6 Tail</div>
          </div>
          <div class="t3-grid">
            <div class="subcard sc-teal">
              <div class="sc-top"><span class="sc-name">Foundry IQ (MCP) + AI Search</span><span class="sc-badge teal">&ge;95% Cited</span></div>
              <div class="kv-list">
                <div class="kv-row good"><span class="kv-key">Security-Trimmed Retrieval</span><span class="kv-val teal">100% Resolved IDs</span></div>
                <div class="kv-row"><span class="kv-key">Cache-Safe Injection</span><span class="kv-val blue">Appended at Pos 6</span></div>
              </div>
            </div>
            <div class="subcard">
              <div class="sc-top"><span class="sc-name">Microsoft Foundry (via APIM)</span><span class="sc-badge">PTU + PAYG</span></div>
              <div class="kv-list">
                <div class="kv-row"><span class="kv-key">GPT-5.6 / 6 / 6.1 / 6.2</span><span class="kv-val blue">Pos 1&ndash;6 Prefix</span></div>
                <div class="kv-row"><span class="kv-key">Managed Identity Auth</span><span class="kv-val teal">429 Spillover Safe</span></div>
              </div>
            </div>
          </div>
        </div>

        <div class="zone z-amber" id="a2-eval">
          <div class="zone-head">
            <div class="zone-label">&#9670; Observability &amp; 7-Layer Deterministic CI Evaluation Gate</div>
            <div class="zone-pill">0 Flaky LLM-Only PR Blocks</div>
          </div>
          <div class="eval-grid">
            <div class="subcard sc-amber">
              <div class="sc-top"><span class="sc-name" style="font-size:11.6px">Deterministic CI Contracts</span><span class="sc-badge amber">ARG001&ndash;007</span></div>
              <div class="box-desc" style="margin-top:2px;font-size:10px">Verifies tool call contracts, resolved citations, repeat-pass cache hits &amp; multi-turn adversarial red-team suites before merge.</div>
            </div>
            <div class="subcard sc-pink">
              <div class="sc-top"><span class="sc-name" style="font-size:11.6px">Privacy-Safe gen_ai.* OTel</span><span class="sc-badge pink">Redacted</span></div>
              <div class="box-desc" style="margin-top:2px;font-size:10px"><code>CAPTURE_MESSAGE_CONTENT=false</code> keeps client docs/PII out of Log Analytics while preserving latency &amp; token spans.</div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="footer">
      <div class="foot-left">
        <span class="foot-kicker">EXECUTABLE CI &amp; RELEASE GATES</span>
        <span class="pipe-chip violet mono">agent_release_gate.py (ARG001&ndash;007)</span>
        <span class="pipe-sep">&rarr;</span>
        <span class="pipe-chip mono">ACA Pool Sizer (Little's Law)</span>
        <span class="pipe-sep">&rarr;</span>
        <span class="pipe-chip teal mono">gen_ai.* OTel KQL</span>
        <span class="pipe-sep">&rarr;</span>
        <span class="pipe-chip amber">A1&ndash;A12 Cutover Checklist</span>
      </div>
      <div class="foot-right"><strong>100% MicroVM Session Isolation</strong> &middot; Enterprise AI Frontier Studio</div>
    </div>
  `

  const connectorScript = `
    const client = rect('a2-client')
    const docs = rect('a2-docs')
    const orch = rect('a2-orch')
    const tier2 = rect('a2-tier2')
    const tier3 = rect('a2-tier3')
    const evalBox = rect('a2-eval')

    const leftMid = (client.right + orch.left) / 2

    // Client <-> Orchestrator (AG-UI SSE)
    const cY = orch.top + orch.h * 0.28
    drawCurve(client.right + 4, client.cy, orch.left - 5, cY, 'blue', {
      width: '2.5',
      both: true,
      label: 'AG-UI SSE',
      lx: leftMid,
      ly: (client.cy + cY) / 2,
      fontSize: 9.0,
    })

    // Client -> Docs (upload binary)
    drawLine(client.cx, client.bottom + 2, docs.cx, docs.top - 5, 'amber', {
      width: '2.0',
      dash: '5,3',
      label: 'upload <=50 MB',
      lx: client.cx,
      ly: (client.bottom + docs.top) / 2,
      fontSize: 9.0,
    })

    // Docs -> Orchestrator (.md converted files)
    const dY = orch.top + orch.h * 0.72
    drawCurve(docs.right + 2, docs.cy, orch.left - 5, dY, 'amber', {
      width: '2.1',
      dash: '5,3',
      label: '.md + raw',
      lx: leftMid,
      ly: (docs.cy + dY) / 2,
      fontSize: 9.0,
    })

    const gutterMid = (orch.right + tier2.left) / 2
    const orchX = orch.right + 2

    // Orchestrator -> Tier 2 MicroVM
    const t2StartY = orch.top + orch.h * 0.28
    drawCurve(orchX, t2StartY, tier2.left - 5, tier2.cy, 'violet', {
      width: '2.6',
      label: 'Scoped Turn + .md',
      lx: gutterMid,
      ly: (t2StartY + tier2.cy) / 2,
      fontSize: 9.1,
    })

    // Tier 2 -> Tier 3 (vertical inside right lane)
    drawLine(tier2.cx, tier2.bottom + 2, tier3.cx, tier3.top - 5, 'teal', {
      width: '2.2',
      label: 'MCP + Inference (MI)',
      lx: tier2.cx,
      ly: (tier2.bottom + tier3.top) / 2,
      fontSize: 9.0,
    })

    // Orchestrator -> Eval/OTel
    const evalStartY = orch.top + orch.h * 0.78
    drawCurve(orchX, evalStartY, evalBox.left - 5, evalBox.cy, 'amber', {
      width: '2.1',
      dash: '6,4',
      label: 'gen_ai.* Traces',
      lx: gutterMid,
      ly: (evalStartY + evalBox.cy) / 2,
      fontSize: 9.1,
    })

    // Tier 3 -> Eval (trace emission)
    drawLine(tier3.cx + 120, tier3.bottom + 2, evalBox.cx + 120, evalBox.top - 5, 'amber', {
      width: '1.8',
      dash: '4,3',
    })
  `

  return wrapHtml(extraCss, bodyHtml, connectorScript)
}

/* ==========================================================================
   ARCH 03 · Sovereign Multi-Region Microsoft Foundry BCP & Cold-Cache Stamp
   ========================================================================== */
function buildArch03Html() {
  const extraCss = `
    .main {
      position: relative; z-index: 4; flex: 1;
      display: grid;
      grid-template-columns: 300px 58px 1fr 136px 1fr;
      align-items: stretch;
      margin: 28px 0 11px;
    }
    .col-edge { display: flex; flex-direction: column; justify-content: space-between; gap: 11px; }
    .stamp {
      border-radius: 14px;
      padding: 13px 14px;
      display: flex; flex-direction: column; justify-content: flex-start; gap: 11px;
      position: relative;
    }
    .stamp.s-primary {
      background: linear-gradient(180deg, rgba(8, 36, 48, 0.92) 0%, rgba(7, 20, 38, 0.94) 100%);
      border: 1.6px solid rgba(45, 212, 191, 0.54);
      box-shadow: 0 12px 34px rgba(13, 148, 136, 0.16);
    }
    .stamp.s-dr {
      background: linear-gradient(180deg, rgba(36, 24, 16, 0.88) 0%, rgba(14, 18, 36, 0.94) 100%);
      border: 1.6px solid rgba(251, 191, 36, 0.52);
      box-shadow: 0 12px 34px rgba(217, 119, 6, 0.16);
    }
    .stamp-head {
      display: flex; align-items: center; justify-content: space-between; gap: 8px;
      padding-bottom: 8px;
      border-bottom: 1px solid rgba(148, 163, 184, 0.20);
    }
    .stamp-title { font-size: 13.8px; font-weight: 820; color: #ffffff; }
    .stamp-sub { font-size: 10.2px; color: #94a3b8; margin-top: 2px; font-weight: 600; }
    .stamp-body {
      flex: 1;
      display: flex; flex-direction: column; justify-content: space-between; gap: 10px;
    }
    .surge-banner {
      padding: 8px 10px; border-radius: 8px;
      background: rgba(217, 119, 6, 0.16);
      border: 1px dashed rgba(251, 191, 36, 0.56);
      font-size: 10.2px; color: #fde68a; line-height: 1.38;
    }
    .surge-banner strong { color: #ffffff; }
    .state-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
    .res-table { margin-top: 7px; display: flex; flex-direction: column; gap: 5px; }
    .res-row {
      display: flex; justify-content: space-between; align-items: center; gap: 6px;
      padding: 5px 8px; border-radius: 6px;
      background: rgba(6, 16, 33, 0.84);
      border: 1px solid rgba(148, 163, 184, 0.16);
      font-size: 10px; white-space: nowrap;
    }
    .res-row strong { color: #f8fafc; }
    .res-row span { color: #93c5fd; font-weight: 650; }
    .sla-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 7px; margin-top: 7px; }
    .sla-tile {
      padding: 6px 8px; border-radius: 7px;
      background: rgba(6, 16, 33, 0.84);
      border: 1px solid rgba(56, 189, 248, 0.22);
    }
    .sla-val { font-size: 12.6px; font-weight: 820; color: #5eead4; line-height: 1.15; }
    .sla-val.amber { color: #fde68a; }
    .sla-lbl { font-size: 9.3px; color: #94a3b8; margin-top: 2px; font-weight: 600; }
  `

  const bodyHtml = `
    <div class="header">
      <div class="title-block">
        <div class="eyebrow"><span class="eyebrow-dot amber"></span><span>REFERENCE ARCHITECTURE 03 &middot; SOVEREIGN MULTI-REGION BUSINESS CONTINUITY &amp; DR</span></div>
        <h1>Data Zone &amp; Regional Stamp Failover with Cold-Cache Surge Buffering</h1>
        <div class="sub">
          <strong>Symmetric Residency SKUs</strong> &middot; <strong>&lt;15s APIM Gateway Cutover</strong> &middot; <strong>15-Min Cold-Cache Surge Absorbed via PAYG</strong> &middot; <strong>0 Model Snapshot Drift</strong>
        </div>
      </div>
      <div class="legend">
        <div class="leg-item"><span class="leg-line teal"></span>Active Primary Stamp</div>
        <div class="leg-item"><span class="leg-line amber"></span>&lt;15s APIM Failover</div>
        <div class="leg-item"><span class="leg-line"></span>Continuous Geo-Sync</div>
        <div class="leg-item"><span class="leg-line violet"></span>Snapshot Parity Audit</div>
      </div>
    </div>

    <div class="main">
      <!-- Column 1: Global Ingress, Continuity SLOs & Residency Boundary -->
      <div class="col-edge">
        <div class="box" id="a3-edge">
          <div class="box-kicker"><span>GLOBAL TRAFFIC SEAM</span><span style="color:#5eead4">&lt;15S RTO</span></div>
          <div class="box-title">APIM Multi-Region Gateway Pool</div>
          <div class="box-desc">Native backend-pool circuit breakers honor <code>Retry-After</code> on regional <code>429</code>/<code>5xx</code> and pivot traffic to the paired standby stamp without redeploying callers.</div>
          <div class="kv-list" style="margin-top:8px">
            <div class="kv-row good"><span class="kv-key">Zero Secret Auth</span><span class="kv-val teal">Managed Identity RBAC</span></div>
            <div class="kv-row"><span class="kv-key">Circuit Breaker</span><span class="kv-val blue">acceptRetryAfter: true</span></div>
          </div>
        </div>

        <div class="box b-teal" id="a3-slos">
          <div class="box-kicker"><span>TARGET CONTINUITY ENVELOPE</span><span style="color:#5eead4">TIER-1 BCP</span></div>
          <div class="box-title">Measured Failover &amp; TCO Guardrails</div>
          <div class="sla-grid">
            <div class="sla-tile"><div class="sla-val">&lt;15s RTO</div><div class="sla-lbl">APIM breaker cutover</div></div>
            <div class="sla-tile"><div class="sla-val amber">2.56&times; Surge</div><div class="sla-lbl">15m cold-cache buffer</div></div>
            <div class="sla-tile"><div class="sla-val">1.00&ndash;1.15&times;</div><div class="sla-lbl">PTU vs. 2.0&times; idle DR</div></div>
            <div class="sla-tile"><div class="sla-val amber">0 Drift</div><div class="sla-lbl">Pinned snapshot date</div></div>
          </div>
        </div>

        <div class="box b-violet" id="a3-res">
          <div class="box-kicker"><span>SOVEREIGNTY GUARD</span><span style="color:#ddd6fe">SYMMETRIC</span></div>
          <div class="box-title">Residency &amp; SKU Matrix [M]</div>
          <div class="box-desc">Primary &amp; DR legs must share the exact compliance boundary &mdash; never spill DZ/Regional to Global.</div>
          <div class="res-table">
            <div class="res-row"><strong>Data Zone (US/EU)</strong><span>In-geo &middot; High quota</span></div>
            <div class="res-row"><strong>Regional PTU-M</strong><span>Single-country pin</span></div>
          </div>
        </div>
      </div>

      <div></div>

      <!-- Column 2: Primary Stamp -->
      <div class="stamp s-primary" id="a3-primary">
        <div class="stamp-head">
          <div>
            <div class="stamp-title">&#9670; Primary AI Stamp (Active &middot; e.g. East US 2)</div>
            <div class="stamp-sub">Same Data Zone / Regional Compliance Boundary</div>
          </div>
          <span class="sc-badge teal">Priority 1 &middot; Active</span>
        </div>

        <div class="stamp-body">
          <div class="subcard sc-teal" id="a3-p-inf">
            <div class="sc-top">
              <span class="sc-name">Foundry Primary PTU-M + Local PAYG</span>
              <span class="sc-badge teal">80%+ Warm KV</span>
            </div>
            <div class="kv-list">
              <div class="kv-row good">
                <span class="kv-key">Reserved Baseline Capacity</span>
                <span class="kv-val teal">170 PTUs (Pos 1&ndash;6 warm cache)</span>
              </div>
              <div class="kv-row">
                <span class="kv-key">Pinned Model Snapshot</span>
                <span class="kv-val blue">e.g. gpt-5.6-terra @ 2026-09-29</span>
              </div>
              <div class="kv-row">
                <span class="kv-key">KV Cache Scope [M]</span>
                <span class="kv-val">Strictly local to stamp (never floats)</span>
              </div>
              <div class="kv-row">
                <span class="kv-key">Local Burst Spillover</span>
                <span class="kv-val">In-region Standard PAYG before DR</span>
              </div>
            </div>
          </div>

          <div class="subcard" id="a3-p-state">
            <div class="sc-top">
              <span class="sc-name">Coupled Stateful Tier (Stamp A)</span>
              <span class="sc-badge">Active Write</span>
            </div>
            <div class="state-grid">
              <div class="kv-row" style="flex-direction:column;align-items:flex-start;gap:2px">
                <span class="kv-key">Azure Cosmos DB</span>
                <span class="kv-val blue">Thread state &amp; checkpoints</span>
              </div>
              <div class="kv-row" style="flex-direction:column;align-items:flex-start;gap:2px">
                <span class="kv-key">AI Search Stamp A</span>
                <span class="kv-val teal">Foundry IQ grounded index</span>
              </div>
            </div>
            <div class="kv-row" style="margin-top:6px">
              <span class="kv-key">ADLS Gen2 (RA-GZRS Source)</span>
              <span class="kv-val">Single ingest feeds both regional indexers</span>
            </div>
          </div>

          <div class="subcard sc-violet" id="a3-p-audit">
            <div class="sc-top">
              <span class="sc-name" style="font-size:11.6px">Telemetry &amp; Drift Baseline</span>
              <span class="sc-badge violet">Verified</span>
            </div>
            <div class="box-desc" style="margin-top:2px;font-size:10.1px">Continuous snapshot-hash audit verifies Primary &amp; Secondary run identical model dates, safety filters &amp; AI Search index schemas.</div>
          </div>
        </div>
      </div>

      <div></div>

      <!-- Column 3: Secondary DR Stamp -->
      <div class="stamp s-dr" id="a3-dr">
        <div class="stamp-head">
          <div>
            <div class="stamp-title">&#9670; Secondary DR Stamp (Standby &middot; Paired Region)</div>
            <div class="stamp-sub">Identical Data Zone &middot; Zero Primary Dependency</div>
          </div>
          <span class="sc-badge amber">Priority 2 &middot; Standby</span>
        </div>

        <div class="stamp-body">
          <div class="subcard sc-amber" id="a3-d-inf">
            <div class="sc-top">
              <span class="sc-name">Warm Anchor + High-TPM Standard PAYG</span>
              <span class="sc-badge amber">&ge;2.6&times; Surge Quota</span>
            </div>
            <div class="surge-banner">
              <strong>Cold-Cache Cutover Surge:</strong> Secondary starts at <strong>0% KV hit</strong> for 5&ndash;15 min, spiking normalized TPM by <strong>1.8&times;&ndash;2.56&times;</strong>. Pre-allocated Standard PAYG absorbs warm-up cleanly without 2&times; idle PTUs.
            </div>
            <div class="kv-list" style="margin-top:6px">
              <div class="kv-row warn">
                <span class="kv-key">Optional Warm Min-PTU Anchor</span>
                <span class="kv-val amber">0 or 15&ndash;25 PTU (Tier-1 latency floor)</span>
              </div>
              <div class="kv-row">
                <span class="kv-key">Identical Model Snapshot Pin</span>
                <span class="kv-val teal">0 Drift enforced by bcp_snapshot_gate.py</span>
              </div>
            </div>
          </div>

          <div class="subcard" id="a3-d-state">
            <div class="sc-top">
              <span class="sc-name">Synced Stateful Tier (Stamp B)</span>
              <span class="sc-badge teal">Ready Replica</span>
            </div>
            <div class="state-grid">
              <div class="kv-row" style="flex-direction:column;align-items:flex-start;gap:2px">
                <span class="kv-key">Cosmos Auto-Failover</span>
                <span class="kv-val blue">Multi-region read/write sync</span>
              </div>
              <div class="kv-row" style="flex-direction:column;align-items:flex-start;gap:2px">
                <span class="kv-key">AI Search Stamp B</span>
                <span class="kv-val teal">Pre-indexed from GZRS ADLS</span>
              </div>
            </div>
            <div class="kv-row" style="margin-top:6px">
              <span class="kv-key">Zero Stranded Turn State</span>
              <span class="kv-val">All checkpoints &amp; docs local during outage</span>
            </div>
          </div>

          <div class="subcard sc-teal" id="a3-d-audit">
            <div class="sc-top">
              <span class="sc-name" style="font-size:11.6px">Quarterly Game-Day Chaos Drill</span>
              <span class="sc-badge teal">B1&ndash;B12 Proof</span>
            </div>
            <div class="box-desc" style="margin-top:2px;font-size:10.1px">Injects synthetic regional <code>429</code>/<code>503</code> for 30 min; verifies &lt;15s gateway switch, PAYG surge absorption &amp; clean failback.</div>
          </div>
        </div>
      </div>
    </div>

    <div class="footer">
      <div class="foot-left">
        <span class="foot-kicker">EXECUTABLE BCP &amp; DR GATES</span>
        <span class="pipe-chip amber mono">bcp_snapshot_gate.py (0 Snapshot Drift)</span>
        <span class="pipe-sep">&rarr;</span>
        <span class="pipe-chip mono">BCP Surge Advisor (2.56&times; Cold-Cache)</span>
        <span class="pipe-sep">&rarr;</span>
        <span class="pipe-chip teal mono">bcp-failover-readiness-gate.kql</span>
        <span class="pipe-sep">&rarr;</span>
        <span class="pipe-chip violet">B1&ndash;B12 Cutover Checklist</span>
      </div>
      <div class="foot-right"><strong>&lt;15s RTO &middot; 0 Residency Leaks</strong> &middot; Enterprise AI Frontier Studio</div>
    </div>
  `

  const connectorScript = `
    const edge = rect('a3-edge')
    const res = rect('a3-res')
    const pInf = rect('a3-p-inf')
    const pState = rect('a3-p-state')
    const pAudit = rect('a3-p-audit')
    const dInf = rect('a3-d-inf')
    const dState = rect('a3-d-state')
    const dAudit = rect('a3-d-audit')
    const primary = rect('a3-primary')
    const dr = rect('a3-dr')

    // 1. Edge -> Primary Active (P1)
    drawCurve(edge.right + 2, edge.cy + 14, primary.left - 5, pInf.cy, 'teal', { width: '2.6' })

    // 2. Edge -> Secondary DR Stamp via clean overhead skyway rail (APIM Retry-After <15s failover)
    const skyY = primary.top - 15
    const drDropX = dr.left + 84
    const startX = edge.right + 2
    const startY = edge.top + 28
    const failoverSky = [
      'M ' + startX + ' ' + startY,
      'C ' + (startX + 26) + ' ' + startY + ', ' + (primary.left - 24) + ' ' + skyY + ', ' + (primary.left + 12) + ' ' + skyY,
      'L ' + (drDropX - 10) + ' ' + skyY,
      'Q ' + drDropX + ' ' + skyY + ', ' + drDropX + ' ' + (skyY + 10),
      'L ' + drDropX + ' ' + (dr.top - 5),
    ].join(' ')
    el('path', {
      d: failoverSky,
      fill: 'none',
      stroke: colors.amber,
      'stroke-width': '2.3',
      'stroke-dasharray': '7,4',
      'marker-end': 'url(#arr-amber)',
    })
    el('circle', { cx: startX, cy: startY, r: '3.2', fill: colors.amber })
    addLabel((primary.cx + dr.left) / 2 + 12, skyY, 'APIM 429/5xx Failover (<15s RTO -> P2 Standby)', colors.amber, '#071429', 9.2)

    // 3. Residency guard -> Primary border
    drawCurve(res.right + 2, res.cy, primary.left - 5, pAudit.cy, 'violet', {
      width: '1.9',
      dash: '4,4',
    })

    // 4. Center channel between Primary & Secondary Stamps
    const midX = (primary.right + dr.left) / 2

    // Cold-cache surge transition arrow between Inference planes
    const infMidY = (pInf.cy + dInf.cy) / 2
    drawCurve(primary.right + 2, pInf.cy, dr.left - 5, dInf.cy, 'amber', {
      width: '2.3',
      dash: '6,4',
      label: '0% Cold Surge',
      lx: midX,
      ly: infMidY - 17,
      fontSize: 9.0,
    })
    addLabel(midX, infMidY + 18, '1.8x-2.56x TPM', colors.amber, '#1a1410', 8.8)

    // Continuous Geo-Sync between Stateful tiers
    drawCurve(primary.right + 2, pState.cy, dr.left - 5, dState.cy, 'blue', {
      width: '2.4',
      label: 'Geo-Sync (GZRS)',
      lx: midX,
      ly: (pState.cy + dState.cy) / 2,
      fontSize: 9.1,
    })

    // Snapshot parity audit between bottom audit cards
    const auditY = (pAudit.cy + dAudit.cy) / 2
    drawLine(primary.right + 2, auditY, dr.left - 5, auditY, 'violet', {
      width: '2.0',
      dash: '3,4',
      both: true,
      label: '0 Drift Parity',
      lx: midX,
      ly: auditY,
      fontSize: 9.0,
    })
  `

  return wrapHtml(extraCss, bodyHtml, connectorScript)
}

/* ==========================================================================
   ARCH 04 · Tri-Store Enterprise AI Data Plane (Fabric–Foundry & Purview)
   ========================================================================== */
function buildArch04Html() {
  const extraCss = `
    .purview-bar {
      position: relative; z-index: 4;
      margin-top: 10px;
      padding: 8.5px 15px;
      border-radius: 10px;
      background: linear-gradient(90deg, rgba(180, 83, 9, 0.24) 0%, rgba(124, 58, 237, 0.20) 52%, rgba(15, 118, 110, 0.22) 100%);
      border: 1.4px solid rgba(251, 191, 36, 0.50);
      display: flex; align-items: center; justify-content: space-between; gap: 14px;
    }
    .pv-left { display: flex; align-items: center; gap: 10px; }
    .pv-badge {
      padding: 3.5px 9px; border-radius: 6px;
      background: rgba(251, 191, 36, 0.18);
      border: 1px solid rgba(251, 191, 36, 0.55);
      font-size: 10px; font-weight: 850; letter-spacing: 0.07em; text-transform: uppercase;
      color: #fde68a; white-space: nowrap;
    }
    .pv-text { font-size: 11.2px; color: #f8fafc; font-weight: 650; }
    .pv-text strong { color: #fde68a; }
    .pv-pills { display: flex; gap: 6px; flex-shrink: 0; }

    .main {
      position: relative; z-index: 4; flex: 1;
      display: grid;
      grid-template-columns: 314px 52px 548px 118px 1fr;
      align-items: stretch;
      margin: 18px 0 11px;
    }
    .col-ingest { display: flex; flex-direction: column; justify-content: space-between; gap: 16px; }
    .col-stores { display: flex; flex-direction: column; justify-content: space-between; gap: 12px; }
    .col-agents { display: flex; flex-direction: column; justify-content: space-between; gap: 16px; }
    .store-card {
      border-radius: 12px;
      background: rgba(11, 24, 46, 0.94);
      border: 1px solid rgba(148, 163, 184, 0.26);
      border-left: 4px solid #38bdf8;
      padding: 11px 13px;
      position: relative;
      display: flex; flex-direction: column; justify-content: space-between;
      flex: 1;
    }
    .store-card.st-fabric { border-left-color: #34d399; border-color: rgba(52, 211, 153, 0.36); border-left-width: 4px; }
    .store-card.st-search { border-left-color: #38bdf8; border-color: rgba(56, 189, 248, 0.36); border-left-width: 4px; }
    .store-card.st-cosmos { border-left-color: #a78bfa; border-color: rgba(167, 139, 250, 0.38); border-left-width: 4px; }
    .st-row { display: grid; grid-template-columns: 1fr 1fr; gap: 7px; margin-top: 6px; }
    .route-list { margin-top: 9px; display: flex; flex-direction: column; gap: 6px; }
    .route-row {
      display: flex; align-items: center; justify-content: space-between; gap: 8px;
      padding: 6.5px 9px; border-radius: 7px;
      background: rgba(6, 16, 33, 0.84);
      border: 1px solid rgba(148, 163, 184, 0.16);
      border-left: 3px solid #38bdf8;
      font-size: 10.3px;
    }
    .route-row.r-emerald { border-left-color: #34d399; }
    .route-row.r-blue { border-left-color: #38bdf8; }
    .route-row.r-violet { border-left-color: #a78bfa; }
  `

  const bodyHtml = `
    <div class="header">
      <div class="title-block">
        <div class="eyebrow"><span class="eyebrow-dot emerald"></span><span>REFERENCE ARCHITECTURE 04 &middot; UNIFIED FABRIC&ndash;FOUNDRY AI DATA PLANE</span></div>
        <h1>Tri-Store Grounding: Fabric IQ, Foundry IQ &amp; Cosmos DiskANN + RRF</h1>
        <div class="sub">
          <strong>Zero KPI Hallucination</strong> &middot; <strong>Dedicated Interactive F-SKU</strong> &middot; <strong>100% Purview Label Inheritance</strong> &middot; <strong>&le;5m Regulated ACL Revocation</strong>
        </div>
      </div>
      <div class="legend">
        <div class="leg-item"><span class="leg-line emerald"></span>Structured KPIs (OBO)</div>
        <div class="leg-item"><span class="leg-line"></span>Unstructured Corpora</div>
        <div class="leg-item"><span class="leg-line violet"></span>Tenant Agent Memory</div>
        <div class="leg-item"><span class="leg-line amber"></span>Purview &amp; Eval Flywheel</div>
      </div>
    </div>

    <!-- Spanning Purview Governance Plane -->
    <div class="purview-bar" id="a4-purview">
      <div class="pv-left">
        <span class="pv-badge">MICROSOFT PURVIEW DSPM FOR AI</span>
        <span class="pv-text">Cross-Plane Governance: <strong>100% Sensitivity Label Inheritance</strong> &middot; Oversharing Scans &middot; Event-Driven Entra ACL Revocation Tombstoning</span>
      </div>
      <div class="pv-pills">
        <span class="pill amber">&le;5m Regulated ACL SLA</span>
        <span class="pill emerald">Zero Overshared Sites</span>
        <span class="pill violet">Prompt Audit Trail</span>
      </div>
    </div>

    <div class="main">
      <!-- Column 1: OneLake Sources, Ingestion Hygiene & ACL Event Bus -->
      <div class="col-ingest">
        <div class="box b-emerald" id="a4-sources" style="flex:1;display:flex;flex-direction:column;justify-content:space-between">
          <div>
            <div class="box-kicker"><span>1. ENTERPRISE DATA ESTATE</span><span style="color:#6ee7b7">ZERO-COPY</span></div>
            <div class="box-title">OneLake Medallion &amp; Source Systems</div>
            <div class="box-desc">Unifies ERP/Lakehouse tables, SharePoint libraries &amp; ADLS Gen2 via <strong>OneLake Shortcuts</strong> (Bronze &rarr; Silver &rarr; AI Gold) with SHA-256 lineage.</div>
          </div>
          <div class="chip-row">
            <span class="pill emerald">OneLake Shortcuts</span>
            <span class="pill blue">SharePoint / ADLS</span>
            <span class="pill">SHA-256 Lineage</span>
          </div>
        </div>

        <div class="box" id="a4-ingest" style="flex:1.1;display:flex;flex-direction:column;justify-content:space-between">
          <div>
            <div class="box-kicker"><span>2. INGESTION &amp; ANTI-POISONING</span><span style="color:#fde68a">LABEL + ACL</span></div>
            <div class="box-title">Content Understanding &amp; Hygiene Gate</div>
            <div class="box-desc">Converts complex PDFs/tables cleanly, strips hidden indirect prompt-injection payloads, and stamps Purview sensitivity labels + Entra ACLs.</div>
          </div>
          <div class="kv-list" style="margin-top:7px">
            <div class="kv-row good"><span class="kv-key">Anti-Poisoning Filter</span><span class="kv-val emerald">0 Poisoned Chunks</span></div>
            <div class="kv-row"><span class="kv-key">Chunk Lineage</span><span class="kv-val blue">Label + Group SID Stamp</span></div>
          </div>
        </div>

        <div class="box b-amber" id="a4-acl" style="flex:0.85;display:flex;flex-direction:column;justify-content:space-between">
          <div>
            <div class="box-kicker"><span>3. REVOCATION PLANE</span><span style="color:#fde68a">&le;5M SLA</span></div>
            <div class="box-title">Entra ACL Tombstone Event Bus</div>
            <div class="box-desc">Replaces stale 24h batch crawlers with event-driven permission revocation tombstones pushed directly to AI Search &amp; Cosmos filters.</div>
          </div>
        </div>
      </div>

      <div></div>

      <!-- Column 2: Tri-Store Serving Plane -->
      <div class="col-stores">
        <div class="store-card st-fabric" id="a4-fabric">
          <div>
            <div class="sc-top">
              <span class="sc-name">Store 1 &middot; Microsoft Fabric / OneLake &amp; Fabric IQ</span>
              <span class="sc-badge emerald">Structured KPIs &amp; BI</span>
            </div>
            <div class="box-desc" style="margin-top:0">Eliminates hallucinated tabular math from flat CSV vector dumps; serves live semantic metrics over governed Warehouse &amp; Semantic Models.</div>
          </div>
          <div class="kv-list" style="margin-top:6px">
            <div class="kv-row"><span class="kv-key">Serving Surface</span><span class="kv-val emerald">Fabric Data Agents + Semantic Models + Lakehouse SQL</span></div>
            <div class="st-row" style="margin-top:0">
              <div class="kv-row good"><span class="kv-key">Entra ID OBO [M]</span><span class="kv-val emerald">RLS / OLS (No Admin SP)</span></div>
              <div class="kv-row"><span class="kv-key">Interactive F-SKU</span><span class="kv-val blue">Isolated from Batch ETL</span></div>
            </div>
          </div>
        </div>

        <div class="store-card st-search" id="a4-search">
          <div>
            <div class="sc-top">
              <span class="sc-name">Store 2 &middot; Azure AI Search (Foundry IQ)</span>
              <span class="sc-badge">Unstructured Corpora</span>
            </div>
            <div class="box-desc" style="margin-top:0">Grounds policies, regulatory filings &amp; workpapers with hybrid semantic ranking, citation anchors, and document-level ACL security trimming.</div>
          </div>
          <div class="kv-list" style="margin-top:6px">
            <div class="kv-row"><span class="kv-key">Retrieval Contract</span><span class="kv-val blue">Hybrid Vector + Semantic Ranker + Verifiable Citation IDs</span></div>
            <div class="st-row" style="margin-top:0">
              <div class="kv-row"><span class="kv-key">Blue-Green Aliases</span><span class="kv-val blue">Zero Re-Embed Downtime</span></div>
              <div class="kv-row warn"><span class="kv-key">Tombstone Filter</span><span class="kv-val amber">&le;5m Revoked User Block</span></div>
            </div>
          </div>
        </div>

        <div class="store-card st-cosmos" id="a4-cosmos">
          <div>
            <div class="sc-top">
              <span class="sc-name">Store 3 &middot; Azure Cosmos DB (DiskANN + RRF Hybrid)</span>
              <span class="sc-badge violet">Operational Agent Memory</span>
            </div>
            <div class="box-desc" style="margin-top:0">Low-latency tenant-scoped conversational memory &amp; episodic recall uniting DiskANN vector search with BM25 full-text Reciprocal Rank Fusion.</div>
          </div>
          <div class="kv-list" style="margin-top:6px">
            <div class="kv-row"><span class="kv-key">Query Engine</span><span class="kv-val violet">DiskANN Vector Index + Full-Text BM25 RRF Fusion</span></div>
            <div class="st-row" style="margin-top:0">
              <div class="kv-row"><span class="kv-key">Hierarchical Key</span><span class="kv-val violet">Strict Tenant Isolation</span></div>
              <div class="kv-row warn"><span class="kv-key">Vector Policy [M]</span><span class="kv-val amber">Immutable CI Guard</span></div>
            </div>
          </div>
        </div>
      </div>

      <div></div>

      <!-- Column 3: Dual-Path Agent Router & Eval Flywheel -->
      <div class="col-agents">
        <div class="box b-teal" id="a4-agent" style="flex:1.85;display:flex;flex-direction:column;justify-content:space-between">
          <div>
            <div class="box-kicker"><span>4. FOUNDRY AGENT RUNTIME</span><span style="color:#5eead4">DUAL-PATH ROUTE</span></div>
            <div class="box-title">Intent-Aware Grounding &amp; Tool Router</div>
            <div class="box-desc">Dispatches each sub-query to the exact store of record and appends retrieved snippets strictly at <strong>Pos 6</strong> so prefix caches stay warm.</div>
            <div class="route-list">
              <div class="route-row r-emerald" id="a4-port-kpi">
                <span class="kv-key">Structured KPI Math</span>
                <span class="kv-val emerald">Fabric IQ &middot; Entra OBO</span>
              </div>
              <div class="route-row r-blue" id="a4-port-rag">
                <span class="kv-key">Policies &amp; Citations</span>
                <span class="kv-val blue">Foundry IQ MCP</span>
              </div>
              <div class="route-row r-violet" id="a4-port-mem">
                <span class="kv-key">Session &amp; Episodic Recall</span>
                <span class="kv-val violet">Cosmos DiskANN+RRF</span>
              </div>
            </div>
          </div>
          <div class="kv-list" style="margin-top:8px">
            <div class="kv-row good"><span class="kv-key">Zero-Trust Auth</span><span class="kv-val teal">OBO + Managed Identity</span></div>
            <div class="kv-row"><span class="kv-key">Prefix Discipline</span><span class="kv-val blue">Pos 6 Volatility Tail</span></div>
          </div>
        </div>

        <div class="box b-amber" id="a4-flywheel" style="flex:1.05;display:flex;flex-direction:column;justify-content:space-between">
          <div>
            <div class="box-kicker"><span>5. CONTINUOUS EVAL FLYWHEEL</span><span style="color:#fde68a">D1&ndash;D12 SIGNED</span></div>
            <div class="box-title">OneLake Gold Eval &amp; Freshness Gate</div>
            <div class="box-desc">Streams redacted <code>gen_ai.*</code> failure traces into OneLake AI Gold eval datasets while KQL monitors ACL lag &amp; index freshness.</div>
          </div>
          <div class="chip-row">
            <span class="pill amber">DRG001&ndash;007 CLI</span>
            <span class="pill teal">Freshness KQL</span>
            <span class="pill emerald">Gold Eval Lake</span>
          </div>
        </div>
      </div>
    </div>

    <div class="footer">
      <div class="foot-left">
        <span class="foot-kicker">EXECUTABLE AI DATA-PLANE GATES</span>
        <span class="pipe-chip emerald mono">data_readiness_gate.py (DRG001&ndash;007)</span>
        <span class="pipe-sep">&rarr;</span>
        <span class="pipe-chip mono">AI Data Strategy Advisor</span>
        <span class="pipe-sep">&rarr;</span>
        <span class="pipe-chip teal mono">data-grounding-freshness-gate.kql</span>
        <span class="pipe-sep">&rarr;</span>
        <span class="pipe-chip amber">D1&ndash;D12 Governance Checklist</span>
      </div>
      <div class="foot-right"><strong>&le;5m ACL &middot; 100% Purview Labels</strong> &middot; Enterprise AI Frontier Studio</div>
    </div>
  `

  const connectorScript = `
    const sources = rect('a4-sources')
    const ingest = rect('a4-ingest')
    const acl = rect('a4-acl')
    const fabric = rect('a4-fabric')
    const search = rect('a4-search')
    const cosmos = rect('a4-cosmos')
    const agent = rect('a4-agent')
    const portKpi = rect('a4-port-kpi')
    const portRag = rect('a4-port-rag')
    const portMem = rect('a4-port-mem')
    const flywheel = rect('a4-flywheel')
    const purview = rect('a4-purview')

    // Left column -> Middle stores (parallel, zero-crossing)
    drawCurve(sources.right + 2, sources.cy, fabric.left - 5, fabric.cy, 'emerald', { width: '2.5' })
    drawLine(sources.cx, sources.bottom + 1, ingest.cx, ingest.top - 4, 'blue', { width: '2.0', noDot: true })
    drawCurve(ingest.right + 2, ingest.cy, search.left - 5, search.cy, 'blue', { width: '2.4' })
    drawCurve(acl.right + 2, acl.cy - 10, search.left - 5, search.bottom - 20, 'amber', { width: '2.0', dash: '5,3' })
    drawCurve(acl.right + 2, acl.cy + 10, cosmos.left - 5, cosmos.cy, 'amber', { width: '2.0', dash: '5,3' })

    // 3 Stores -> Agent Router's 3 dedicated ports (ZERO crossings, wide label clearance!)
    const rightMid = (fabric.right + agent.left) / 2
    drawCurve(fabric.right + 2, fabric.cy, agent.left - 5, portKpi.cy, 'emerald', {
      width: '2.4',
      label: 'KPI / OBO',
      lx: rightMid,
      ly: (fabric.cy + portKpi.cy) / 2 - 14,
      fontSize: 8.9,
    })
    drawCurve(search.right + 2, search.cy, agent.left - 5, portRag.cy, 'blue', {
      width: '2.4',
      c1x: search.right + 42,
      c2x: agent.left - 58,
      label: 'MCP RAG',
      lx: rightMid - 14,
      ly: (search.cy + portRag.cy) / 2 - 18,
      fontSize: 8.9,
    })
    drawCurve(cosmos.right + 2, cosmos.cy - 18, agent.left - 5, portMem.cy, 'violet', {
      width: '2.3',
      c1x: cosmos.right + 56,
      c2x: agent.left - 34,
      label: 'Memory',
      lx: rightMid + 12,
      ly: (cosmos.cy - 18 + portMem.cy) / 2 + 26,
      fontSize: 8.9,
    })

    // Agent -> Eval Flywheel
    drawLine(agent.cx, agent.bottom + 1, flywheel.cx, flywheel.top - 4, 'amber', {
      width: '2.1',
      dash: '5,3',
      noDot: true,
    })

    // Cosmos -> Flywheel (freshness & telemetry check)
    drawCurve(cosmos.right + 2, cosmos.cy + 26, flywheel.left - 5, flywheel.cy, 'amber', {
      width: '2.0',
      dash: '5,4',
      label: 'Freshness',
      lx: rightMid,
      ly: (cosmos.cy + 26 + flywheel.cy) / 2,
      fontSize: 8.9,
    })

    // Governance drop connectors from Purview bar into the three top cards
    for (const target of [sources, fabric, agent]) {
      el('path', {
        d: 'M ' + target.cx + ' ' + (purview.bottom + 1) + ' L ' + target.cx + ' ' + (target.top - 4),
        fill: 'none',
        stroke: '#fbbf24',
        'stroke-width': '1.8',
        'stroke-dasharray': '3,3',
        'marker-end': 'url(#arr-amber)',
      })
    }
  `

  return wrapHtml(extraCss, bodyHtml, connectorScript)
}

const DIAGRAMS = [
  { file: 'arch-01-regulated-financial-assurance.png', build: buildArch01Html },
  { file: 'arch-02-sandboxed-agentic-platform.png', build: buildArch02Html },
  { file: 'arch-03-sovereign-multi-region-bcp.png', build: buildArch03Html },
  { file: 'arch-04-unified-fabric-foundry-data-plane.png', build: buildArch04Html },
]

async function renderAll(browserBin, port) {
  const userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'efs-arch-diagrams-'))
  const proc = spawn(
    browserBin,
    [
      '--headless=new',
      `--remote-debugging-port=${port}`,
      `--user-data-dir=${userDataDir}`,
      '--no-first-run',
      '--no-default-browser-check',
      '--hide-scrollbars',
      `--window-size=${WIDTH},${HEIGHT}`,
      'about:blank',
    ],
    { stdio: 'ignore', windowsHide: true }
  )

  try {
    let wsUrl = null
    for (let i = 0; i < 80; i++) {
      try {
        const list = await new Promise((resolve, reject) => {
          http
            .get(`http://127.0.0.1:${port}/json/list`, res => {
              let body = ''
              res.on('data', c => (body += c))
              res.on('end', () => {
                try {
                  resolve(JSON.parse(body))
                } catch (e) {
                  reject(e)
                }
              })
            })
            .on('error', reject)
        })
        const target = list.find(t => t.type === 'page' && t.webSocketDebuggerUrl)
        if (target) {
          wsUrl = target.webSocketDebuggerUrl
          break
        }
      } catch {}
      await new Promise(r => setTimeout(r, 150))
    }
    if (!wsUrl) throw new Error('Timed out waiting for headless browser CDP endpoint.')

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
    await send('Runtime.enable')
    await send('Emulation.setDeviceMetricsOverride', {
      width: WIDTH,
      height: HEIGHT,
      deviceScaleFactor: SCALE,
      mobile: false,
    })

    fs.mkdirSync(OUT_DIR, { recursive: true })

    for (const item of DIAGRAMS) {
      const htmlPath = path.join(userDataDir, `${item.file}.html`)
      fs.writeFileSync(htmlPath, item.build(), 'utf8')
      const fileUrl = 'file:///' + htmlPath.replace(/\\/g, '/')
      await send('Page.navigate', { url: fileUrl })
      await new Promise(r => setTimeout(r, 650))
      const evalRes = await send('Runtime.evaluate', { expression: 'window.drawConnectors()', returnByValue: true })
      if (evalRes?.exceptionDetails) {
        throw new Error(`Connector draw error in ${item.file}: ${JSON.stringify(evalRes.exceptionDetails)}`)
      }
      await new Promise(r => setTimeout(r, 200))

      // Deterministic layout & label collision self-check
      const auditRes = await send('Runtime.evaluate', {
        returnByValue: true,
        expression: `(() => {
          const canvas = document.getElementById('canvas');
          const cRect = canvas.getBoundingClientRect();
          const overflow = { w: canvas.scrollWidth - ${WIDTH}, h: canvas.scrollHeight - ${HEIGHT} };
          const labelRects = [...document.querySelectorAll('#arrows g > rect')].map(r => {
            const b = r.getBoundingClientRect();
            return { x1: b.left - cRect.left, y1: b.top - cRect.top, x2: b.right - cRect.left, y2: b.bottom - cRect.top, text: r.parentElement.textContent || '' };
          });
          const overlaps = [];
          for (let i = 0; i < labelRects.length; i++) {
            for (let j = i + 1; j < labelRects.length; j++) {
              const a = labelRects[i], b = labelRects[j];
              if (a.x1 < b.x2 && a.x2 > b.x1 && a.y1 < b.y2 && a.y2 > b.y1) {
                overlaps.push(a.text + ' <-> ' + b.text);
              }
            }
          }
          const clipped = labelRects.filter(r => r.x1 < 0 || r.y1 < 0 || r.x2 > ${WIDTH} || r.y2 > ${HEIGHT}).map(r => r.text);
          return { overflow, overlaps, clipped, labelCount: labelRects.length };
        })()`,
      })
      const audit = auditRes?.result?.value
      if (!audit) throw new Error(`Layout audit failed for ${item.file}`)
      if (audit.overflow.w > 1 || audit.overflow.h > 1 || audit.overlaps.length > 0 || audit.clipped.length > 0) {
        throw new Error(`Layout audit failed for ${item.file}: ${JSON.stringify(audit)}`)
      }

      const { data } = await send('Page.captureScreenshot', {
        format: 'png',
        fromSurface: true,
      })
      const buf = Buffer.from(data, 'base64')
      const outPath = path.join(OUT_DIR, item.file)
      fs.writeFileSync(outPath, buf)
      console.log(
        `✅ Wrote ${path.relative(ROOT, outPath)} (${(buf.length / 1024).toFixed(1)} KB, ${WIDTH * SCALE}x${HEIGHT * SCALE}, ${audit.labelCount} labels verified clean)`
      )
    }

    ws.close()
  } finally {
    try {
      proc.kill()
    } catch {}
    await new Promise(r => setTimeout(r, 300))
    try {
      fs.rmSync(userDataDir, { recursive: true, force: true })
    } catch {}
  }
}

async function main() {
  const browserBin = findBrowser()
  console.log(`Rendering 4 high-DPI Enterprise Reference Architecture diagrams via ${path.basename(browserBin)}...`)
  await renderAll(browserBin, 9471)
}

main().catch(err => {
  console.error(err)
  process.exit(1)
})
