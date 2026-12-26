import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import filmUrl from '../assets/tur/masuk.mp4'
import monitorUrl from '../assets/tur/monitor.webp'
import mobileUrl from '../assets/tur/motor.webp'
import shutterUrl from '../assets/tur/pintu.webp'
import roomUrl from '../assets/tur/ruang.webp'
import { computeCollageFrame } from '../utils/storyTimeline'
import './tour.css'
import './workshop-story.css'
import HangingSign from './HangingSign'
import BrandMark from './BrandMark'

const COLLAGE_TILES = [
  { id: 'top', cls: 'tile-top', src: '/tur/story/collage-top.webp', alt: 'Suasana garasi bengkel motor' },
  { id: 'left-tall', cls: 'tile-left-tall', src: '/tur/story/collage-left-tall.webp', alt: 'Mekanik menyetel komponen mesin' },
  { id: 'right-wide', cls: 'tile-right-wide', src: '/tur/story/collage-right-wide.webp', alt: 'Motor terawat di ruang kerja bengkel' },
  { id: 'bottom-left', cls: 'tile-bottom-left', src: '/tur/story/collage-bottom-left.webp', alt: 'Detail rangka dan mesin motor' },
  { id: 'bottom-mid', cls: 'tile-bottom-mid', src: '/tur/story/collage-bottom-mid.webp', alt: 'Pemeriksaan rem cakram dan suspensi depan' },
  { id: 'bottom-right', cls: 'tile-bottom-right', src: '/tur/story/collage-bottom-right.webp', alt: 'Detail blok mesin dan transmisi' },
  { id: 'far-left', cls: 'tile-far-left', src: '/tur/story/collage-far-left.webp', alt: 'Antrean motor di area servis' },
  { id: 'far-right', cls: 'tile-far-right', src: '/tur/story/collage-far-right.webp', alt: 'Peralatan kunci dan perkakas bengkel' },
]

const motionQuery = '(prefers-reduced-motion: no-preference)'
const desktopQuery =
  '(min-width: 1024px) and (min-height: 560px) and (prefers-reduced-motion: no-preference)'

const quickLinks = [
  ['anatomi', 'Anatomi'],
  ['cek-oli', 'Cek oli'],
  ['estimasi', 'Estimasi'],
]

const slogan = ['Motor', 'terawat.', 'Perjalanan', 'tenang.']
const BOOT_LINES = [
  ['Menghubungkan bengkel', 'OK'],
  ['Memuat anatomi motor', 'OK'],
  ['Membaca jadwal oli', 'OK'],
  ['Memuat estimasi servis', 'OK'],
  ['Sistem bengkel', 'SIAP'],
]
const TOTAL_BOOT_CHARS = BOOT_LINES.reduce(
  (sum, [text, tag]) => sum + text.length + tag.length + 1,
  0
)

const OPEN_SCROLL_Y = 16
const CLOSE_SCROLL_Y = 8
const DOLLY_START = 0.12
const DOLLY_END = 0.42
const POWER_START = 0.42
const POWER_END = 0.455
const BOOT_START = 0.455
const BOOT_TYPE_END = 0.55
const DIVE_START = 0.76
const DIVE_END = 0.95

// Exact inner glass seam measurements on src/assets/tur/monitor.webp (1920x1080)
const GLASS_W_RATIO = 807 / 1920
const GLASS_H_RATIO = 466.5 / 1080
const GLASS_CY_RATIO = -158.25 / 1080
const GLASS_SKEW_DEG = 1.3
const GLASS_SKEW_TAN = Math.tan((GLASS_SKEW_DEG * Math.PI) / 180)

// Auto-dive into full-screen slogan when scrolling down and stopping near/inside the dive transition
const AUTO_DIVE_MIN_P = 0.72
const AUTO_DIVE_MAX_P = 0.965
const AUTO_DIVE_TARGET_P = 0.975
const AUTO_DIVE_IDLE_MS = 170

const TRAIL_PHOTOS = Array.from(
  { length: 16 },
  (_, index) => `/tur/trail/${String(index + 1).padStart(2, '0')}.webp`
)
const TRAIL_MAX_CARDS = 14

