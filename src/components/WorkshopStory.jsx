import { useCallback, useEffect, useRef, useState } from 'react'
import { scooterPose, TIRE_RADIUS } from '../utils/scooterPose'
import {
  clamp,
  computeXrayFrame,
  scrollProgressForChapter,
} from '../utils/storyTimeline'
import './workshop-story.css'

const motionQuery = '(prefers-reduced-motion: no-preference)'

const STORY_CHAPTERS = [
  {
    num: '01',
    short: 'Kenalan',
    tag: 'SCAN 01 · BENGKEL HARIAN',
    title: 'Bengkel dekat, mudah dipahami.',
    body: 'Berkah Jaya Motor hadir di Bancarkembar, Purwokerto Utara (dekat Stadion Unsoed & Taman Mas Kemambang) untuk servis harian motor matic, bebek, maupun sport setiap hari pukul 08.00 – 20.00 WIB.',
    points: ['Buka tiap hari 08.00–20.00 WIB', 'Matic, Bebek & Sport', 'Walk-in atau Brief WA'],
    src: '/tur/story/xray-01.webp',
    alt: 'Mekanik memeriksa mesin motor secara teliti di bengkel',
  },
  {
    num: '02',
    short: 'Diagnosa',
    tag: 'SCAN 02 · MESIN & INJEKSI',
    title: 'Spesialis injeksi, bukan tebak-tebakan.',
    body: 'Dari tune up rutin, pembersihan CVT, diagnosa & infus injeksi, reset/remap ECU, sampai turun mesin — setiap keluhan dijelaskan dengan bahasa awam agar kamu tahu persis apa yang sedang ditangani.',
    points: ['Diagnosa & Infus Injeksi', 'Servis CVT & Penggerak', 'Reset / Remap ECU'],
    src: '/tur/story/xray-02.webp',
    alt: 'Detail mesin motor yang bersih dan terawat presisi',
  },
  {
    num: '03',
    short: 'Transparan',
    tag: 'SCAN 03 · PART & BIAYA JELAS',
    title: 'Konfirmasi dulu sebelum ganti part.',
    body: 'Biaya jasa dan spare part selalu dipisah sejak awal. Komponen tambahan tidak pernah diganti tanpa persetujuanmu, dan part bekas boleh langsung dilihat atau dibawa pulang.',
    points: ['Rincian Jasa & Part Terpisah', 'Persetujuan Sebelum Ganti', 'Part Bekas Boleh Dibawa'],
    src: '/tur/story/xray-03.webp',
    alt: 'Kunci perkakas mekanik di atas blok mesin',
  },
  {
    num: '04',
    short: 'Siap Jalan',
    tag: 'SCAN 04 · CEK DARI RUMAH',
    title: 'Kenali motormu sejak dari rumah.',
    body: 'Sebelum mampir ke bengkel, kamu bisa membedah anatomi 3D motormu, cek jadwal ganti oli & perawatan berkala, hitung estimasi awal, lalu kirim ringkasan ke WhatsApp mekanik.',
    points: ['Anatomi 3D Interaktif', 'Jadwal Perawatan Berkala', 'Estimasi + Brief WhatsApp'],
    src: '/tur/story/xray-04.webp',
    alt: 'Sepeda motor bersih siap jalan kembali setelah servis',
  },
]

