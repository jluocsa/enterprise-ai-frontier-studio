<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import { withBase } from 'vitepress'

type FilmId = 'trailer' | 'autonomous' | 'data-security' | 'full'

interface FilmSpec {
  id: FilmId
  tabBadge: string
  tabTitle: string
  tabMeta: string
  kicker: string
  title: string
  description: string
  poster: string
  mp4: string
  mp4Filename: string
  downloadLabel: string
  webm?: string
  vtt: string
  vttDefault: boolean
  playLabel: string
  playSub: string
  ariaLabel: string
  playEvent: string
  playEventTitle: string
  completeEvent: string
  completeEventTitle: string
  downloadEvent: string
  downloadEventTitle: string
}

const FILMS: Record<FilmId, FilmSpec> = {
  trailer: {
    id: 'trailer',
    tabBadge: '1:18 · QUICK TRAILER',
    tabTitle: 'Quick Overview Trailer (1:18)',
    tabMeta: 'Live Decision Studio demo + real CI lint proof — built for fast sharing',
    kicker: 'OVERVIEW TRAILER · 1:18 · 1080P HD · VOICEOVER & CAPTIONS',
    title: 'From AI Prototype to Production Cutover — in 78 Seconds',
    description:
      'See the four production bottlenecks that quietly stall enterprise Microsoft Foundry rollouts—then watch live browser calculators and zero-dependency MIT CI gates catch them before cutover.',
    poster: '/video/enterprise-ai-frontier-studio-trailer-poster.png?v=2',
    mp4: '/video/enterprise-ai-frontier-studio-trailer.mp4?v=2',
    mp4Filename: 'enterprise-ai-frontier-studio-trailer.mp4',
    downloadLabel: 'Download 1:18 Trailer (MP4)',
    vtt: '/video/enterprise-ai-frontier-studio-trailer.vtt?v=2',
    vttDefault: false,
    playLabel: 'Play 1:18 Overview Trailer',
    playSub: '1080p HD · Live Studio Demo + Real CI Proof · Sound On',
    ariaLabel: 'Play 1:18 Overview Trailer with sound',
    playEvent: 'frontier-video-play-trailer',
    playEventTitle: 'Frontier Studio 1:18 Trailer Played (>=3s)',
    completeEvent: 'frontier-video-complete-trailer',
    completeEventTitle: 'Frontier Studio 1:18 Trailer Completed (>=80%)',
    downloadEvent: 'frontier-video-download-trailer-mp4',
    downloadEventTitle: 'Frontier Studio 1:18 Trailer MP4 Downloaded',
  },
  autonomous: {
    id: 'autonomous',
    tabBadge: '1:38 · AGENT DEMO 1',
    tabTitle: 'Self-Managing Agent Demo (1:38)',
    tabMeta: '64 verified auto-PRs, PR #13 Reject → #14 self-fix & zero self-approval',
    kicker: 'DEMO 1 · AUTONOMOUS DUAL-AGENT PLATFORM · 1:38 · 1080P HD',
    title: '64 Autonomous PRs Shipped. Zero Self-Approvals.',
    description:
      'Outcome-first proof of an enterprise agent managing its own repository safely: tamper-proof checkProtectedFiles() walls, 6 deterministic CI gates, and real GitHub receipts where the read-only ARB Critic rejected PR #13 at 98% and the Author Agent self-fixed PR #14 38 minutes later.',
    poster: '/video/enterprise-ai-frontier-studio-autonomous-demo-poster.png?v=1',
    mp4: '/video/enterprise-ai-frontier-studio-autonomous-demo.mp4?v=1',
    mp4Filename: 'enterprise-ai-frontier-studio-autonomous-demo.mp4',
    downloadLabel: 'Download 1:38 Agent Demo (MP4)',
    vtt: '/video/enterprise-ai-frontier-studio-autonomous-demo.vtt?v=1',
    vttDefault: false,
    playLabel: 'Play 1:38 Autonomous Agent Demo',
    playSub: '1080p HD · Real PR #13 → #14 Receipts · Burned-In Captions · Sound On',
    ariaLabel: 'Play 1:38 Autonomous Dual-Agent Demo with sound',
    playEvent: 'frontier-video-play-autonomous',
    playEventTitle: 'Frontier Studio 1:38 Autonomous Demo Played (>=3s)',
    completeEvent: 'frontier-video-complete-autonomous',
    completeEventTitle: 'Frontier Studio 1:38 Autonomous Demo Completed (>=80%)',
    downloadEvent: 'frontier-video-download-autonomous-mp4',
    downloadEventTitle: 'Frontier Studio 1:38 Autonomous Demo MP4 Downloaded',
  },
  'data-security': {
    id: 'data-security',
    tabBadge: '2:02 · AGENT DEMO 2',
    tabTitle: 'Tri-Store Data Security (2:02)',
    tabMeta: 'Real CLI proof blocking prompt poisoning, stale ethical-wall ACLs & Exit 2 tamper',
    kicker: 'DEMO 2 · TRI-STORE AI DATA SECURITY & ANTI-POISONING · 2:02 · 1080P HD',
    title: 'Stop Indirect Prompt Injection & Stale Ethical-Wall ACLs Before Cutover',
    description:
      'Live browser capture of /studio/#data-strategy paired with real data_readiness_gate.py execution blocking 7 violations across Fabric IQ, Foundry IQ (AI Search) & Cosmos DB Hybrid (Exit 1), passing clean remediation (Exit 0), and failing closed on tampered inputs (Exit 2). Offline CI gate — validate live telemetry in Azure.',
    poster: '/video/enterprise-ai-frontier-studio-data-security-demo-poster.png?v=1',
    mp4: '/video/enterprise-ai-frontier-studio-data-security-demo.mp4?v=1',
    mp4Filename: 'enterprise-ai-frontier-studio-data-security-demo.mp4',
    downloadLabel: 'Download 2:02 Security Demo (MP4)',
    vtt: '/video/enterprise-ai-frontier-studio-data-security-demo.vtt?v=1',
    vttDefault: false,
    playLabel: 'Play 2:02 Tri-Store Data Security Demo',
    playSub: '1080p HD · Real DRG002–006 CLI Proof · Burned-In Captions · Sound On',
    ariaLabel: 'Play 2:02 Tri-Store AI Data Security and Anti-Poisoning Demo with sound',
    playEvent: 'frontier-video-play-data-security',
    playEventTitle: 'Frontier Studio 2:02 Data Security Demo Played (>=3s)',
    completeEvent: 'frontier-video-complete-data-security',
    completeEventTitle: 'Frontier Studio 2:02 Data Security Demo Completed (>=80%)',
    downloadEvent: 'frontier-video-download-data-security-mp4',
    downloadEventTitle: 'Frontier Studio 2:02 Data Security Demo MP4 Downloaded',
  },
  full: {
    id: 'full',
    tabBadge: '5:47 · 11 CHAPTERS',
    tabTitle: 'Full-Stack Walkthrough (5:47)',
    tabMeta: '11-chapter deep dive across all 5 blueprints, calculators & MIT gates',
    kicker: 'FULL-STACK WALKTHROUGH · 5:47 · 1080P HD · 11 CHAPTERS & CAPTIONS',
    title: 'How Five Production Layers Fit Together End-to-End',
    description:
      'A chapter-by-chapter tour of how caching economics, APIM gateways, multi-region failover, sandboxed agents, and governed AI data work as one system—paired with live browser calculators and runnable MIT release gates you can reuse today.',
    poster: '/video/enterprise-ai-frontier-studio-intro-poster.png?v=6',
    mp4: '/video/enterprise-ai-frontier-studio-intro.mp4?v=6',
    mp4Filename: 'enterprise-ai-frontier-studio-intro.mp4',
    downloadLabel: 'Download 5:47 Walkthrough (MP4)',
    webm: '/video/enterprise-ai-frontier-studio-intro.webm?v=6',
    vtt: '/video/enterprise-ai-frontier-studio-intro.vtt?v=6',
    vttDefault: true,
    playLabel: 'Play Full-Stack Walkthrough (5:47)',
    playSub: '1080p HD · Voiceover + Score · Synchronized Captions',
    ariaLabel: 'Play 5:47 Full-Stack Architecture Walkthrough with sound',
    playEvent: 'frontier-video-play-walkthrough',
    playEventTitle: 'Frontier Studio 5:47 Walkthrough Played (>=3s)',
    completeEvent: 'frontier-video-complete-walkthrough',
    completeEventTitle: 'Frontier Studio 5:47 Walkthrough Completed (>=80%)',
    downloadEvent: 'frontier-video-download-walkthrough-mp4',
    downloadEventTitle: 'Frontier Studio 5:47 Walkthrough MP4 Downloaded',
  },
}