const mix = (a, b, t) => a + (b - a) * t
const clamp = (v) => Math.min(1, Math.max(0, v))
const smoothstep = (v) => {
  const x = clamp(v)
  return x * x * (3 - 2 * x)
}

function renderBootLines(charCount) {
  let remaining = charCount
  return BOOT_LINES.map(([text, tag]) => {
    const count = Math.max(0, remaining)
    remaining -= text.length + 1 + tag.length
    return (
      <div className="boot-line" key={text}>
        <span>{text.slice(0, count)}</span>
        {count > text.length && <strong>{tag.slice(0, count - text.length - 1)}</strong>}
      </div>
    )
  })
}

// Position each word's origin at the centre of the entire heading, even across lines.
function alignOrigins(heading) {
  const x = heading.clientWidth / 2
  const y = heading.clientHeight / 2
  for (const word of heading.querySelectorAll('.garage-word, .slogan-word, .boot-line')) {
    word.style.transformOrigin = `${x - word.offsetLeft}px ${y - word.offsetTop}px`
  }
}

function animateWords(words, progress, exiting) {
  const duration = exiting ? 0.667 : 0.8
  const gap = exiting ? 0.083 : 0.15
  const elapsed = progress * (duration + (words.length - 1) * gap)
  words.forEach((word, index) => {
    const order = exiting ? words.length - index - 1 : index
    const phase = clamp((elapsed - order * gap) / duration)
    const amount = exiting ? phase ** 3 : phase
    const opacity = exiting ? 1 - amount : amount
    word.style.opacity = opacity
    word.style.transform = `scale(${exiting ? 1 + amount : amount})`
    word.style.filter = opacity === 1 ? 'none' : `blur(${8 * (1 - opacity)}px)`
  })
}

