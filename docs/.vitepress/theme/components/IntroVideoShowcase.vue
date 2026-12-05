<script setup lang="ts">
import { computed, nextTick, onMounted, ref } from 'vue'
import { withBase } from 'vitepress'

type FilmId = 'trailer' | 'full'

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
  webm?: string
  vtt: string
  vttDefault: boolean
  srt?: string
  srtFilename?: string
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
    tabMeta: 'Live Decision Studio UI + real pcr_lint.py CI proof + burned-in mobile captions',
    kicker: 'MEDIA TRAILER · 1:18 · 1080p HD · VOICEOVER, SCORE & MOBILE CAPTIONS',
    title: 'Enterprise AI Frontier Studio — 1:18 Overview Trailer',
    description:
      'High-pace 78-second walkthrough built for quick evaluation and sharing: 4 production cutover failure modes, live Decision Studio capture (100 RPM GPT-5.6 80% → 0% cache hit spiking 170 → 435 PTUs), real pcr_lint.py CLI output, and GitHub Action @v1.',
    poster: '/video/enterprise-ai-frontier-studio-linkedin-poster.png',
    mp4: '/video/enterprise-ai-frontier-studio-linkedin.mp4',
    mp4Filename: 'enterprise-ai-frontier-studio-linkedin.mp4',
    vtt: '/video/enterprise-ai-frontier-studio-linkedin.vtt',
    vttDefault: false,
    srt: '/video/enterprise-ai-frontier-studio-linkedin.srt',
    srtFilename: 'enterprise-ai-frontier-studio-linkedin.srt',
    playLabel: 'Play 1:18 Overview Trailer',
    playSub: '1080p HD · Live Studio Demo + Real CI Proof · Sound On',
    ariaLabel: 'Play 1:18 Enterprise AI Frontier Studio Overview Trailer with sound',
    playEvent: 'hub-video-play-trailer',
    playEventTitle: 'Overview Trailer Played (>=3s)',
    completeEvent: 'hub-video-complete-trailer',
    completeEventTitle: 'Overview Trailer Completed (>=80%)',
    downloadEvent: 'hub-video-download-linkedin-mp4',
    downloadEventTitle: 'Overview Trailer 1:18 MP4 Downloaded',
  },
  full: {
    id: 'full',
    tabBadge: '5:47 · 11 CHAPTERS',
    tabTitle: 'Full-Stack Technical Walkthrough (5:47)',
    tabMeta: 'All 5 Microsoft Foundry blueprints, 6 calculators, 7 MIT kits & 64 gates',
    kicker: 'FULL-STACK WALKTHROUGH · 5:47 · 1080p HD · 11 CHAPTERS & CAPTIONS',
    title: 'Full-Stack Architecture & Decision Studio Walkthrough',
    description:
      '5:47, 11-chapter technical walkthrough across Enterprise AI Frontier Studio—covering GPT-5.6/6/6.1 KV prefix caching and two-regime PTU economics, Multi-Backend APIM AI Gateways, Multi-Region BCP & cold-cache failover surges, 3-tier ACA microVM Agentic RAG & deterministic CI evals, Unified AI Data Strategy (Fabric IQ, Purview DSPM & Cosmos DiskANN+RRF), the 6-tool Decision Studio, and 7 MIT release gates.',
    poster: '/video/enterprise-ai-frontier-studio-intro-poster.png',
    mp4: '/video/enterprise-ai-frontier-studio-intro.mp4',
    mp4Filename: 'enterprise-ai-frontier-studio-intro.mp4',
    webm: '/video/enterprise-ai-frontier-studio-intro.webm',
    vtt: '/video/enterprise-ai-frontier-studio-intro.vtt',
    vttDefault: true,
    playLabel: 'Play Full-Stack Walkthrough (5:47)',
    playSub: '1080p HD · Voiceover + Score · Synchronized Captions',
    ariaLabel: 'Play 5:47 Full-Stack Architecture Walkthrough with sound',
    playEvent: 'hub-video-play-intro',
    playEventTitle: 'Hub Walkthrough Film Played (>=3s)',
    completeEvent: 'hub-video-complete-intro',
    completeEventTitle: 'Hub Walkthrough Film Completed (>=80%)',
    downloadEvent: 'hub-video-download-mp4',
    downloadEventTitle: 'Hub Walkthrough Film MP4 Downloaded',
  },
}