const activeFilmId = ref<FilmId>('trailer')
const activeFilm = computed(() => FILMS[activeFilmId.value])
const videoRef = ref<HTMLVideoElement | null>(null)
const sectionRef = ref<HTMLElement | null>(null)
const isMounted = ref(false)
const isMobileTouch = ref(false)
const isPlaying = ref(false)
const hasStarted = ref(false)
const mutedFallback = ref(false)
const loadError = ref(false)
const stallDiagnostics = ref('')
const trackedEvents = new Set<string>()
let stallTimer: ReturnType<typeof setTimeout> | null = null
let recoveredCurrentFilm = false
let isRecovering = false

function clearStallTimer() {
  if (stallTimer !== null) {
    clearTimeout(stallTimer)
    stallTimer = null
  }
}

function captureDiag(el: HTMLVideoElement | null) {
  if (!el) return ''
  const srcName = (el.currentSrc || el.getAttribute('src') || '').split('/').pop() || 'none'
  const errCode = el.error ? String(el.error.code) : '0'
  const dur = Number.isFinite(el.duration) ? el.duration.toFixed(1) : 'NaN'
  return `${srcName} · rs=${el.readyState} ns=${el.networkState} dur=${dur} err=${errCode}`
}

function scheduleStallCheck() {
  clearStallTimer()
  stallTimer = setTimeout(() => {
    const el = videoRef.value
    if (!el || el.paused) return
    if (el.readyState >= 2 && Number.isFinite(el.duration) && el.duration > 0) return

    if (!recoveredCurrentFilm) {
      recoveredCurrentFilm = true
      isRecovering = true
      const freshSrc = withBase(activeFilm.value.mp4)
      el.src = freshSrc
      el.load()
      el.play().catch(() => {})
      isRecovering = false
      clearStallTimer()
      stallTimer = setTimeout(() => {
        const cur = videoRef.value
        if (!cur) return
        if (cur.readyState < 2 || !Number.isFinite(cur.duration) || cur.duration <= 0) {
          stallDiagnostics.value = captureDiag(cur)
          loadError.value = true
        }
      }, 3500)
      return
    }

    stallDiagnostics.value = captureDiag(el)
    loadError.value = true
  }, 4000)
}

