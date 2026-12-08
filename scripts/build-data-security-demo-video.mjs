#!/usr/bin/env node
/**
 * Deterministic ~90s 1080p Broadcast Demo Video Builder
 * Demo 2: "Stopping Indirect Prompt Injection & Stale Ethical-Wall ACLs Across a Tri-Store Agent"
 *
 * Orchestrates:
 *   1. Executes REAL `data_readiness_gate.py` via demo-data-security-gate.mjs (Exit 1 -> Exit 0 -> Exit 2)
 *   2. Captures real live dark-mode /studio/#data-strategy screenshots (clicking Regulated Ethical-Wall
 *      + Prompt Poisoning Chunk simulation, then Clean AI-Gold + exported Contract JSON)
 *   3. Neural voiceover + 48 kHz sidechain-ducked score + SRT & WebVTT
 *      (scripts/video-studio/synthesize-data-security-demo-audio.py)
 *   4. Automated 6-scene keyframe layout audit confirming zero caption-dock overlap
 *   5. Parallel headless Chromium CDP workers rendering data-security-demo-stage.html @ 1080p 30fps
 *   6. Single-pass iPhone-smooth BT.709 H.264 High Profile + 48 kHz AAC MP4 (+faststart)
 *   7. High-contrast 1920x1080 cover poster PNG
 *
 * Usage:
 *   node scripts/build-data-security-demo-video.mjs                  # Full build
 *   node scripts/build-data-security-demo-video.mjs --keyframes-only # Fast 6-scene audit + poster
 *   node scripts/build-data-security-demo-video.mjs --skip-audio     # Reuse master_audio.wav
 */

import fs from 'node:fs'
import http from 'node:http'
import os from 'node:os'
import path from 'node:path'
import { execFileSync, spawn } from 'node:child_process'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { resolvePython3Command } from './run-python.mjs'
import { runDataSecurityDemoProof } from './demo-data-security-gate.mjs'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, '..')
const DIST_DIR = path.join(ROOT, 'docs', '.vitepress', 'dist')
const BUILD_DIR = path.join(ROOT, 'cache', 'data-security-demo-video-build')
const SHOTS_DIR = path.join(BUILD_DIR, 'live-shots')
const PUBLIC_VIDEO_DIR = path.join(ROOT, 'docs', 'public', 'video')

const STAGE_HTML = path.join(__dirname, 'video-studio', 'data-security-demo-stage.html')
const AUDIO_SCRIPT = path.join(__dirname, 'video-studio', 'synthesize-data-security-demo-audio.py')

const OUT_MP4 = path.join(PUBLIC_VIDEO_DIR, 'enterprise-ai-frontier-studio-data-security-demo.mp4')
const OUT_POSTER = path.join(PUBLIC_VIDEO_DIR, 'enterprise-ai-frontier-studio-data-security-demo-poster.png')

const FPS = Number(process.env.DATA_SECURITY_DEMO_FPS || 30)
const DSF = Number(process.env.DATA_SECURITY_DEMO_DSF || 1)
const WORKERS = Math.min(5, Math.max(2, Math.floor((os.cpus()?.length || 4) * 0.65)))

const args = new Set(process.argv.slice(2))
const keyframesOnly = args.has('--keyframes-only')
const skipAudio = args.has('--skip-audio')

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.json': 'application/json; charset=utf-8',
  '.vtt': 'text/vtt; charset=utf-8',
}

function findExecutableOnPath(names) {
  const pathDirs = (process.env.PATH || '').split(path.delimiter)
  for (const name of names) {
    for (const dir of pathDirs) {
      if (!dir) continue
      const full = path.join(dir, name)
      if (fs.existsSync(full)) return full
    }
  }
  return null
}

function walkMatch(baseDir, matcher, maxDepth = 5, depth = 0) {
  if (!baseDir || !fs.existsSync(baseDir) || depth > maxDepth) return []
  const found = []
  let entries = []
  try {
    entries = fs.readdirSync(baseDir, { withFileTypes: true })
  } catch {
    return found
  }
  for (const entry of entries) {
    const full = path.join(baseDir, entry.name)
    if (entry.isDirectory()) found.push(...walkMatch(full, matcher, maxDepth, depth + 1))
    else if (matcher(full, entry.name)) found.push(full)
  }
  return found
}