export default function WorkshopStory({ workshop }) {
  const sectionRef = useRef(null)
  const xrayTrackRef = useRef(null)
  const layerRefs = useRef([])
  const scannerRef = useRef(null)

  const [motion, setMotion] = useState(() => matchMedia(motionQuery).matches)
  const [activeChapter, setActiveChapter] = useState(0)
  const activeChapterRef = useRef(0)

  useEffect(() => {
    const mq = matchMedia(motionQuery)
    const onChange = () => setMotion(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  const jumpToChapter = useCallback(
    (index) => {
      const track = xrayTrackRef.current
      if (!track) return
      const h = window.innerHeight || 1
      const rideDistance = motion ? h * 1.5 : 0
      const xrayDistance = Math.max(1, track.offsetHeight - h - rideDistance)
      const top = track.getBoundingClientRect().top + window.scrollY
      const targetP = scrollProgressForChapter(index, STORY_CHAPTERS.length)
      window.scrollTo({
        top: Math.round(top + targetP * xrayDistance),
        behavior: 'smooth',
      })
    },
    [motion]
  )

  useEffect(() => {
    if (!motion) return
    const section = sectionRef.current
    const xrayTrack = xrayTrackRef.current
    if (!section || !xrayTrack) return

    const anatomy = document.getElementById('anatomi')
    const sheet = anatomy?.querySelector('.anatomy-sheet')
    const scooter = sheet?.querySelector('.ride-scooter')
    const exhaust = scooter ? scooter.querySelectorAll('.exhaust-cloud') : []

    let width = window.innerWidth
    let height = window.innerHeight
    let bikeWidth = scooter ? scooter.getBoundingClientRect().width : 0
    let xrayDistance = 1
    let rideDistance = height * 1.5
    let lastRide

    let targetXray = 0
    let smoothXray = 0
    let targetRide = 0
    let smoothRide = 0
    let initialized = false
    let rafId = 0
    let lastFrame = null

    const measure = () => {
      const stage = xrayTrack.firstElementChild
      width = stage?.clientWidth || window.innerWidth
      height = stage?.clientHeight || window.innerHeight
      bikeWidth = scooter ? scooter.getBoundingClientRect().width : 0
      lastRide = undefined
      rideDistance = height * 1.5
      xrayDistance = Math.max(1, xrayTrack.offsetHeight - height - rideDistance)
    }
    measure()

    const ride = (t) => {
      if (!sheet || !scooter) return
      if (lastRide === t) return
      lastRide = t
      const { x, radians } = scooterPose(t, width, bikeWidth)
      sheet.style.setProperty('--pull', x - width + 'px')
      scooter.style.setProperty('--spin', radians + 'rad')
      const bounce = 1.6 * Math.sin(radians * 6) + 0.8 * Math.sin(radians * 13)
      scooter.style.setProperty('--bounce', bounce + 'px')
      scooter.style.setProperty('--pitch', 0.32 * Math.sin(radians * 4) + 'deg')
      scooter.style.setProperty('--tread', ((-radians * TIRE_RADIUS) % 32) + 'px')
      exhaust.forEach((cloud, index) => {
        const age = (radians * 0.48 + index / exhaust.length) % 1
        cloud.setAttribute(
          'transform',
          `translate(${68 - age * 205} ${323 - age * age * 66 + bounce}) scale(${0.2 + age})`
        )
        cloud.style.opacity = 0.38 * (1 - age)
      })
      sheet.inert = t < 1
      sheet.dataset.riding = t > 0 && t < 1 ? 'yes' : 'no'
    }

    const applyVisuals = () => {
      const xf = computeXrayFrame(smoothXray, STORY_CHAPTERS.length)
      STORY_CHAPTERS.forEach((_, idx) => {
        const layer = layerRefs.current[idx]
        if (!layer) return
        if (idx === 0) {
          layer.style.clipPath = 'inset(0% 0% 0% 0%)'
        } else {
          const topInset = ((1 - xf.wipes[idx]) * 100).toFixed(3)
          layer.style.clipPath = `inset(${topInset}% 0% 0% 0%)`
        }
      })

      if (scannerRef.current) {
        scannerRef.current.style.setProperty('--scan-top', `${xf.scanTopPct.toFixed(3)}%`)
        scannerRef.current.style.setProperty('--beam-alpha', xf.beamIntensity.toFixed(4))
      }

      if (xf.activeChapter !== activeChapterRef.current) {
        activeChapterRef.current = xf.activeChapter
        setActiveChapter(xf.activeChapter)
      }

      ride(smoothRide)
    }

    const tick = (now) => {
      const dt = lastFrame == null ? 16.67 : Math.min(50, now - lastFrame)
      lastFrame = now
      rafId = 0

      const damp = 1 - Math.exp(-dt / 72)
      let keepRunning = false

      const step = (cur, target) => {
        const diff = target - cur
        if (Math.abs(diff) < 0.00035) return target
        keepRunning = true
        return cur + diff * damp
      }

      smoothXray = step(smoothXray, targetXray)
      smoothRide = step(smoothRide, targetRide)

      applyVisuals()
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
      const xRect = xrayTrack.getBoundingClientRect()
      const sRect = section.getBoundingClientRect()

      const nextXray = clamp(-xRect.top / xrayDistance)
      // Use the actual anchor, including fractional CSS pixels after the story transition.
      const remaining = anatomy?.getBoundingClientRect().top ?? sRect.bottom - height
      const nextRide = remaining <= 4 ? 1 : clamp(1 - remaining / rideDistance)

      if (initialized && nextXray === targetXray && nextRide === targetRide) {
        return
      }

      targetXray = nextXray
      targetRide = nextRide

      if (!initialized) {
        initialized = true
        smoothXray = targetXray
        smoothRide = targetRide
      }

      kick()
    }

    const resize = () => {
      measure()
      syncScroll()
      kick()
    }

    syncScroll()
    window.addEventListener('scroll', syncScroll, { passive: true })
    window.addEventListener('resize', resize)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', syncScroll)
      window.removeEventListener('resize', resize)
      if (sheet) {
        sheet.inert = false
        delete sheet.dataset.riding
        sheet.style.removeProperty('--pull')
      }
    }
  }, [motion])

  const current = STORY_CHAPTERS[activeChapter] || STORY_CHAPTERS[0]

  return (
    <section
      id="tentang-bengkel"
      ref={sectionRef}
      className={`story-section${motion ? ' story-animated' : ''}`}
      aria-label={`Tentang ${workshop.brandName}`}
    >
      {/* Left X-Ray Rising Scan-Line Photo Reveal + Right Narrative Text */}
      <div className="story-xray-track" ref={xrayTrackRef}>
        <div className="story-xray-stage">
          <div className="story-xray-inner">
            <div className="xray-frame-wrap">
              <div className="xray-frame" role="img" aria-label={current.alt}>
                {STORY_CHAPTERS.map((chapter, idx) => (
                  <figure
                    key={chapter.num}
                    ref={(el) => {
                      layerRefs.current[idx] = el
                    }}
                    className="xray-layer"
                    style={{
                      zIndex: idx + 1,
                      clipPath: idx === 0 ? 'inset(0% 0% 0% 0%)' : 'inset(100% 0% 0% 0%)',
                    }}
                  >
                    <img src={chapter.src} alt={chapter.alt} loading="lazy" decoding="async" />
                  </figure>
                ))}

                {/* Rising X-Ray Scan Beam */}
                <div className="xray-scanner" ref={scannerRef} aria-hidden="true">
                  <div className="xray-aura" />
                  <div className="xray-beam" />
                </div>
              </div>
            </div>

            <div className="story-copy-col">
              <p className="story-eyebrow">Tentang {workshop.shortName}</p>

              <div className="story-chapters-stack">
                {STORY_CHAPTERS.map((chapter, idx) => (
                  <article
                    key={chapter.num}
                    className={`story-chapter-card${idx === activeChapter ? ' is-active' : ''}`}
                    aria-hidden={motion && idx !== activeChapter}
                  >
                    <span className="story-chapter-index">
                      {chapter.num} / 0{STORY_CHAPTERS.length} — {chapter.short}
                    </span>
                    <h2>{chapter.title}</h2>
                    <p>{chapter.body}</p>
                    <ul className="story-points">
                      {chapter.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>

              <div className="story-rail" role="tablist" aria-label="Tahap pengenalan bengkel">
                {STORY_CHAPTERS.map((chapter, idx) => (
                  <button
                    key={chapter.num}
                    type="button"
                    className="story-rail-btn"
                    aria-current={idx === activeChapter ? 'step' : undefined}
                    onClick={() => jumpToChapter(idx)}
                  >
                    <span className="story-rail-num">{chapter.num}</span>
                    <span className="story-rail-label">{chapter.short}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