type GoatCounterWindow = Window & {
  goatcounter?: {
    count?: (vars?: { path?: string; title?: string; event?: boolean }) => void
  }
}

function trackVideoEvent(eventPath: string, title: string) {
  if (typeof window === 'undefined') return
  const storageKey = `efs_gc_${eventPath}`
  if (trackedEvents.has(storageKey)) return
  try {
    if (window.sessionStorage.getItem(storageKey)) {
      trackedEvents.add(storageKey)
      return
    }
  } catch {}
  const gc = (window as GoatCounterWindow).goatcounter
  if (typeof gc?.count !== 'function') return
  gc.count({ path: eventPath, title, event: true })
  trackedEvents.add(storageKey)
  try {
    window.sessionStorage.setItem(storageKey, '1')
  } catch {}
}

function ensureAudible(el: HTMLVideoElement) {
  el.muted = false
  if (el.volume === 0) el.volume = 1
}

function startPlayback(el: HTMLVideoElement) {
  loadError.value = false
  mutedFallback.value = false
  hasStarted.value = true
  ensureAudible(el)
  const p = el.play()
  if (p && typeof p.catch === 'function') {
    p.catch(() => {
      // Never re-mount the overlay over native <video controls>; retry muted if WebView blocks unmuted start.
      el.muted = true
      mutedFallback.value = true
      el.play().catch(() => {})
    })
  }
}

async function selectFilm(id: FilmId) {
  if (activeFilmId.value === id) return
  clearStallTimer()
  const el = videoRef.value
  if (el) {
    el.pause()
  }
  activeFilmId.value = id
  isPlaying.value = false
  hasStarted.value = false
  mutedFallback.value = false
  loadError.value = false
  stallDiagnostics.value = ''
  recoveredCurrentFilm = false
  await nextTick()
  // Reuse the single <video> element and call load() once Vue commits the new :src attribute.
  videoRef.value?.load()
}