function findFfmpeg() {
  if (process.env.FFMPEG_PATH && fs.existsSync(process.env.FFMPEG_PATH)) return process.env.FFMPEG_PATH
  const onPath = findExecutableOnPath(process.platform === 'win32' ? ['ffmpeg.exe'] : ['ffmpeg'])
  if (onPath) return onPath
  const localApp = process.env.LOCALAPPDATA || ''
  if (localApp) {
    const uvBins = walkMatch(path.join(localApp, 'uv', 'cache'), (_f, name) => /^ffmpeg.*\.exe$/i.test(name), 5)
    uvBins.sort((a, b) => Number(!a.includes('imageio_ffmpeg')) - Number(!b.includes('imageio_ffmpeg')))
    if (uvBins.length > 0) return uvBins[0]
    const pwBins = walkMatch(path.join(localApp, 'ms-playwright'), (_f, name) => /^ffmpeg.*\.exe$/i.test(name), 3)
    if (pwBins.length > 0) return pwBins[0]
  }
  throw new Error('FFmpeg binary not found. Set FFMPEG_PATH or install ffmpeg.')
}

function findBrowser() {
  if (process.env.BROWSER_PATH && fs.existsSync(process.env.BROWSER_PATH)) return process.env.BROWSER_PATH
  const winCandidates = [
    path.join(process.env.ProgramFiles || 'C:\\Program Files', 'Google', 'Chrome', 'Application', 'chrome.exe'),
    path.join(process.env['ProgramFiles(x86)'] || 'C:\\Program Files (x86)', 'Microsoft', 'Edge', 'Application', 'msedge.exe'),
    path.join(process.env.ProgramFiles || 'C:\\Program Files', 'Microsoft', 'Edge', 'Application', 'msedge.exe'),
  ]
  for (const c of winCandidates) {
    if (fs.existsSync(c)) return c
  }
  const unixCandidates = findExecutableOnPath(['google-chrome', 'microsoft-edge', 'chromium', 'chromium-browser'])
  if (unixCandidates) return unixCandidates
  throw new Error('Chromium/Chrome/Edge browser not found. Set BROWSER_PATH.')
}