export default function Hero({ workshop, liveStatus }) {
  const rootRef = useRef(null)
  const videoRef = useRef(null)
  const safeRef = useRef(null)
  const trailRef = useRef(null)

  const [motion, setMotion] = useState(() => matchMedia(motionQuery).matches)
  const [desktopZoom, setDesktopZoom] = useState(() => matchMedia(desktopQuery).matches)

  const [isClosed, setClosed] = useState(true)
  const [activeSlide, setActiveSlide] = useState(0)
  const [typedChars, setTypedChars] = useState(0)
  const [showSkip, setShowSkip] = useState(false)
  const [trailHintVisible, setTrailHintVisible] = useState(true)

  const activeSlideRef = useRef(0)
  const typedCharsRef = useRef(0)
  const showSkipRef = useRef(false)
  const videoReadyRef = useRef(false)
  const trailActiveRef = useRef(false)
  const trailPreloadedRef = useRef(false)

  const scrollToProgress = useCallback((targetP) => {
    const section = rootRef.current
    if (!section || !section.firstElementChild) return
    const h = section.firstElementChild.clientHeight
    const collageDist = desktopZoom ? h * 2.4 : h * 2.0
    const sectionTop = section.getBoundingClientRect().top + window.scrollY
    const maxScroll = Math.max(1, section.offsetHeight - h - collageDist)
    window.scrollTo({
      top: Math.round(sectionTop + clamp(targetP) * maxScroll),
      behavior: 'smooth',
    })
  }, [desktopZoom])

  useEffect(() => {
    const mMotion = matchMedia(motionQuery)
    const mDesktop = matchMedia(desktopQuery)
    const onChange = () => {
      setMotion(mMotion.matches)
      setDesktopZoom(mDesktop.matches)
      activeSlideRef.current = 0
      setActiveSlide(0)
      typedCharsRef.current = 0
      setTypedChars(0)
      showSkipRef.current = false
      setShowSkip(false)
      videoReadyRef.current = false
    }
    mMotion.addEventListener('change', onChange)
    mDesktop.addEventListener('change', onChange)
    return () => {
      mMotion.removeEventListener('change', onChange)
      mDesktop.removeEventListener('change', onChange)
    }
  }, [])

  // Preload masuk.mp4 as an in-memory Blob on desktop so currentTime scrubbing is instant and never stalls
  useEffect(() => {
    if (!motion || !desktopZoom) return
    const video = videoRef.current
    if (!video) return

    const controller = new AbortController()
    let blobUrl = null
    let cancelled = false

    const markReady = () => {
      if (cancelled) return
      try {
        video.pause()
      } catch {}
      videoReadyRef.current = true
    }

    const markFailed = () => {
      videoReadyRef.current = false
    }
    video.addEventListener('error', markFailed)
    video.addEventListener('loadeddata', markReady)
    video.addEventListener('canplay', markReady)

    fetch(filmUrl, { signal: controller.signal })
      .then((res) => (res.ok ? res.blob() : Promise.reject(new Error(String(res.status)))))
      .then((blob) => {
        if (cancelled) return
        blobUrl = URL.createObjectURL(blob)
        video.src = blobUrl
        video.load()
      })
      .catch(() => {
        if (cancelled) return
        video.src = filmUrl
        video.load()
      })

    return () => {
      cancelled = true
      controller.abort()
      video.removeEventListener('error', markFailed)
      video.removeEventListener('loadeddata', markReady)
      video.removeEventListener('canplay', markReady)
      video.removeAttribute('src')
      video.load()
      if (blobUrl) URL.revokeObjectURL(blobUrl)
    }
  }, [motion, desktopZoom])

  useEffect(() => {
    if (!motion) return
    const section = rootRef.current
    if (!section) return

    let rafId = 0
    let targetP = 0
    let smoothP = 0
    let initialized = false
    let closed = window.scrollY <= OPEN_SCROLL_Y
    setClosed(closed)
    let lastFrame
    let useFilm = false
    const stage = section.firstElementChild
    let width, height, sceneWidth, sceneHeight, tourDistance, collageDistance
    let prevScrollY = window.scrollY
    let scrollingDown = false
    let snapTimer = 0
    let autoSnapping = false
    let autoSnapResetTimer = 0
    const sceneEl = section.querySelector('.tour-scene')
    const title = section.querySelector('h1')
    const heading = section.querySelector('.monitor-slogan')
    const words = heading.querySelectorAll('.slogan-word')
    const boot = section.querySelector('.monitor-boot')
    const rows = boot.querySelectorAll('.boot-line')
    const observer = new ResizeObserver(() => {
      alignOrigins(boot)
      alignOrigins(title)
      alignOrigins(heading)
    })
    observer.observe(boot)
    observer.observe(title)
    observer.observe(heading)
    for (const word of words) observer.observe(word)
    for (const word of title.querySelectorAll('.garage-word')) observer.observe(word)
    const measure = () => {
      width = stage.clientWidth
      height = stage.clientHeight
      collageDistance = desktopZoom ? height * 2.4 : height * 2.0
      tourDistance = Math.max(1, section.offsetHeight - height - collageDistance)
      sceneWidth = sceneEl?.clientWidth || Math.max(width, (height * 16) / 9)
      sceneHeight = sceneEl?.clientHeight || Math.max(height, (width * 9) / 16)
      section.style.setProperty('--stage-w', width + 'px')
      section.style.setProperty('--stage-h', height + 'px')
    }
    measure()

    const cancelAutoDive = () => {
      if (snapTimer) {
        clearTimeout(snapTimer)
        snapTimer = 0
      }
      if (autoSnapResetTimer) {
        clearTimeout(autoSnapResetTimer)
        autoSnapResetTimer = 0
      }
      autoSnapping = false
    }

    const readProgress = () => {
      const rect = section.getBoundingClientRect()
      const scrolled = -rect.top
      if (scrolled <= tourDistance) return clamp(scrolled / tourDistance)
      return 1 + clamp((scrolled - tourDistance) / collageDistance)
    }

    const applyVisuals = (progress) => {
      const p = clamp(progress)
      const collageP = clamp(progress - 1)
      section.style.setProperty('--progress', p.toFixed(4))

      const dolly = smoothstep((p - DOLLY_START) / (DOLLY_END - DOLLY_START))
      const power = smoothstep((p - POWER_START) / (POWER_END - POWER_START))
      // Keep the still-image path for this pass if loading finishes mid-approach.
      if (dolly < 0.055 || dolly === 1 || !videoReadyRef.current) useFilm = videoReadyRef.current
      const videoAlpha = useFilm ? smoothstep(dolly / 0.055) : 0
      const parkedStillAlpha = useFilm
        ? smoothstep((dolly - 0.94) / 0.06)
        : smoothstep((dolly - 0.48) / 0.16)

      const bootExit = clamp((p - 0.565) / 0.065)
      const sloganIn = clamp((p - 0.62) / 0.12)
      if (power > 0) {
        animateWords(rows, bootExit, true)
        animateWords(words, sloganIn, false)
      }

      const dive = smoothstep((p - DIVE_START) / (DIVE_END - DIVE_START))
      // Lock the carbon screen glass to the exact inner monitor bezel at every frame of dive
      // across desktop, ultrawide, tablet, and mobile viewports.
      const glassWidth = sceneWidth * GLASS_W_RATIO
      const glassHeight = sceneHeight * GLASS_H_RATIO
      const naturalY = sceneHeight * GLASS_CY_RATIO
      const navSafeTop = width < 1024 ? 72 : 84
      const offset = Math.max(naturalY, navSafeTop + glassHeight / 2 - height / 2)
      const lift = offset - naturalY
      const maxScale =
        Math.max(
          width / Math.max(1, glassWidth - glassHeight * GLASS_SKEW_TAN * 2),
          height / glassHeight
        ) * 1.04
      const scale = mix(1, maxScale, dive)
      const panelWidth = glassWidth * scale
      const panelHeight = glassHeight * scale
      const panelY = offset * (1 - dive)
      // The background is translated before scaling. Compensate so the
      // bezel stays pixel-locked behind the glass throughout the zoom.
      const ty = ((lift * dolly + offset * ((1 - dive) / scale - 1)) / sceneHeight) * 100
      // Keep exact bezel skew until all four bezel edges have left the viewport, then straighten smoothly.
      const glassSkew = GLASS_SKEW_DEG * (1 - smoothstep((dive - 0.94) / 0.06))
      section.style.setProperty('--panel-w', panelWidth.toFixed(2) + 'px')
      section.style.setProperty('--panel-h', panelHeight.toFixed(2) + 'px')
      section.style.setProperty('--panel-y', panelY.toFixed(2) + 'px')
      section.style.setProperty('--approach', useFilm ? 0 : dolly)
      section.style.setProperty('--shutter-alpha', 1 - smoothstep(dolly / 0.12))

      section.style.setProperty('--dolly', dolly.toFixed(4))
      section.style.setProperty('--video-alpha', videoAlpha.toFixed(4))
      section.style.setProperty('--parked-alpha', parkedStillAlpha.toFixed(4))
      section.style.setProperty('--power', power.toFixed(4))
      section.style.setProperty('--boot-exit', bootExit)
      section.style.setProperty('--dive', dive.toFixed(4))
      section.style.setProperty('--scene-scale', scale.toFixed(4))
      section.style.setProperty('--scene-ty', `${ty.toFixed(4)}%`)
      section.style.setProperty('--glass-skew', `${glassSkew.toFixed(3)}deg`)

      section.dataset.parked = dolly > 0.94 ? 'yes' : 'no'
      const screen = power > 0 ? 'on' : 'off'
      if (section.dataset.screen !== screen) section.dataset.screen = screen

      const sloganOut = smoothstep(collageP / 0.16)
      const cf = computeCollageFrame(collageP)
      const isCompact = width <= 900
      const collageScale = 1 + ((isCompact ? 1.48 : 2.32) - 1) * cf.zoom

      section.style.setProperty('--slogan-out', sloganOut.toFixed(4))
      section.style.setProperty('--enter', cf.enter.toFixed(4))
      section.style.setProperty('--zoom', cf.zoom.toFixed(4))
      section.style.setProperty('--collage-scale', collageScale.toFixed(4))
      section.style.setProperty('--title-out', cf.titleOut.toFixed(4))
      section.style.setProperty('--subtitle-in', cf.subtitleIn.toFixed(4))
      section.dataset.collage = collageP > 0.002 ? 'on' : 'off'

      const trailOn = dive >= 0.92 && collageP < 0.035
      if (trailActiveRef.current !== trailOn) {
        trailActiveRef.current = trailOn
        section.dataset.trail = trailOn ? 'on' : 'off'
        if (!trailOn && trailRef.current) {
          trailRef.current.replaceChildren()
        }
      }

      if (power > 0 && !trailPreloadedRef.current) {
        trailPreloadedRef.current = true
        for (const src of [
          ...TRAIL_PHOTOS,
          '/tur/story/collage-center.webp',
          ...COLLAGE_TILES.map((t) => t.src),
        ]) {
          const img = new Image()
          img.decoding = 'async'
          img.src = src
        }
      }

      // Progressive boot typing driven directly by scroll
      const bootProgress = clamp((p - BOOT_START) / (BOOT_TYPE_END - BOOT_START))
      const nextChars = Math.round(bootProgress * TOTAL_BOOT_CHARS)
      if (nextChars !== typedCharsRef.current) {
        typedCharsRef.current = nextChars
        setTypedChars(nextChars)
      }

      const nextSlide = power < 0.3 || collageP > 0.15 ? 0 : bootExit < 0.9 ? 1 : 2
      if (nextSlide !== activeSlideRef.current) {
        activeSlideRef.current = nextSlide
        setActiveSlide(nextSlide)
      }

      const nextSkip = !closed && power === 0
      if (nextSkip !== showSkipRef.current) {
        showSkipRef.current = nextSkip
        setShowSkip(nextSkip)
      }

      // Scrub masuk.mp4 with seek coalescing (scroll-world pattern)
      const video = videoRef.current
      if (
        video &&
        useFilm &&
        Number.isFinite(video.duration) &&
        video.duration > 0 &&
        dolly > 0 &&
        dolly < 0.995
      ) {
        const targetTime = dolly * Math.max(0, video.duration - 0.04)
        const deltaT = Math.abs(video.currentTime - targetTime)
        if (deltaT > 0.008) {
          if (!video.seeking) {
            try {
              video.currentTime = targetTime
            } catch {}
          }
        }
      }
    }

    const tick = (now) => {
      const dt = lastFrame == null ? 16.67 : Math.min(50, now - lastFrame)
      lastFrame = now
      rafId = 0
      const diff = targetP - smoothP
      let keepRunning = false
      if (Math.abs(diff) < 0.00035) {
        smoothP = targetP
      } else {
        smoothP += diff * (1 - Math.exp(-dt / (desktopZoom ? 90 : 65)))
        keepRunning = true
      }
      applyVisuals(smoothP)
      if (keepRunning) {
        rafId = requestAnimationFrame(tick)
      }
    }

    const kick = () => {
      if (!rafId) {
        lastFrame = null
        rafId = requestAnimationFrame(tick)
      }
    }

    const syncScroll = () => {
      // A small nudge starts the entire shutter travel, even after scrolling stops.
      // Separate thresholds prevent flicker when reversing near the top.
      const y = window.scrollY
      const deltaY = y - prevScrollY
      prevScrollY = y
      if (Math.abs(deltaY) > 0.5) scrollingDown = deltaY > 0

      if ((closed && y > OPEN_SCROLL_Y) || (!closed && y <= CLOSE_SCROLL_Y)) {
        closed = y <= CLOSE_SCROLL_Y
        setClosed(closed)
      }
      const progress = readProgress()

      // If scrolling pauses right near or partway through diving into the monitor,
      // automatically complete the dive into the full-screen slogan view.
      if (!autoSnapping && initialized) {
        if (snapTimer) clearTimeout(snapTimer)
        if (progress >= AUTO_DIVE_MIN_P && progress < AUTO_DIVE_MAX_P && (scrollingDown || progress >= 0.85)) {
          snapTimer = setTimeout(() => {
            snapTimer = 0
            const currentP = readProgress()
            if (currentP >= AUTO_DIVE_MIN_P && currentP < AUTO_DIVE_MAX_P) {
              autoSnapping = true
              scrollToProgress(AUTO_DIVE_TARGET_P)
              autoSnapResetTimer = setTimeout(() => {
                autoSnapping = false
                autoSnapResetTimer = 0
              }, 850)
            }
          }, AUTO_DIVE_IDLE_MS)
        }
      }

      if (initialized && progress === targetP) return
      targetP = progress

      if (!initialized) {
        initialized = true
        smoothP = targetP
      }

      kick()
    }

    const resize = () => {
      measure()
      syncScroll()
      kick()
    }
    const video = videoRef.current
    video?.addEventListener('error', kick)
    video?.addEventListener('seeked', kick)
    video?.addEventListener('loadeddata', kick)
    video?.addEventListener('canplay', kick)

    syncScroll()
    window.addEventListener('scroll', syncScroll, { passive: true })
    window.addEventListener('resize', resize)
    window.addEventListener('wheel', cancelAutoDive, { passive: true })
    window.addEventListener('touchstart', cancelAutoDive, { passive: true })
    window.addEventListener('keydown', cancelAutoDive, { passive: true })

    return () => {
      cancelAutoDive()
      observer.disconnect()
      cancelAnimationFrame(rafId)
      video?.removeEventListener('error', kick)
      video?.removeEventListener('seeked', kick)
      video?.removeEventListener('loadeddata', kick)
      video?.removeEventListener('canplay', kick)
      window.removeEventListener('scroll', syncScroll)
      window.removeEventListener('resize', resize)
      window.removeEventListener('wheel', cancelAutoDive)
      window.removeEventListener('touchstart', cancelAutoDive)
      window.removeEventListener('keydown', cancelAutoDive)
      section.removeAttribute('style')
      delete section.dataset.screen
      delete section.dataset.parked
      delete section.dataset.trail
      delete section.dataset.collage
      trailActiveRef.current = false
    }
  }, [motion, desktopZoom, scrollToProgress])

  // Cursor-driven workshop photo trail on the full-screen slogan view
  useEffect(() => {
    if (!motion) return
    let lastX = null
    let lastY = null
    let photoIndex = 0
    let zCounter = 1
    let spawnCount = 0

    const spawnCard = (x, y, dx, dy) => {
      const container = trailRef.current
      if (!container) return

      const card = document.createElement('figure')
      card.className = 'trail-card'
      card.style.left = `${x}px`
      card.style.top = `${y}px`
      card.style.zIndex = String(zCounter++)

      const img = document.createElement('img')
      img.src = TRAIL_PHOTOS[photoIndex % TRAIL_PHOTOS.length]
      img.alt = ''
      img.decoding = 'async'
      img.draggable = false
      card.appendChild(img)
      photoIndex += 1

      container.appendChild(card)
      while (container.childElementCount > TRAIL_MAX_CARDS) {
        container.firstElementChild?.remove()
      }

      const dist = Math.hypot(dx, dy) || 1
      const driftX = Math.max(-28, Math.min(28, (dx / dist) * 20))
      const driftY = Math.max(-22, Math.min(22, (dy / dist) * 14))

      if (card.animate) {
        const anim = card.animate(
          [
            {
              opacity: 0,
              transform: 'translate3d(-50%, -50%, 0) scale(0.84)',
            },
            {
              opacity: 1,
              transform: `translate3d(calc(-50% + ${(driftX * 0.45).toFixed(1)}px), calc(-50% + ${(driftY * 0.45).toFixed(1)}px), 0) scale(1)`,
              offset: 0.16,
            },
            {
              opacity: 0.98,
              transform: `translate3d(calc(-50% + ${(driftX * 0.78).toFixed(1)}px), calc(-50% + ${(driftY * 0.78).toFixed(1)}px), 0) scale(0.97)`,
              offset: 0.56,
            },
            {
              opacity: 0,
              transform: `translate3d(calc(-50% + ${driftX.toFixed(1)}px), calc(-50% + ${driftY.toFixed(1)}px), 0) scale(0.76)`,
            },
          ],
          {
            duration: 1450,
            easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
            fill: 'forwards',
          }
        )
        anim.onfinish = () => card.remove()
      } else {
        setTimeout(() => card.remove(), 1100)
      }

      spawnCount += 1
      if (spawnCount === 3) {
        setTrailHintVisible(false)
      }
    }

    const handlePointer = (event, forceSpawn = false) => {
      if (!trailActiveRef.current) return
      if (document.querySelector('#bjm-menu[open]')) return
      if (event.target?.closest?.('button, a, input, select, textarea, [role="dialog"]')) return

      const safe = safeRef.current
      if (!safe) return
      const rect = safe.getBoundingClientRect()
      const x = event.clientX - rect.left
      const y = event.clientY - rect.top
      if (x < 0 || y < 0 || x > rect.width || y > rect.height) return

      const threshold = event.pointerType === 'touch' ? 56 : 76
      if (!forceSpawn && lastX !== null && lastY !== null) {
        const dx = x - lastX
        const dy = y - lastY
        if (Math.hypot(dx, dy) < threshold) return
        lastX = x
        lastY = y
        spawnCard(x, y, dx, dy)
        return
      }

      const dx = lastX !== null ? x - lastX : 18
      const dy = lastY !== null ? y - lastY : -6
      lastX = x
      lastY = y
      spawnCard(x, y, dx, dy)
    }

    const onPointerMove = (e) => {
      if (e.pointerType === 'touch') return
      handlePointer(e, false)
    }

    const onPointerDown = (e) => {
      if (e.pointerType !== 'touch') return
      handlePointer(e, true)
    }

    const onPointerLeave = () => {
      lastX = null
      lastY = null
    }

    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('pointerdown', onPointerDown, { passive: true })
    document.addEventListener('pointerleave', onPointerLeave)

    return () => {
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('pointerleave', onPointerLeave)
    }
  }, [motion])

  const handleOpenDoorClick = () => scrollToProgress(DOLLY_START)

  return (
    <section
      id="beranda"
      className={`tour${motion ? ' tour-animated' : ' tour-static'}${desktopZoom ? ' tour-zoom' : ''}${!isClosed ? ' is-open' : ''}`}
      data-screen="off"
      data-parked="no"
      data-trail="off"
      data-collage="off"
      data-slide={activeSlide}
      ref={rootRef}
    >
      <div className="tour-stage">
        <div className="tour-film">
          {motion ? (
            <>
              <div className="tour-scene">
                <div className="tour-scene-zoom">
                  {/* Base open workshop still */}
                  <img
                    className="scene-bg"
                    src={roomUrl}
                    alt=""
                    aria-hidden="true"
                    fetchPriority="high"
                    decoding="async"
                  />

                  {/* Smooth scroll-scrubbed camera glide from doorway straight to the desk monitor */}
                  {desktopZoom && (
                    <video
                      ref={videoRef}
                      className="scene-dolly-video"
                      muted
                      playsInline
                      preload="auto"
                      aria-hidden="true"
                    />
                  )}
                  <img
                    className="scene-monitor-still"
                    src={monitorUrl}
                    alt=""
                    aria-hidden="true"
                    decoding="async"
                  />

                  {/* Subtle warm screen glow cast onto the desk & keyboard below the monitor */}
                  <div className="monitor-desk-glow" aria-hidden="true" />
                  {/* Tiny glowing power LED on the bottom-right black bezel */}
                  <span className="monitor-led" aria-hidden="true" />

                  {/* Zero-jitter GPU corrugated rolling shutter */}
                  <div className="shutter-mask" aria-hidden="true">
                    <div className="shutter-dim" />
                    <div className="shutter-moving">
                      <img
                        className="shutter-panel"
                        src={shutterUrl}
                        alt=""
                        fetchPriority="high"
                        decoding="async"
                      />
                      <div className="shutter-cast-shadow" />
                    </div>
                  </div>
                </div>
              </div>
              {/* Live display locked directly INSIDE the monitor's black bezel */}
              <div
                className="monitor-glass"
                role="region"
                aria-label={`Layar komputer layanan ${workshop.shortName}`}
              >
                <div className="monitor-power-flash" aria-hidden="true" />
                <div className="monitor-safe" ref={safeRef}>
                  <div className="slogan-trail" ref={trailRef} aria-hidden="true" />

                  <div className="monitor-id" inert={activeSlide !== 1}>
                    <BrandMark className="monitor-mark" />
                    <span className="monitor-status" data-open={liveStatus.isOpen} title={liveStatus.detail}>
                      {liveStatus.label}
                    </span>
                  </div>
                  <div className="monitor-boot" inert={activeSlide !== 1}>
                    {renderBootLines(typedChars)}
                  </div>
                  <h2 className="monitor-slogan" inert={activeSlide !== 2}>
                    {slogan.map((word, index) => (
                      <span key={word}>
                        <span className="slogan-word">{word}</span>
                        {index === 1 ? <br /> : ' '}
                      </span>
                    ))}
                  </h2>
                  {trailHintVisible && (
                    <p className="trail-hint" aria-hidden="true">
                      <span className="trail-hint-desktop">Gerakkan kursor untuk melihat galeri bengkel</span>
                      <span className="trail-hint-touch">Sentuh layar untuk melihat galeri bengkel</span>
                    </p>
                  )}
                </div>
              </div>

              {/* In-place collage mosaic emerging from left & right right over the fading slogan */}
              <div className="hero-collage" aria-hidden={activeSlide !== 0}>
                <div className="collage-canvas" aria-hidden="true">
                  {COLLAGE_TILES.map((tile) => (
                    <figure className={`collage-tile collage-surround ${tile.cls}`} key={tile.id}>
                      <img src={tile.src} alt={tile.alt} loading="lazy" decoding="async" />
                    </figure>
                  ))}

                  <figure className="collage-tile collage-center">
                    <img
                      src="/tur/story/collage-center.webp"
                      alt={`Ruang kerja ${workshop.brandName}`}
                      loading="lazy"
                      decoding="async"
                    />
                  </figure>
                </div>

                <div className="collage-overlay">
                  <div className="collage-title-primary">
                    <h2>{workshop.shortName}.</h2>
                  </div>
                  <div className="collage-title-secondary">
                    <h2>Servis jujur, motor prima.</h2>
                    <span className="collage-pill lg-bubble" data-liquid-glass="">
                      <span className="collage-pill-dot" aria-hidden="true" />
                      {workshop.area} · {liveStatus.label}
                    </span>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <picture>
              <source media="(max-width: 1023px)" srcSet={mobileUrl} />
              <img
                className="scene-static"
                src={roomUrl}
                alt=""
                aria-hidden="true"
                fetchPriority="high"
              />
            </picture>
          )}
        </div>

        <div className={`tour-head${motion && !isClosed ? ' is-hidden' : ''}`}>
          <p>
            {workshop.area}
            {workshop.isSampleData && '  /  Demo'}
          </p>
          <h1 aria-label={workshop.shortName}>
            <HangingSign liveStatus={liveStatus}>{workshop.shortName}</HangingSign>
          </h1>
        </div>

        {motion ? (
          <>
            <div className={`tour-foot${!isClosed ? ' is-hidden' : ''}`} inert={!isClosed}>
              <button type="button" onClick={handleOpenDoorClick}>
                <ArrowDown /> Gulir untuk buka bengkel
              </button>
              <a href="#anatomi">Lewati intro</a>
            </div>

            {showSkip && (
              <a className="skip-tour lg-bubble" data-liquid-glass="" href="#anatomi">
                Lewati intro ↓
              </a>
            )}
            <div className="track" />
          </>
        ) : (
          <div className="quick-tools">
            {quickLinks.map(([id, label]) => (
              <a className="lg-bubble" data-liquid-glass="" href={'#' + id} key={id}>
                {label}
                <ArrowUpRight />
              </a>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