function onVideoPlay() {
  isPlaying.value = true
  hasStarted.value = true
  loadError.value = false
  stallDiagnostics.value = ''
  scheduleStallCheck()
}

function onVideoPlaying() {
  clearStallTimer()
  isPlaying.value = true
  hasStarted.value = true
  loadError.value = false
  stallDiagnostics.value = ''
}

function onVideoPause() {
  if (!isRecovering) {
    clearStallTimer()
  }
  isPlaying.value = false
}

function onVideoError() {
  if (isRecovering || !videoRef.value?.getAttribute('src')) return
  clearStallTimer()
  stallDiagnostics.value = captureDiag(videoRef.value)
  loadError.value = true
  isPlaying.value = false
}

function onVolumeChange() {
  if (videoRef.value && !videoRef.value.muted) {
    mutedFallback.value = false
  }
}

function onTimeUpdate() {
  const el = videoRef.value
  if (!el) return
  const film = activeFilm.value
  if (el.currentTime > 0.05) {
    clearStallTimer()
    hasStarted.value = true
  }
  if (el.currentTime >= 3) {
    trackVideoEvent(film.playEvent, film.playEventTitle)
  }
  if (el.duration > 0 && el.currentTime / el.duration >= 0.8) {
    trackVideoEvent(film.completeEvent, film.completeEventTitle)
  }
}

function onVideoEnded() {
  isPlaying.value = false
  const film = activeFilm.value
  trackVideoEvent(film.completeEvent, film.completeEventTitle)
}

function onDownloadClick() {
  const film = activeFilm.value
  trackVideoEvent(film.downloadEvent, film.downloadEventTitle)
}

function playWithSound() {
  const el = videoRef.value
  if (!el) return
  startPlayback(el)
}

function isMobileTouchViewport() {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(hover: none), (pointer: coarse), (max-width: 768px)').matches
  )
}

async function playFromStart(id: FilmId = 'trailer') {
  if (activeFilmId.value !== id) {
    await selectFilm(id)
  }
  sectionRef.value?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  // Avoid off-screen programmatic play() on iOS/mobile touch WebViews; let native <video controls> start playback.
  if (isMobileTouchViewport()) return
  const el = videoRef.value
  if (el) startPlayback(el)
}

onMounted(() => {
  if (typeof window === 'undefined') return
  isMobileTouch.value = isMobileTouchViewport()
  const hash = window.location.hash
  if (hash === '#full-walkthrough') {
    activeFilmId.value = 'full'
  } else if (hash === '#autonomous-demo') {
    activeFilmId.value = 'autonomous'
  } else if (hash === '#data-security-demo') {
    activeFilmId.value = 'data-security'
  } else if (hash === '#trailer') {
    activeFilmId.value = 'trailer'
  }
  isMounted.value = true
  if (
    hash === '#studio-film' ||
    hash === '#trailer' ||
    hash === '#autonomous-demo' ||
    hash === '#data-security-demo' ||
    hash === '#full-walkthrough' ||
    hash === '#csa-forum-video'
  ) {
    setTimeout(() => {
      sectionRef.value?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }, 120)
  }
})

onBeforeUnmount(() => {
  clearStallTimer()
  const el = videoRef.value
  if (el) {
    el.pause()
    el.removeAttribute('src')
    el.load()
  }
})

defineExpose({ playFromStart })
</script>

