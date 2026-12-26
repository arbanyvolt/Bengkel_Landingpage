import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowUp, ArrowUpRight } from 'lucide-react'
import filmUrl from '../assets/tur/masuk.mp4'
import monitorUrl from '../assets/tur/monitor.webp'
import mobileUrl from '../assets/tur/motor.webp'
import shutterUrl from '../assets/tur/pintu.webp'
import roomUrl from '../assets/tur/ruang.webp'
import './tour.css'

const motionQuery = '(prefers-reduced-motion: no-preference)'
const desktopQuery =
  '(min-width: 1024px) and (min-height: 560px) and (prefers-reduced-motion: no-preference)'

const monitorMenu = [
  ['anatomi', 'Anatomi motor 2D', 'Kenali gejala & kerusakan komponen'],
  ['cek-oli', 'Cek jadwal ganti oli', 'Pantau status hijau, kuning, merah'],
  ['estimasi', 'Estimasi biaya servis', 'Pilih jenis motor & perkiraan durasi'],
  ['info-bengkel', 'Info & lokasi bengkel', 'Jam buka, antrean & Google Maps'],
]

const diagnosticCards = [
  ['anatomi', '01', 'Anatomi 2D', '12 titik gejala kerusakan motor'],
  ['cek-oli', '02', 'Jadwal Oli', 'Prediksi km & status pengingat'],
  ['estimasi', '03', 'Estimasi', 'Biaya & durasi servis transparan'],
]

const BOOT_LINES = [
  ['menghubungkan ruang bengkel...', 'OK'],
  ['memuat anatomi motor 2D.......', 'OK'],
  ['membaca jadwal ganti oli......', 'OK'],
  ['sistem estimasi servis........', 'SIAP'],
  ['membuka panel layanan bengkel.', ''],
]
const TOTAL_BOOT_CHARS = BOOT_LINES.reduce(
  (sum, [text, tag]) => sum + text.length + (tag ? tag.length + 1 : 0),
  0
)

const OPEN_SCROLL_Y = 16
const CLOSE_SCROLL_Y = 8
const DOLLY_START = 0.12
const DOLLY_END = 0.42
const POWER_START = 0.405
const POWER_END = 0.44
const BOOT_START = 0.41
const BOOT_TYPE_END = 0.525
const SLIDE2_IN = 0.535
const SLIDE2_SOLID = 0.565
const SLIDE3_IN = 0.665
const SLIDE3_SOLID = 0.695
const DIVE_START = 0.8
const DIVE_END = 0.95

const mix = (a, b, t) => a + (b - a) * t
const clamp = (v) => Math.min(1, Math.max(0, v))
const smoothstep = (v) => {
  const x = clamp(v)
  return x * x * (3 - 2 * x)
}

function renderBootLines(charCount) {
  let remaining = charCount
  const rows = []
  for (let i = 0; i < BOOT_LINES.length; i += 1) {
    const [text, tag] = BOOT_LINES[i]
    const full = tag ? `${text} ${tag}` : text
    if (remaining <= 0) break
    const shown = Math.min(full.length, remaining)
    remaining -= full.length
    const isCurrent = remaining <= 0 && i < BOOT_LINES.length
    const textPart = full.slice(0, Math.min(shown, text.length))
    const tagPart = shown > text.length ? full.slice(text.length, shown) : ''
    rows.push(
      <div className="crt-line" key={i}>
        <span className="crt-gt">&gt;</span> <span>{textPart}</span>
        {tagPart && <span className="crt-ok">{tagPart}</span>}
        {isCurrent && <span className="crt-cursor" aria-hidden="true" />}
      </div>
    )
  }
  if (rows.length === 0) {
    rows.push(
      <div className="crt-line" key="idle">
        <span className="crt-gt">&gt;</span> <span className="crt-cursor" aria-hidden="true" />
      </div>
    )
  }
  return rows
}