async function connectCdp(browserBin, port, userDataDir) {
  fs.mkdirSync(userDataDir, { recursive: true })
  const proc = spawn(
    browserBin,
    [
      '--headless=new',
      `--remote-debugging-port=${port}`,
      `--user-data-dir=${userDataDir}`,
      '--no-first-run',
      '--no-default-browser-check',
      '--disable-background-timer-throttling',
      '--disable-renderer-backgrounding',
      '--disable-backgrounding-occluded-windows',
      '--disable-gpu-vsync',
      '--run-all-compositor-stages-before-draw',
      '--hide-scrollbars',
      '--mute-audio',
      '--window-size=1920,1080',
      'about:blank',
    ],
    { stdio: 'ignore', windowsHide: true }
  )

  let wsUrl = null
  for (let attempt = 0; attempt < 120; attempt++) {
    try {
      const list = await new Promise((resolve, reject) => {
        http
          .get(`http://127.0.0.1:${port}/json/list`, res => {
            let body = ''
            res.on('data', chunk => (body += chunk))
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

  if (!wsUrl) {
    proc.kill()
    throw new Error(`Timed out waiting for Chrome CDP on port ${port}`)
  }

  const ws = new WebSocket(wsUrl)
  await new Promise((res, rej) => {
    ws.onopen = res
    ws.onerror = rej
  })

  let msgId = 0
  const pending = new Map()
  ws.onmessage = ev => {
    const msg = JSON.parse(ev.data)
    if (msg.id && pending.has(msg.id)) {
      const { resolve, reject } = pending.get(msg.id)
      pending.delete(msg.id)
      if (msg.error) reject(new Error(msg.error.message || 'CDP error'))
      else resolve(msg.result)
    }
  }

  function send(method, params = {}) {
    return new Promise((resolve, reject) => {
      const id = ++msgId
      pending.set(id, { resolve, reject })
      ws.send(JSON.stringify({ id, method, params }))
    })
  }

  async function close() {
    try {
      ws.close()
    } catch {}
    try {
      proc.kill()
    } catch {}
  }

  return { send, close }
}

function startDistServer() {
  const basePrefix = '/enterprise-ai-frontier-studio'
  return new Promise((resolve, reject) => {
    const server = http.createServer((req, res) => {
      try {
        const parsed = new URL(req.url || '/', 'http://127.0.0.1')
        let pathname = decodeURIComponent(parsed.pathname)
        if (pathname.startsWith(basePrefix)) pathname = pathname.slice(basePrefix.length) || '/'
        let filePath = path.join(DIST_DIR, pathname)
        if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
          filePath = path.join(filePath, 'index.html')
        } else if (!fs.existsSync(filePath) && fs.existsSync(`${filePath}.html`)) {
          filePath = `${filePath}.html`
        }
        if (!fs.existsSync(filePath)) {
          res.writeHead(404)
          res.end('Not found')
          return
        }
        const ext = path.extname(filePath).toLowerCase()
        res.writeHead(200, { 'Content-Type': MIME_TYPES[ext] || 'application/octet-stream' })
        fs.createReadStream(filePath).pipe(res)
      } catch (err) {
        res.writeHead(500)
        res.end(String(err))
      }
    })
    server.on('error', reject)
    server.listen(0, '127.0.0.1', () => resolve({ server, port: server.address().port }))
  })
}

async function captureLiveStudioAssets(browserBin) {
  if (!fs.existsSync(path.join(DIST_DIR, 'studio', 'index.html'))) {
    throw new Error('Missing built site in docs/.vitepress/dist. Run `npm run docs:build` first.')
  }
  fs.mkdirSync(SHOTS_DIR, { recursive: true })
  const { server, port } = await startDistServer()
  const baseUrl = `http://127.0.0.1:${port}/enterprise-ai-frontier-studio`
  const profileDir = path.join(BUILD_DIR, 'profile-live-shots')
  const cdp = await connectCdp(browserBin, 9520, profileDir)

  const assets = {
    arch04: pathToFileURL(
      path.join(ROOT, 'docs', 'public', 'architectures', 'arch-04-unified-fabric-foundry-data-plane.png')
    ).href,
  }

  console.log('📸 Capturing real interactive /studio/#data-strategy screenshots (dark mode)...')
  try {
    await cdp.send('Page.enable')
    await cdp.send('Runtime.enable')
    await cdp.send('Emulation.setEmulatedMedia', {
      features: [{ name: 'prefers-color-scheme', value: 'dark' }],
    })
    await cdp.send('Emulation.setDeviceMetricsOverride', {
      width: 1360,
      height: 820,
      deviceScaleFactor: 2,
      mobile: false,
    })

    await cdp.send('Page.navigate', { url: `${baseUrl}/studio/#data-strategy` })
    await new Promise(r => setTimeout(r, 1200))

    // Shot 1: Click Regulated Ethical-Wall (<=5m) + Prompt Poisoning Chunk (DRG006)
    await cdp.send('Runtime.evaluate', {
      awaitPromise: true,
      expression: `(async () => {
        document.documentElement.classList.add('dark');
        const nav = document.querySelector('.VPNav');
        if (nav) nav.style.display = 'none';
        const buttons = [...document.querySelectorAll('button')];
        const regBtn = buttons.find(b => /Regulated Ethical-Wall/i.test(b.textContent || ''));
        if (regBtn) regBtn.click();
        await new Promise(r => setTimeout(r, 180));
        const poisonBtn = [...document.querySelectorAll('button')].find(b => /Prompt Poisoning Chunk/i.test(b.textContent || ''));
        if (poisonBtn) poisonBtn.click();
        await new Promise(r => setTimeout(r, 250));
        const metrics = document.querySelector('.dsa-metrics');
        if (metrics) window.scrollTo(0, metrics.getBoundingClientRect().top + window.scrollY - 120);
      })()`,
    })
    await new Promise(r => setTimeout(r, 350))
    const shotPoison = await cdp.send('Page.captureScreenshot', { format: 'png' })
    const poisonPath = path.join(SHOTS_DIR, 'live-studio-poisoning.png')
    fs.writeFileSync(poisonPath, Buffer.from(shotPoison.data, 'base64'))
    assets.studioPoison = pathToFileURL(poisonPath).href
    console.log('   ✓ Captured live UI: live-studio-poisoning.png (Regulated + DRG006 BLOCKED)')

    // Shot 2: Click Clean AI-Gold Snapshot & frame exported contract JSON + CLI
    await cdp.send('Runtime.evaluate', {
      awaitPromise: true,
      expression: `(async () => {
        const cleanBtn = [...document.querySelectorAll('button')].find(b => /Clean AI-Gold Snapshot/i.test(b.textContent || ''));
        if (cleanBtn) cleanBtn.click();
        await new Promise(r => setTimeout(r, 250));
        const codeGrid = document.querySelector('.dsa-code-grid');
        if (codeGrid) window.scrollTo(0, codeGrid.getBoundingClientRect().top + window.scrollY - 200);
      })()`,
    })
    await new Promise(r => setTimeout(r, 350))
    const shotContract = await cdp.send('Page.captureScreenshot', { format: 'png' })
    const contractPath = path.join(SHOTS_DIR, 'live-studio-contract.png')
    fs.writeFileSync(contractPath, Buffer.from(shotContract.data, 'base64'))
    assets.studioContract = pathToFileURL(contractPath).href
    console.log('   ✓ Captured live UI: live-studio-contract.png (Clean PASS + Contract JSON)')
  } finally {
    await cdp.close()
    await new Promise(resolve => server.close(resolve))
  }
  return assets
}

function buildDemoPosterHtml(durationLabel, proof) {
  const count = proof?.compromised?.findingCount ?? 7
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body {
    width: 1920px; height: 1080px; overflow: hidden;
    font-family: "Segoe UI Variable Display", "Segoe UI", -apple-system, Inter, sans-serif;
    background: #040b14; color: #f8fafc;
    -webkit-font-smoothing: antialiased;
  }
  .canvas {
    position: relative; width: 1920px; height: 1080px;
    padding: 58px 86px 54px;
    background:
      radial-gradient(920px 520px at 88% 12%, rgba(245, 158, 11, 0.20), transparent 68%),
      radial-gradient(880px 520px at 12% 14%, rgba(16, 185, 129, 0.28), transparent 68%),
      radial-gradient(780px 440px at 54% 94%, rgba(2, 132, 199, 0.22), transparent 70%),
      linear-gradient(180deg, #061c28 0%, #05101d 60%, #030912 100%);
    display: flex; flex-direction: column; justify-content: space-between;
  }
  .ribbon { position: absolute; top: 0; left: 0; right: 0; height: 8px; background: linear-gradient(90deg, #0f766e 0%, #10b981 50%, #f59e0b 100%); }
  .grid {
    position: absolute; inset: 0;
    background-image:
      linear-gradient(to right, rgba(45, 212, 191, 0.06) 1px, transparent 1px),
      linear-gradient(to bottom, rgba(45, 212, 191, 0.06) 1px, transparent 1px);
    background-size: 48px 48px; pointer-events: none;
  }
  .top { position: relative; z-index: 2; display: flex; justify-content: space-between; align-items: center; }
  .pill {
    display: inline-flex; align-items: center; gap: 12px;
    padding: 12px 24px; border-radius: 999px;
    background: rgba(16, 185, 129, 0.16); border: 1.5px solid rgba(52, 211, 153, 0.48);
    font-size: 19px; font-weight: 800; letter-spacing: 0.09em; color: #6ee7b7; text-transform: uppercase;
  }
  .dot { width: 12px; height: 12px; border-radius: 50%; background: #34d399; box-shadow: 0 0 14px #34d399; }
  .badge {
    padding: 12px 24px; border-radius: 999px;
    background: rgba(15, 23, 42, 0.88); border: 1.5px solid rgba(251, 191, 36, 0.50);
    font-size: 19px; font-weight: 800; letter-spacing: 0.07em; color: #fde68a; text-transform: uppercase;
  }
  .hero { position: relative; z-index: 2; }
  h1 { font-size: 82px; font-weight: 850; line-height: 1.05; letter-spacing: -0.034em; color: #ffffff; }
  .accent { display: block; background: linear-gradient(92deg, #34d399 0%, #38bdf8 52%, #fbbf24 100%); -webkit-background-clip: text; background-clip: text; color: transparent; }
  .sub { margin-top: 22px; font-size: 29px; line-height: 1.38; color: #cbd5e1; max-width: 1640px; }
  .sub strong { color: #ffffff; }
  .metrics { position: relative; z-index: 2; display: grid; grid-template-columns: repeat(4, 1fr); gap: 22px; }
  .mcard {
    padding: 26px 28px; border-radius: 18px;
    background: rgba(9, 23, 38, 0.92); border: 1px solid rgba(148, 163, 184, 0.24);
    border-top: 5px solid #fb7185;
  }
  .mcard.c2 { border-top-color: #34d399; }
  .mcard.c3 { border-top-color: #fbbf24; }
  .mcard.c4 { border-top-color: #38bdf8; }
  .mval { font-size: 52px; font-weight: 850; color: #fb7185; letter-spacing: -0.03em; line-height: 1.05; }
  .c2 .mval { color: #34d399; }
  .c3 .mval { color: #fbbf24; }
  .c4 .mval { color: #38bdf8; }
  .mlbl { font-size: 21px; font-weight: 750; color: #f8fafc; margin-top: 8px; }
  .foot {
    position: relative; z-index: 2; display: flex; justify-content: space-between; align-items: center;
    padding-top: 10px; border-top: 1px solid rgba(148, 163, 184, 0.22);
    font-size: 21px; color: #94a3b8; font-weight: 600;
  }
  .foot code { font-family: "Cascadia Code", Consolas, monospace; color: #34d399; font-weight: 700; }
</style>
</head>
<body>
  <div class="canvas">
    <div class="ribbon"></div>
    <div class="grid"></div>
    <div class="top">
      <div class="pill"><span class="dot"></span><span>DEMO 2 &middot; TRI-STORE AI DATA SECURITY &amp; ANTI-POISONING</span></div>
      <div class="badge">REAL CLI PROOF &middot; ${durationLabel} &middot; OFFLINE CI GATE</div>
    </div>
    <div class="hero">
      <h1>
        Stop Indirect Prompt Injection
        <span class="accent">&amp; Stale Ethical-Wall ACLs.</span>
      </h1>
      <p class="sub">
        <strong>Real <code>data_readiness_gate.py</code> Execution:</strong> ${count} Breaches Blocked Across Fabric IQ, Foundry IQ &amp; Cosmos Hybrid &rarr;
        <strong>Clean Exit 0 + Fail-Closed Exit 2</strong>
      </p>
    </div>
    <div class="metrics">
      <div class="mcard"><div class="mval">${count} Blocked</div><div class="mlbl">DRG002–DRG006 (Exit 1)</div></div>
      <div class="mcard c2"><div class="mval">&le;5m ACL</div><div class="mlbl">Ethical-Wall SLA Gate</div></div>
      <div class="mcard c3"><div class="mval">Exit 2</div><div class="mlbl">Fail-Closed Tamper Guard</div></div>
      <div class="mcard c4"><div class="mval">0 Cost</div><div class="mlbl">npm run demo:data-security</div></div>
    </div>
    <div class="foot">
      <div>Enterprise AI Frontier Studio &middot; MIT &amp; CC BY 4.0 &middot; Offline CI Gate (Validate Live in Azure)</div>
      <code>jluocsa.github.io/enterprise-ai-frontier-studio/#data-security-demo</code>
    </div>
  </div>
</body>
</html>`
}

async function prepareStagePage(cdp, timeline, assets, proof, dsf) {
  await cdp.send('Page.enable')
  await cdp.send('Runtime.enable')
  await cdp.send('Emulation.setDeviceMetricsOverride', {
    width: 1920,
    height: 1080,
    deviceScaleFactor: dsf,
    mobile: false,
  })
  const stageUrl = pathToFileURL(STAGE_HTML).href
  await cdp.send('Page.navigate', { url: stageUrl })
  await new Promise(r => setTimeout(r, 400))
  await cdp.send('Runtime.evaluate', {
    expression: `window.initStage(${JSON.stringify(timeline)}, ${JSON.stringify(assets)}, ${JSON.stringify(proof)});`,
  })
  await cdp.send('Runtime.evaluate', {
    awaitPromise: true,
    expression: `Promise.all(Array.from(document.images).map(img => img.complete ? Promise.resolve() : new Promise(res => { img.onload = res; img.onerror = res; })))`,
  })
  await cdp.send('Runtime.evaluate', { expression: 'window.renderAt(0);' })
}

async function captureKeyframesAndPoster(browserBin, timeline, assets, proof) {
  console.log(`🖼️  Auditing & rendering ${timeline.scenes.length} storyboard keyframes + cover poster...`)
  const profileDir = path.join(BUILD_DIR, 'profile-keyframes')
  const cdp = await connectCdp(browserBin, 9522, profileDir)
  try {
    await prepareStagePage(cdp, timeline, assets, proof, 1)
    const keyframesDir = path.join(BUILD_DIR, 'keyframes')
    fs.rmSync(keyframesDir, { recursive: true, force: true })
    fs.mkdirSync(keyframesDir, { recursive: true })

    for (let i = 0; i < timeline.scenes.length; i++) {
      const sc = timeline.scenes[i]
      const sampleT = Number((sc.start + (sc.end - sc.start) * 0.92).toFixed(2))
      await cdp.send('Runtime.evaluate', { expression: `window.renderAt(${sampleT});` })

      const audit = await cdp.send('Runtime.evaluate', {
        returnByValue: true,
        expression: `(() => {
          const sec = document.getElementById('scene-${i}');
          const r = sec.getBoundingClientRect();
          const dock = document.querySelector('.caption-dock').getBoundingClientRect();
          const overflowY = sec.scrollHeight - Math.ceil(r.height);
          const overflowX = sec.scrollWidth - Math.ceil(r.width);
          const childrenMaxBottom = Math.max(...[...sec.children].map(c => c.getBoundingClientRect().bottom));
          return { overflowX, overflowY, gapToCaption: Math.round(dock.top - childrenMaxBottom) };
        })()`,
      })
      const a = audit?.result?.value
      if (!a || a.overflowX > 4 || a.overflowY > 4 || a.gapToCaption < 4) {
        throw new Error(`Scene ${i} layout audit failed: ${JSON.stringify(a)}`)
      }

      const shot = await cdp.send('Page.captureScreenshot', { format: 'png' })
      const outFile = path.join(keyframesDir, `scene-0${i + 1}-${sc.id}.png`)
      fs.writeFileSync(outFile, Buffer.from(shot.data, 'base64'))
      console.log(`   ✓ scene-0${i + 1} @ t=${sampleT}s (caption clearance: ${a.gapToCaption}px)`)
    }

    const totalSec = Math.round(Number(timeline.totalDuration || 92))
    const durLabel = `${Math.floor(totalSec / 60)}:${String(totalSec % 60).padStart(2, '0')}`
    const posterHtml = buildDemoPosterHtml(durLabel, proof)
    await cdp.send('Page.navigate', { url: 'about:blank' })
    await cdp.send('Page.setDocumentContent', {
      frameId: (await cdp.send('Page.getFrameTree')).frameTree.frame.id,
      html: posterHtml,
    })
    await new Promise(r => setTimeout(r, 250))
    const posterShot = await cdp.send('Page.captureScreenshot', { format: 'png' })
    fs.writeFileSync(OUT_POSTER, Buffer.from(posterShot.data, 'base64'))
    console.log(`✅ Demo 2 cover poster saved: ${path.relative(ROOT, OUT_POSTER)} (${durLabel})`)
  } finally {
    await cdp.close()
  }
}

async function renderSegment(workerIdx, startFrame, endFrame, browserBin, ffmpegBin, timeline, assets, proof, onProgress) {
  await new Promise(r => setTimeout(r, workerIdx * 300))
  const segPath = path.join(BUILD_DIR, `segment_${workerIdx}.mp4`)
  const profileDir = path.join(BUILD_DIR, `profile-w${workerIdx}`)
  const port = 9530 + workerIdx

  const ffArgs = [
    '-y',
    '-loglevel',
    'error',
    '-f',
    'image2pipe',
    '-vcodec',
    'mjpeg',
    '-r',
    String(FPS),
    '-i',
    '-',
    '-vf',
    'scale=1920:1080:flags=lanczos:in_range=full:out_range=tv,format=yuv420p',
    '-c:v',
    'libx264',
    '-preset',
    'medium',
    '-crf',
    '20',
    '-profile:v',
    'high',
    '-level:v',
    '4.2',
    '-pix_fmt',
    'yuv420p',
    '-color_range',
    'tv',
    '-colorspace',
    'bt709',
    '-color_primaries',
    'bt709',
    '-color_trc',
    'bt709',
    '-r',
    String(FPS),
    segPath,
  ]

  const ff = spawn(ffmpegBin, ffArgs, { stdio: ['pipe', 'ignore', 'pipe'], windowsHide: true })
  let ffErr = ''
  ff.stderr.on('data', d => (ffErr += d.toString()))

  const cdp = await connectCdp(browserBin, port, profileDir)
  try {
    await prepareStagePage(cdp, timeline, assets, proof, DSF)
    for (let f = startFrame; f < endFrame; f++) {
      const t = f / FPS
      await cdp.send('Runtime.evaluate', { expression: `window.renderAt(${t.toFixed(5)});` })
      const shot = await cdp.send('Page.captureScreenshot', {
        format: 'jpeg',
        quality: 96,
        optimizeForSpeed: true,
      })
      const buf = Buffer.from(shot.data, 'base64')
      if (!ff.stdin.write(buf)) {
        await new Promise(resolve => ff.stdin.once('drain', resolve))
      }
      onProgress()
    }
  } finally {
    await cdp.close()
    ff.stdin.end()
  }

  const exitCode = await new Promise(resolve => ff.on('close', resolve))
  if (exitCode !== 0) throw new Error(`FFmpeg segment ${workerIdx} failed (${exitCode}): ${ffErr}`)
  return segPath
}

async function main() {
  fs.mkdirSync(BUILD_DIR, { recursive: true })
  fs.mkdirSync(PUBLIC_VIDEO_DIR, { recursive: true })

  const ffmpegBin = findFfmpeg()
  const browserBin = findBrowser()
  const pyResolved = resolvePython3Command()
  console.log(`🎬 Demo 2 Data Security Video Studio | Browser: ${path.basename(browserBin)} | FFmpeg: ${path.basename(ffmpegBin)}`)

  console.log('⚙️  Running REAL data_readiness_gate.py proof (Exit 1 -> Exit 0 -> Exit 2)...')
  const proof = runDataSecurityDemoProof()
  if (!proof.passed) throw new Error('Demo 2 real CLI proof failed; aborting video render.')
  console.log(
    `   ✓ Real CLI verified: ${proof.compromised.findingCount} findings blocked in ${proof.compromised.durationMs}ms | clean PASS in ${proof.remediated.durationMs}ms`
  )

  const assets = await captureLiveStudioAssets(browserBin)

  if (!skipAudio) {
    execFileSync(pyResolved.cmd, [...pyResolved.prefixArgs, AUDIO_SCRIPT], {
      cwd: ROOT,
      stdio: 'inherit',
      windowsHide: true,
      env: { ...process.env, FFMPEG_PATH: ffmpegBin, PYTHONUTF8: '1', PYTHONIOENCODING: 'utf-8' },
    })
  }

  const timelinePath = path.join(BUILD_DIR, 'timeline.json')
  if (!fs.existsSync(timelinePath)) throw new Error(`Missing ${timelinePath}. Run without --skip-audio first.`)
  const timeline = JSON.parse(fs.readFileSync(timelinePath, 'utf8'))

  await captureKeyframesAndPoster(browserBin, timeline, assets, proof)
  if (keyframesOnly) return

  const totalFrames = Math.round(timeline.totalDuration * FPS)
  const exactDurStr = Number(timeline.totalDuration).toFixed(2)
  console.log(`🚀 Rendering ${totalFrames} frames (${exactDurStr}s @ ${FPS}fps) across ${WORKERS} parallel workers...`)

  const chunkSize = Math.ceil(totalFrames / WORKERS)
  let completedFrames = 0
  const startWall = performance.now()
  let lastLog = 0

  const onProgress = () => {
    completedFrames++
    const now = performance.now()
    if (now - lastLog > 3000 || completedFrames === totalFrames) {
      lastLog = now
      const pct = ((completedFrames / totalFrames) * 100).toFixed(1)
      const elapsed = ((now - startWall) / 1000).toFixed(1)
      const rate = (completedFrames / Math.max(0.1, (now - startWall) / 1000)).toFixed(1)
      console.log(`   ⏳ ${completedFrames}/${totalFrames} frames (${pct}%) | ${rate} fps | ${elapsed}s elapsed`)
    }
  }

  const promises = []
  for (let w = 0; w < WORKERS; w++) {
    const sFrame = w * chunkSize
    const eFrame = Math.min(totalFrames, (w + 1) * chunkSize)
    if (sFrame >= eFrame) continue
    promises.push(renderSegment(w, sFrame, eFrame, browserBin, ffmpegBin, timeline, assets, proof, onProgress))
  }

  const segmentFiles = await Promise.all(promises)

  const concatListPath = path.join(BUILD_DIR, 'concat.txt')
  fs.writeFileSync(concatListPath, segmentFiles.map(p => `file '${p.replace(/\\/g, '/')}'`).join('\n'), 'utf8')

  const masterAudio = path.join(BUILD_DIR, 'master_audio.wav')
  console.log('🔊 Encoding single-pass iPhone-smooth 1080p H.264 isom + 48 kHz AAC...')
  execFileSync(
    ffmpegBin,
    [
      '-y',
      '-loglevel',
      'error',
      '-f',
      'concat',
      '-safe',
      '0',
      '-i',
      concatListPath,
      '-i',
      masterAudio,
      '-map',
      '0:v:0',
      '-map',
      '1:a:0',
      '-c:v',
      'libx264',
      '-preset',
      'medium',
      '-crf',
      '23',
      '-profile:v',
      'high',
      '-level:v',
      '4.0',
      '-pix_fmt',
      'yuv420p',
      '-r',
      String(FPS),
      '-color_range',
      'tv',
      '-colorspace',
      'bt709',
      '-color_primaries',
      'bt709',
      '-color_trc',
      'bt709',
      '-c:a',
      'aac',
      '-b:a',
      '128k',
      '-ar',
      '48000',
      '-ac',
      '2',
      '-movflags',
      '+faststart',
      '-t',
      exactDurStr,
      OUT_MP4,
    ],
    { stdio: 'inherit', windowsHide: true }
  )

  const sizeMb = (fs.statSync(OUT_MP4).size / (1024 * 1024)).toFixed(2)
  const totalSec = ((performance.now() - startWall) / 1000).toFixed(1)
  console.log(`✨ Demo 2 Data Security Video complete in ${totalSec}s: ${path.relative(ROOT, OUT_MP4)} (${sizeMb} MB)`)
}

main().catch(err => {
  console.error('❌ Demo 2 video build failed:', err)
  process.exit(1)
})
