<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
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
  playLabel: string
  playSub: string
  ariaLabel: string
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
    poster: '/video/enterprise-ai-frontier-studio-linkedin-poster.png?v=3',
    mp4: '/video/enterprise-ai-frontier-studio-linkedin.mp4?v=3',
    mp4Filename: 'enterprise-ai-frontier-studio-linkedin.mp4',
    vtt: '/video/enterprise-ai-frontier-studio-linkedin.vtt?v=3',
    vttDefault: false,
    playLabel: 'Play 1:18 Overview Trailer',
    playSub: '1080p HD · Live Studio Demo + Real CI Proof · Sound On',
    ariaLabel: 'Play 1:18 Overview Trailer with sound',
  },
  full: {
    id: 'full',
    tabBadge: '5:47 · 11 CHAPTERS',
    tabTitle: 'Full-Stack Technical Walkthrough (5:47)',
    tabMeta: '11-chapter deep dive across all 5 blueprints, calculators & MIT gates',
    kicker: 'FULL-STACK WALKTHROUGH · 5:47 · 1080P HD · 11 CHAPTERS & CAPTIONS',
    title: 'How Five Production Layers Fit Together End-to-End',
    description:
      'A chapter-by-chapter tour of how caching economics, APIM gateways, multi-region failover, sandboxed agents, and governed AI data work as one system—paired with live browser calculators and runnable MIT release gates you can reuse today.',
    poster: '/video/enterprise-ai-frontier-studio-intro-poster.png?v=3',
    mp4: '/video/enterprise-ai-frontier-studio-intro.mp4?v=3',
    mp4Filename: 'enterprise-ai-frontier-studio-intro.mp4',
    webm: '/video/enterprise-ai-frontier-studio-intro.webm?v=3',
    vtt: '/video/enterprise-ai-frontier-studio-intro.vtt?v=3',
    vttDefault: true,
    playLabel: 'Play Full-Stack Walkthrough (5:47)',
    playSub: '1080p HD · Voiceover + Score · Synchronized Captions',
    ariaLabel: 'Play 5:47 Full-Stack Architecture Walkthrough with sound',
  },
}

const activeFilmId = ref<FilmId>('trailer')
const activeFilm = computed(() => FILMS[activeFilmId.value])
const videoRef = ref<HTMLVideoElement | null>(null)
const sectionRef = ref<HTMLElement | null>(null)
const isPlaying = ref(false)
const hasStarted = ref(false)
const mutedFallback = ref(false)
const loadError = ref(false)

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

function selectFilm(id: FilmId) {
  if (activeFilmId.value === id) return
  if (videoRef.value) {
    videoRef.value.pause()
  }
  activeFilmId.value = id
  isPlaying.value = false
  hasStarted.value = false
  mutedFallback.value = false
  loadError.value = false
}

function onVolumeChange() {
  if (videoRef.value && !videoRef.value.muted) {
    mutedFallback.value = false
  }
}

function onTimeUpdate() {
  const el = videoRef.value
  if (!el) return
  if (el.currentTime > 0.05) {
    hasStarted.value = true
  }
}

function onVideoEnded() {
  isPlaying.value = false
}

function playWithSound() {
  const el = videoRef.value
  if (!el) return
  startPlayback(el)
}

function playFromStart(id: FilmId = 'trailer') {
  if (activeFilmId.value !== id) {
    selectFilm(id)
  }
  sectionRef.value?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  const el = videoRef.value
  if (el) startPlayback(el)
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
            >
              <svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true">
                <path
                  fill="currentColor"
                  d="M8.75 1.75a.75.75 0 0 0-1.5 0v6.69L4.97 6.16a.75.75 0 0 0-1.06 1.06l3.56 3.56a.75.75 0 0 0 1.06 0l3.56-3.56a.75.75 0 1 0-1.06-1.06L8.75 8.44V1.75ZM2.5 11.75a.75.75 0 0 0-1.5 0v1.5A1.75 1.75 0 0 0 2.75 15h10.5A1.75 1.75 0 0 0 15 13.25v-1.5a.75.75 0 0 0-1.5 0v1.5a.25.25 0 0 1-.25.25H2.75a.25.25 0 0 1-.25-.25v-1.5Z"
                />
              </svg>
              <span>{{ activeFilmId === 'trailer' ? 'Download 1:18 Trailer (MP4)' : 'Download 5:47 Walkthrough (MP4)' }}</span>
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
            @volumechange="onVolumeChange"
            @play="isPlaying = true; hasStarted = true; loadError = false"
            @pause="isPlaying = false"
            @ended="onVideoEnded"
            @error="loadError = true; isPlaying = false"
          >
            <source
              :src="withBase(activeFilm.mp4)"
              type="video/mp4"
            />
            <track
              :kind="activeFilm.vttDefault ? 'captions' : 'subtitles'"
              label="English (Synchronized Captions)"
              srclang="en"
              :src="withBase(activeFilm.vtt)"
              :default="activeFilm.vttDefault || undefined"
            />
            Your browser does not support HTML5 video.
          </video>

          <button
            v-if="!isPlaying && !hasStarted && !loadError"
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
          Inline video playback was blocked by this browser.
          <a
            :href="withBase(activeFilm.mp4)"
            target="_blank"
            rel="noopener"
          >
            Open MP4 directly in your device player &nearr;
          </a>
        </p>
      </div>
    </div>
  </section>
</template>