export default function Hero({ workshop, liveStatus }) {
  const rootRef = useRef(null)
  const videoRef = useRef(null)

  const [motion, setMotion] = useState(() => matchMedia(motionQuery).matches)
  const [desktopZoom, setDesktopZoom] = useState(() => matchMedia(desktopQuery).matches)

  const [isClosed, setClosed] = useState(true)
  const [activeSlide, setActiveSlide] = useState(0)
  const [typedChars, setTypedChars] = useState(0)
  const [showSkip, setShowSkip] = useState(false)

  const activeSlideRef = useRef(0)
  const typedCharsRef = useRef(0)
  const showSkipRef = useRef(false)
  const videoReadyRef = useRef(false)

  const scrollToProgress = useCallback((targetP) => {
    const section = rootRef.current
    if (!section || !section.firstElementChild) return
    const sectionTop = section.getBoundingClientRect().top + window.scrollY
    const maxScroll = Math.max(1, section.offsetHeight - section.firstElementChild.clientHeight)
    window.scrollTo({
      top: Math.round(sectionTop + clamp(targetP) * maxScroll),
      behavior: 'smooth',
    })
  }, [])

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
    let width, height, sceneHeight
    const measure = () => {
      width = stage.clientWidth
      height = stage.clientHeight
      sceneHeight = Math.max(height, (width * 9) / 16)
    }
    measure()

    const readProgress = () => {
      const rect = section.getBoundingClientRect()
      const maxScroll = Math.max(1, rect.height - section.firstElementChild.clientHeight)
      return clamp(-rect.top / maxScroll)
    }

    const applyVisuals = (p) => {
      section.style.setProperty('--progress', p.toFixed(4))

      const dolly = smoothstep((p - DOLLY_START) / (DOLLY_END - DOLLY_START))
      const power = smoothstep((p - POWER_START) / (POWER_END - POWER_START))
      // Keep the still-image path for this pass if loading finishes mid-approach.
      if (dolly < 0.055 || dolly === 1 || !videoReadyRef.current) useFilm = videoReadyRef.current
      const videoAlpha = useFilm ? smoothstep(dolly / 0.055) : 0
      const parkedStillAlpha = useFilm
        ? smoothstep((dolly - 0.94) / 0.06)
        : smoothstep((dolly - 0.48) / 0.16)

      // Crossfade between the three monitor views.
      const slide2In = smoothstep((p - SLIDE2_IN) / (SLIDE2_SOLID - SLIDE2_IN))
      const slide3In = smoothstep((p - SLIDE3_IN) / (SLIDE3_SOLID - SLIDE3_IN))
      const slide1Op = 1 - slide2In
      const slide2Op = slide2In * (1 - slide3In)
      const slide3Op = slide3In

      // Final smooth dive through the warm-white monitor screen into Section 01
      const dive = smoothstep((p - DIVE_START) / (DIVE_END - DIVE_START))
      // Match the glass in the final 16:9 frame, then grow its HTML
      // independently so that covering the viewport never crops the links.
      const reveal = desktopZoom ? 0 : smoothstep((p - 0.38) / 0.06)
      const glassWidth = sceneHeight * (16 / 9) * 0.4185
      const glassHeight = sceneHeight * 0.4287
      const offset = Math.max(-sceneHeight * 0.1468, 84 + glassHeight / 2 - height / 2)
      const lift = offset + sceneHeight * 0.1468
      const panelWidth = mix(glassWidth, width * 0.92, reveal)
      const panelHeight = mix(glassHeight, height * 0.76, reveal)
      const scale = mix(1, Math.max(width / glassWidth, height / glassHeight), dive)
      const panelY = mix(offset, Math.max(0, 80 - height * 0.12), reveal) * (1 - dive)
      // The background is translated before scaling. Compensate so the
      // bezel stays centered behind the unscaled HTML throughout the zoom.
      const ty = ((lift * dolly + offset * ((1 - dive) / scale - 1)) / sceneHeight) * 100
      const glassSkew = 1.7 * (1 - dive) * (1 - reveal)
      section.style.setProperty('--panel-w', mix(panelWidth, width, dive) + 'px')
      section.style.setProperty('--panel-h', mix(panelHeight, height, dive) + 'px')
      section.style.setProperty('--panel-y', panelY + 'px')
      section.style.setProperty('--approach', useFilm ? 0 : dolly)
      section.style.setProperty('--shutter-alpha', 1 - smoothstep(dolly / 0.12))

      section.style.setProperty('--dolly', dolly.toFixed(4))
      section.style.setProperty('--video-alpha', videoAlpha.toFixed(4))
      section.style.setProperty('--parked-alpha', parkedStillAlpha.toFixed(4))
      section.style.setProperty('--power', power.toFixed(4))
      section.style.setProperty('--slide1', slide1Op.toFixed(4))
      section.style.setProperty('--slide2', slide2Op.toFixed(4))
      section.style.setProperty('--slide3', slide3Op.toFixed(4))
      section.style.setProperty('--dive', dive.toFixed(4))
      section.style.setProperty('--scene-scale', scale.toFixed(4))
      section.style.setProperty('--scene-ty', `${ty.toFixed(4)}%`)
      section.style.setProperty('--glass-skew', `${glassSkew.toFixed(3)}deg`)

      section.dataset.parked = dolly > 0.94 ? 'yes' : 'no'
      const screen = dive > 0.15 || reveal > 0.5 ? 'on' : 'off'
      if (section.dataset.screen !== screen) section.dataset.screen = screen

      // Progressive CRT boot typing driven directly by scroll
      const bootProgress = clamp((p - BOOT_START) / (BOOT_TYPE_END - BOOT_START))
      const nextChars = Math.round(bootProgress * TOTAL_BOOT_CHARS)
      if (nextChars !== typedCharsRef.current) {
        typedCharsRef.current = nextChars
        setTypedChars(nextChars)
      }

      // Active interactive slide for focus / pointer-events gating
      let nextSlide = 0
      if (power > 0.3) {
        if (slide3Op >= 0.5) nextSlide = 3
        else if (slide2Op >= 0.5) nextSlide = 2
        else nextSlide = 1
      }
      if (nextSlide !== activeSlideRef.current) {
        activeSlideRef.current = nextSlide
        setActiveSlide(nextSlide)
      }

      const nextSkip = !closed && dive < 0.1 && (height >= 560 || power < 0.1)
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
      if ((closed && y > OPEN_SCROLL_Y) || (!closed && y <= CLOSE_SCROLL_Y)) {
        closed = y <= CLOSE_SCROLL_Y
        setClosed(closed)
      }
      const progress = readProgress()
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

    return () => {
      cancelAnimationFrame(rafId)
      video?.removeEventListener('error', kick)
      video?.removeEventListener('seeked', kick)
      video?.removeEventListener('loadeddata', kick)
      video?.removeEventListener('canplay', kick)
      window.removeEventListener('scroll', syncScroll)
      window.removeEventListener('resize', resize)
      section.removeAttribute('style')
      delete section.dataset.screen
      delete section.dataset.parked
    }
  }, [motion, desktopZoom])

  const handleOpenDoorClick = () => scrollToProgress(DOLLY_START)

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const statusLabel = liveStatus?.label || 'Buka hari ini'
  const statusDetail = liveStatus?.detail || '08.00–20.00 WIB'
  const isShopOpen = Boolean(liveStatus?.isOpen)

  return (
    <section
      id="beranda"
      className={`tour${motion ? ' tour-animated' : ' tour-static'}${desktopZoom ? ' tour-zoom' : ''}${!isClosed ? ' is-open' : ''}`}
      data-screen="off"
      data-parked="no"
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

                {/* SLIDE 1: CRT Boot Terminal (crt-dive.html style) */}
                <div className="mon-screen mon-boot" inert={activeSlide !== 1}>
                  <div className="crt-scanlines" aria-hidden="true" />
                  <div className="crt-header">
                    <span>BJM-DIAGNOSTIC OS v2.6</span>
                    <span className="crt-badge">
                      <i className={isShopOpen ? 'open' : ''} />
                      {statusLabel}
                    </span>
                  </div>
                  <div className="crt-terminal" aria-live="off">
                    {renderBootLines(typedChars)}
                  </div>
                  <div className="crt-footer">
                    <div className="mon-tabs" role="group" aria-label="Tampilan layar monitor">
                      <button
                        type="button"
                        className="is-active"
                        onClick={() => scrollToProgress(0.53)}
                      >
                        01 Boot
                      </button>
                      <button type="button" onClick={() => scrollToProgress(0.615)}>
                        02 Sistem
                      </button>
                      <button type="button" onClick={() => scrollToProgress(0.75)}>
                        03 Menu
                      </button>
                    </div>
                    <button
                      type="button"
                      className="crt-next"
                      onClick={() => scrollToProgress(0.615)}
                    >
                      Lanjut <ArrowDown />
                    </button>
                  </div>
                </div>

                {/* SLIDE 2: Phosphor Workshop Diagnostic Overview */}
                <div className="mon-screen mon-overview" inert={activeSlide !== 2}>
                  <div className="crt-scanlines" aria-hidden="true" />
                  <div className="mon-ov-top">
                    <span className="mon-ov-eyebrow">
                      {workshop.shortName} &nbsp;/&nbsp; Sistem Digital
                    </span>
                    <span className="mon-slashes" aria-hidden="true">
                      <i className="on" />
                      <i className="on" />
                      <i />
                    </span>
                  </div>

                  <div className="mon-ov-body">
                    <h2>Cek gejala motor sebelum datang ke bengkel.</h2>
                    <p className="mon-ov-sub">
                      {workshop.area} &middot; {statusLabel} &middot; {statusDetail}
                    </p>
                    <div className="mon-ov-grid">
                      {diagnosticCards.map(([id, num, title, desc]) => (
                        <a key={id} href={'#' + id} className="mon-ov-card">
                          <span className="mon-ov-num">{num}</span>
                          <strong>{title}</strong>
                          <small>{desc}</small>
                        </a>
                      ))}
                    </div>
                  </div>

                  <div className="crt-footer">
                    <div className="mon-tabs" role="group" aria-label="Tampilan layar monitor">
                      <button type="button" onClick={() => scrollToProgress(0.53)}>
                        01 Boot
                      </button>
                      <button
                        type="button"
                        className="is-active"
                        onClick={() => scrollToProgress(0.615)}
                      >
                        02 Sistem
                      </button>
                      <button type="button" onClick={() => scrollToProgress(0.75)}>
                        03 Menu
                      </button>
                    </div>
                    <button
                      type="button"
                      className="crt-next"
                      onClick={() => scrollToProgress(0.75)}
                    >
                      Buka menu <ArrowDown />
                    </button>
                  </div>
                </div>

                {/* SLIDE 3: Warm-Paper (#f5f4f0) Interactive Menu inside Bezel */}
                <div className="mon-screen mon-menu" inert={activeSlide !== 3}>
                  <div className="mon-menu-inner">
                    <div className="mon-menu-top">
                      <span className="mon-menu-eyebrow">
                        {workshop.shortName} &middot; Layanan Digital
                      </span>
                      <span className="mon-menu-pill">
                        <i className={isShopOpen ? 'open' : ''} />
                        {statusLabel}
                      </span>
                    </div>

                    <h2>Mau cek apa hari ini?</h2>

                    <nav className="mon-menu-grid" aria-label="Menu layanan utama">
                      {monitorMenu.map(([id, title, desc], i) => (
                        <a key={id} href={'#' + id} className="mon-menu-card">
                          <span className="mon-menu-card-head">
                            <span className="mon-menu-num">0{i + 1}</span>
                            <ArrowUpRight />
                          </span>
                          <strong>{title}</strong>
                          <small>{desc}</small>
                        </a>
                      ))}
                    </nav>

                    <div className="mon-menu-foot">
                      <button type="button" className="mon-back-btn" onClick={handleBackToTop}>
                        <ArrowUp /> Pintu
                      </button>
                      <div className="mon-tabs" role="group" aria-label="Tampilan layar monitor">
                        <button type="button" onClick={() => scrollToProgress(0.53)}>
                          01 Boot
                        </button>
                        <button type="button" onClick={() => scrollToProgress(0.615)}>
                          02 Sistem
                        </button>
                        <button
                          type="button"
                          className="is-active"
                          onClick={() => scrollToProgress(0.75)}
                        >
                          03 Menu
                        </button>
                      </div>
                      <a href="#anatomi" className="mon-dive-link">
                        Masuk <ArrowDown />
                      </a>
                    </div>
                  </div>
                </div>

                <div className="monitor-bezel-inner-shadow" aria-hidden="true" />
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
          <h1>{workshop.shortName}</h1>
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
              <a className="skip-tour" href="#anatomi">
                Lewati intro ↓
              </a>
            )}
            <div className="track" />
          </>
        ) : (
          <div className="quick-tools">
            {monitorMenu.slice(0, 3).map(([id, label]) => (
              <a href={'#' + id} key={id}>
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