const activeFilmId = ref<FilmId>('trailer')
const activeFilm = computed(() => FILMS[activeFilmId.value])
const videoRef = ref<HTMLVideoElement | null>(null)
const sectionRef = ref<HTMLElement | null>(null)
const isPlaying = ref(false)
const hasStarted = ref(false)
const trackedEvents = new Set<string>()

type GoatCounterWindow = Window & {
  goatcounter?: {
    count?: (vars?: { path?: string; title?: string; event?: boolean }) => void
  }
}

function trackVideoEvent(eventPath: string, title: string) {
  if (typeof window === 'undefined') return
  const storageKey = `eah_gc_${eventPath}`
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

function selectFilm(id: FilmId) {
  if (activeFilmId.value === id) return
  if (videoRef.value) {
    videoRef.value.pause()
  }
  activeFilmId.value = id
  isPlaying.value = false
  hasStarted.value = false
}

function onTimeUpdate() {
  const el = videoRef.value
  if (!el) return
  const film = activeFilm.value
  if (el.currentTime > 0.05) {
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
  hasStarted.value = true
  ensureAudible(el)
  el.play().catch(() => {})
}

async function playFromStart(id: FilmId = 'trailer') {
  if (activeFilmId.value !== id) {
    selectFilm(id)
    await nextTick()
  }
  const el = videoRef.value
  if (!el) return
  hasStarted.value = true
  ensureAudible(el)
  sectionRef.value?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  el.play().catch(() => {})
}

onMounted(() => {
  if (typeof window === 'undefined') return
  const hash = window.location.hash
  if (hash === '#full-walkthrough') {
    activeFilmId.value = 'full'
  } else if (hash === '#trailer') {
    activeFilmId.value = 'trailer'
  }
  if (
    hash === '#studio-film' ||
    hash === '#trailer' ||
    hash === '#full-walkthrough' ||
    hash === '#csa-forum-video'
  ) {
    setTimeout(() => {
      sectionRef.value?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }, 120)
  }
})

defineExpose({ playFromStart })
</script>

<template>
  <section id="studio-film" ref="sectionRef" class="ivs-section no-print">
    <div id="trailer" aria-hidden="true"></div>
    <div class="ms-container">
      <div class="ivs-card">
        <div class="ivs-switcher" role="tablist" aria-label="Choose overview trailer or full walkthrough video">
          <button
            v-for="film in [FILMS.trailer, FILMS.full]"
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
              <span>{{ activeFilmId === 'trailer' ? 'Download 1:18 Trailer (MP4)' : 'Download 5:47 Walkthrough (MP4)' }}</span>
            </a>
            <a
              v-if="activeFilm.srt"
              class="ms-btn ms-btn-secondary ivs-dl-btn"
              :href="withBase(activeFilm.srt)"
              :download="activeFilm.srtFilename"
              @click="trackVideoEvent('hub-video-download-trailer-srt', 'Overview Trailer SRT Captions Downloaded')"
            >
              <span>Captions (.srt)</span>
            </a>
          </div>
        </div>

        <div class="ivs-player-wrap" :class="{ 'is-playing': isPlaying }">
          <video
            :key="activeFilm.id"
            ref="videoRef"
            class="ivs-video"
            controls
            playsinline
            preload="metadata"
            :poster="withBase(activeFilm.poster)"
            @timeupdate="onTimeUpdate"
            @play="isPlaying = true; hasStarted = true"
            @pause="isPlaying = false"
            @ended="onVideoEnded"
          >
            <source
              :src="withBase(activeFilm.mp4)"
              type='video/mp4; codecs="avc1.64002a, mp4a.40.2"'
            />
            <source
              v-if="activeFilm.webm"
              :src="withBase(activeFilm.webm)"
              type='video/webm; codecs="vp9, opus"'
            />
            <track
              kind="captions"
              label="English (Synchronized Captions)"
              srclang="en"
              :src="withBase(activeFilm.vtt)"
              :default="activeFilm.vttDefault"
            />
            Your browser does not support HTML5 video.
          </video>

          <button
            v-if="!isPlaying && !hasStarted"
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
      </div>
    </div>
  </section>
</template>