<template>
  <section id="studio-film" ref="sectionRef" class="ivs-section no-print">
    <div id="trailer" aria-hidden="true"></div>
    <div id="autonomous-demo" aria-hidden="true"></div>
    <div id="data-security-demo" aria-hidden="true"></div>
    <div id="full-walkthrough" aria-hidden="true"></div>
    <div class="ms-container">
      <div class="ivs-card">
        <div class="ivs-switcher" role="tablist" aria-label="Choose overview trailer, autonomous agent demo, data security demo, or full walkthrough video">
          <button
            v-for="film in [FILMS.trailer, FILMS.autonomous, FILMS['data-security'], FILMS.full]"
            :key="film.id"
            type="button"
            role="tab"
            :aria-selected="activeFilmId === film.id"
            :class="['ivs-tab', { 'is-active': activeFilmId === film.id }]"
            @click="selectFilm(film.id)"
          >
            <span class="ivs-tab-badge">{{ film.tabBadge }}</span>
            <strong class="ivs-tab-title">{{ film.tabTitle }}</strong>
            <span class="ivs-tab-meta">{{ film.tabMeta }}</span>
          </button>
        </div>

        <div class="ivs-header">
          <div>
            <span class="ivs-kicker">
              <span class="ivs-rec-dot" aria-hidden="true"></span>
              <span>{{ activeFilm.kicker }}</span>
            </span>
            <h2 class="ivs-title">{{ activeFilm.title }}</h2>
            <p class="ivs-sub">{{ activeFilm.description }}</p>
          </div>

          <div class="ivs-actions">
            <a
              class="ms-btn ms-btn-primary ivs-dl-btn"
              :href="withBase(activeFilm.mp4)"
              :download="activeFilm.mp4Filename"
              @click="onDownloadClick"
            >
              <svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true">
                <path
                  fill="currentColor"
                  d="M8.75 1.75a.75.75 0 0 0-1.5 0v6.69L4.97 6.16a.75.75 0 0 0-1.06 1.06l3.56 3.56a.75.75 0 0 0 1.06 0l3.56-3.56a.75.75 0 1 0-1.06-1.06L8.75 8.44V1.75ZM2.5 11.75a.75.75 0 0 0-1.5 0v1.5A1.75 1.75 0 0 0 2.75 15h10.5A1.75 1.75 0 0 0 15 13.25v-1.5a.75.75 0 0 0-1.5 0v1.5a.25.25 0 0 1-.25.25H2.75a.25.25 0 0 1-.25-.25v-1.5Z"
                />
              </svg>
              <span>{{ activeFilm.downloadLabel }}</span>
            </a>
          </div>
        </div>

        <div class="ivs-player-wrap" :class="{ 'is-playing': isPlaying }">
          <video
            v-if="isMounted"
            ref="videoRef"
            class="ivs-video"
            :src="withBase(activeFilm.mp4)"
            controls
            playsinline
            preload="auto"
            :poster="withBase(activeFilm.poster)"
            @timeupdate="onTimeUpdate"
            @volumechange="onVolumeChange"
            @play="onVideoPlay"
            @playing="onVideoPlaying"
            @pause="onVideoPause"
            @ended="onVideoEnded"
            @error="onVideoError"
          >
            <track
              v-if="!isMobileTouch && activeFilm.vttDefault"
              :key="activeFilm.vtt"
              kind="captions"
              label="English (Synchronized Captions)"
              srclang="en"
              :src="withBase(activeFilm.vtt)"
              default
            />
            Your browser does not support HTML5 video.
          </video>
          <img
            v-else
            class="ivs-video"
            :src="withBase(activeFilm.poster)"
            :alt="activeFilm.title"
          />

          <button
            v-if="isMounted && !isPlaying && !hasStarted && !loadError"
            type="button"
            class="ivs-play-overlay"
            :aria-label="activeFilm.ariaLabel"
            @click="playWithSound"
          >
            <span class="ivs-play-pill">
              <span class="ivs-play-circle" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="22" height="22">
                  <path fill="currentColor" d="M8 5.14v14l11-7-11-7Z" />
                </svg>
              </span>
              <span class="ivs-play-copy">
                <strong>{{ activeFilm.playLabel }}</strong>
                <span>{{ activeFilm.playSub }}</span>
              </span>
            </span>
          </button>
        </div>

        <p v-if="mutedFallback" class="ivs-mobile-hint">
          Your mobile browser started playback muted — tap the speaker icon on the player for narration.
        </p>
        <p v-if="loadError" class="ivs-mobile-hint">
          Inline video playback stalled or was blocked by this browser.
          <a
            :href="withBase(activeFilm.mp4)"
            target="_blank"
            rel="noopener"
          >
            Open MP4 directly in your device player &nearr;
          </a>
          <span v-if="stallDiagnostics"> ({{ stallDiagnostics }})</span>
        </p>
      </div>
    </div>
  </section>
</template>
