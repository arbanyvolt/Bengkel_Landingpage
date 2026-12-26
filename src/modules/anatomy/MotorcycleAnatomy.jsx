import { useCallback, useEffect, useImperativeHandle, useLayoutEffect, useMemo, useRef, useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronRight,
  Info,
  List,
  Minus,
  Plus,
  Rotate3D,
  RotateCcw,
  X,
} from 'lucide-react'
import Scooter from '../../components/Scooter'
import {
  ANATOMY_SAFETY_DISCLAIMER,
  anatomyHotspots,
  catalogFor,
  findPart,
  mainTourFor,
  motorcycleTypes,
  referenceModels,
} from '../../data/anatomy'
import MotorcycleSVG from './MotorcycleSVG'
import { computeTourFrame, scrollProgressForStep, wordLightProgress } from './tourTimeline'
import './anatomy.css'

const fmt = (n) => String(n).padStart(2, '0')
const anchors = {
  rem: [75, 70],
  ban: [18, 76],
  lampu: [77, 39],
  oli_mesin: [48, 69],
  penggerak: [31, 60],
  aki_kelistrikan: [49, 47],
}
const maticHotspots = anatomyHotspots.map((h) => {
  const [x, y] = anchors[h.id]
  return { ...h, calloutAnchor: { x, y } }
})

function wordColor(lit) {
  if (lit <= 0.01) return 'rgba(242, 241, 237, 0.2)'
  if (lit >= 0.99) return 'rgb(242, 241, 237)'
  // Subtle warm gold glint right on the illumination frontier, settling to pure ivory
  const glow = Math.sin(lit * Math.PI)
  const r = Math.round(242 - 12 * glow)
  const g = Math.round(241 - 44 * glow)
  const b = Math.round(237 - 95 * glow)
  const alpha = 0.2 + 0.8 * lit
  return `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`
}

function applyStoryVisuals(storyNode, frame, interactiveMode, pinned) {
  if (!storyNode) return
  const words = storyNode.querySelectorAll('.story-word')

  if (interactiveMode || !pinned) {
    storyNode.style.opacity = '1'
    storyNode.style.transform = 'none'
    storyNode.style.filter = 'none'
    for (const w of words) {
      w.style.color = 'rgb(242, 241, 237)'
    }
    return
  }

  // Forge-style enter (scale up + unblur) and exit (expand + blur + fade out)
  const enter = frame.textEnter
  const exit = frame.textExit
  const opacity = Math.max(0, Math.min(1, enter * (1 - exit)))
  const scale = enter < 1 ? 0.93 + 0.07 * enter : 1 + 0.08 * exit * exit
  const blur = enter < 1 ? (1 - enter) * 7 : exit * 7.5

  storyNode.style.opacity = opacity.toFixed(4)
  storyNode.style.transform =
    Math.abs(scale - 1) < 0.001 ? 'none' : `scale(${scale.toFixed(4)})`
  storyNode.style.filter = blur < 0.05 ? 'none' : `blur(${blur.toFixed(2)}px)`

  const total = words.length
  for (let i = 0; i < total; i++) {
    const lit = wordLightProgress(i, total, frame.wordRead)
    words[i].style.color = wordColor(lit)
  }
}

function ModelView({
  type,
  groups,
  group,
  part,
  tourRef,
  studioRef,
  shadowRef,
  choose,
  inspect,
  onClickShell,
}) {
  const host = useRef(null)
  const canvas = useRef(null)
  const [status, setStatus] = useState('loading')
  const [attempt, retry] = useState(0)
  const [near, setNear] = useState(false)

  const count = group?.parts.length || 1
  const columns = count <= 3 ? count : Math.ceil(count / 2)
  const ready = status === 'ready'
  const failure = status === 'error' || status === 'lost'
  const overview = !group
  const hasPanel = group && !part

  const latest = useRef()
  useLayoutEffect(() => {
    latest.current = {
      group: group?.id,
      part: part?.id,
      ids: group?.parts.map((p) => p.id),
      columns,
      tour: tourRef.current,
      choose,
      onClickShell,
    }
    studioRef.current?.set(latest.current)
  })

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNear(true)
          observer.disconnect()
        }
      },
      { rootMargin: '600px' }
    )
    observer.observe(host.current)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!near) return
    let alive = true
    setStatus('loading')
    import('./studio.js')
      .then(({ createStudio }) => {
        if (!alive) return
        const instance = createStudio(canvas.current, type, groups, (s) => {
          if (alive) setStatus(s)
        })
        studioRef.current = instance
        instance.set(latest.current)
      })
      .catch((error) => {
        if (alive) {
          console.warn('3D tidak tersedia', error)
          setStatus('error')
        }
      })
    return () => {
      alive = false
      studioRef.current?.dispose()
      studioRef.current = null
    }
  }, [near, type, groups, attempt, studioRef])

  const control = (action) => studioRef.current?.control(action)
  function keyboard(event) {
    const cmd = {
      ArrowLeft: 'left',
      ArrowRight: 'right',
      '+': 'in',
      '=': 'in',
      '-': 'out',
      0: 'reset',
    }[event.key]
    if (cmd) {
      event.preventDefault()
      control(cmd)
    }
  }

  const grid = hasPanel && (
    <div className="part-grid" style={{ '--cols': columns }}>
      {group.parts.map((item, i) => {
        const rowStart = Math.floor(i / columns) * columns
        const n = Math.min(columns, group.parts.length - rowStart)
        return (
          <button
            key={item.id}
            type="button"
            style={{
              left: (((i % columns) + 0.5 - n / 2) / columns + 0.5) * 100 + '%',
              top: ((1 + Math.floor(i / columns)) / Math.ceil(group.parts.length / columns)) * 100 + '%',
            }}
            onClick={() => choose(group.id, item.id)}
          >
            {item.label}
          </button>
        )
      })}
    </div>
  )

  return (
    <>
      <div
        className="motor-window"
        ref={host}
        data-level={part ? 'part' : group ? 'group' : 'bike'}
        data-status={status}
      >
        {ready && overview && <div className="motor-shadow" ref={shadowRef} />}
        <canvas
          key={attempt}
          ref={canvas}
          tabIndex={ready && !hasPanel ? 0 : -1}
          onKeyDown={keyboard}
          aria-label={
            part
              ? part.label +
                ' 360°. Gunakan panah untuk memutar dan tombol plus atau minus untuk zoom.'
              : 'Model 3D ' +
                referenceModels[type] +
                '. Gulir untuk tur komponen utama, geser untuk memutar, atau klik bagian motor.'
          }
        />
        {!ready && status !== 'detail' && (
          <div className="motor-backup">
            <MotorcycleSVG
              vehicleType={type}
              hotspots={type === 'matic' ? maticHotspots : anatomyHotspots}
              currentId={part?.topic}
              onSelect={inspect}
            />
          </div>
        )}
        {ready && grid}
      </div>
      <div className="motor-tools">
        {ready ? (
          <>
            <span>
              <Rotate3D size={17} aria-hidden="true" />
              {hasPanel
                ? 'Pilih bagian untuk dilihat 360°'
                : part
                  ? 'Putar 360° · Zoom'
                  : 'Geser putar · Klik part untuk bedah'}
            </span>
            {part && (
              <>
                <button type="button" onClick={() => control('out')} aria-label="Perkecil">
                  <Minus />
                </button>
                <button type="button" onClick={() => control('in')} aria-label="Perbesar">
                  <Plus />
                </button>
              </>
            )}
            {!hasPanel && (
              <button type="button" onClick={() => control('reset')} aria-label="Atur ulang sudut">
                <RotateCcw />
              </button>
            )}
          </>
        ) : failure ? (
          <>
            <span>Mode 2D</span>
            <button type="button" onClick={() => retry((a) => a + 1)}>
              Coba 3D lagi <RotateCcw />
            </button>
          </>
        ) : (
          <span role="status">Memuat model 3D…</span>
        )}
      </div>
    </>
  )
}

export default function MotorcycleAnatomy({
  ref,
  vehicleType,
  onSelectPart,
  selectedPartId,
  includePartInBrief,
  onTogglePartInBrief,
}) {
  const section = useRef(null)
  const sheet = useRef(null)
  const directory = useRef(null)
  const details = useRef(null)
  const storyRef = useRef(null)
  const shadowRef = useRef(null)
  const railRef = useRef(null)
  const studioRef = useRef(null)

  const [type, setType] = useState(vehicleType)
  const [focus, setFocus] = useState({})
  const [tourIndex, setTourIndex] = useState(0)
  const [pinned, setPinned] = useState(true)

  const groups = useMemo(() => catalogFor(type), [type])
  const tourParts = useMemo(() => mainTourFor(type), [type])
  const all = useMemo(() => groups.flatMap((g) => g.parts), [groups])

  const group = groups.find((g) => g.id === focus.group)
  const part = group?.parts.find((p) => p.id === focus.part)
  const inspecting = Boolean(group)
  const activeTourPart = tourParts[tourIndex] || tourParts[0]

  const spanRef = useRef(0)
  const tourIndexRef = useRef(0)
  const inspectingRef = useRef(false)
  const pinnedRef = useRef(true)
  const tourPartsRef = useRef(tourParts)
  const frameRef = useRef(computeTourFrame(0, tourParts.length))
  const tourPayloadRef = useRef({
    index: 0,
    focusNodes: tourParts[0].focusNodes,
    bodyAlpha: 1,
    disperse: 0,
    focusBlend: 0,
    spinRadians: 0,
    spinProgress: 0,
  })

  tourPartsRef.current = tourParts
  inspectingRef.current = inspecting
  pinnedRef.current = pinned

  const pushTourVisuals = useCallback((frame) => {
    frameRef.current = frame
    const list = tourPartsRef.current
    const stepPart = list[frame.index] || list[0]
    const payload = {
      index: frame.index,
      focusNodes: stepPart.focusNodes,
      bodyAlpha: frame.bodyAlpha,
      disperse: frame.disperse,
      focusBlend: frame.focusBlend,
      spinRadians: frame.spinRadians,
      spinProgress: frame.spinProgress,
    }
    tourPayloadRef.current = payload

    if (studioRef.current && !inspectingRef.current) {
      studioRef.current.set({
        group: undefined,
        part: undefined,
        ids: undefined,
        columns: 1,
        tour: payload,
        choose: chooseRef.current,
        onClickShell: onClickShellRef.current,
      })
    }
    if (shadowRef.current) {
      shadowRef.current.style.opacity = String(
        Math.max(0, (1 - frame.disperse) * (0.2 + 0.8 * frame.bodyAlpha))
      )
    }
    if (railRef.current) {
      const ratio = pinnedRef.current
        ? frame.progress
        : (frame.index + 1) / Math.max(1, list.length)
      railRef.current.style.setProperty('--tour-read', ratio.toFixed(4))
    }
    applyStoryVisuals(storyRef.current, frame, inspectingRef.current, pinnedRef.current)
  }, [])

  const choose = useCallback(
    (groupId, partId) => {
      directory.current?.close()
      setFocus(groupId ? { group: groupId, part: partId } : {})
      if (!includePartInBrief) onSelectPart(partId ?? null)
    },
    [includePartInBrief, onSelectPart]
  )

  const jumpToTourStep = useCallback(
    (nextIndex, smooth = true) => {
      const count = tourPartsRef.current.length
      const clamped = ((nextIndex % count) + count) % count
      setFocus({})
      tourIndexRef.current = clamped
      setTourIndex(clamped)

      if (spanRef.current > 0 && section.current) {
        const targetProgress = scrollProgressForStep(clamped, count)
        const top = window.scrollY + section.current.getBoundingClientRect().top
        window.scrollTo({
          top: Math.round(top + targetProgress * spanRef.current),
          behavior: smooth ? 'smooth' : 'instant',
        })
      } else {
        // Reduced motion / unpinned mode: immediately display focused part with full lit text
        const steppedFrame = {
          ...computeTourFrame(scrollProgressForStep(clamped, count), count),
          index: clamped,
          bodyAlpha: 0,
          disperse: 1,
          focusBlend: 1,
          spinProgress: 0.14,
          spinRadians: 0.14 * Math.PI * 2,
          textEnter: 1,
          wordRead: 1,
          textExit: 0,
        }
        pushTourVisuals(steppedFrame)
      }
    },
    [pushTourVisuals]
  )

  const onClickShell = useCallback(() => {
    jumpToTourStep(tourIndexRef.current, true)
  }, [jumpToTourStep])

  const chooseRef = useRef(choose)
  const onClickShellRef = useRef(onClickShell)
  chooseRef.current = choose
  onClickShellRef.current = onClickShell

  // Continuous scroll-driven choreography for the 6 main motorcycle parts
  useLayoutEffect(() => {
    const node = section.current
    const panel = sheet.current
    if (!node || !panel) return

    const motion = matchMedia('(prefers-reduced-motion: no-preference)')
    let raf = 0

    function read() {
      raf = 0
      const count = tourPartsRef.current.length
      if (!spanRef.current) {
        const idx = Math.min(count - 1, tourIndexRef.current)
        const staticFrame = {
          ...computeTourFrame(scrollProgressForStep(idx, count), count),
          index: idx,
          bodyAlpha: 0,
          disperse: 1,
          focusBlend: 1,
          spinProgress: 0.14,
          spinRadians: 0.14 * Math.PI * 2,
          textEnter: 1,
          wordRead: 1,
          textExit: 0,
        }
        pushTourVisuals(staticFrame)
        return
      }

      const ratio = -node.getBoundingClientRect().top / spanRef.current
      const frame = computeTourFrame(ratio, count)
      if (frame.index !== tourIndexRef.current) {
        tourIndexRef.current = frame.index
        setTourIndex(frame.index)
      }
      pushTourVisuals(frame)
    }

    function measure() {
      const count = tourPartsRef.current.length
      const canPin = motion.matches && panel.clientHeight <= window.innerHeight + 2
      const nextSpan = canPin ? Math.round(count * window.innerHeight * 1.15) : 0
      spanRef.current = nextSpan
      pinnedRef.current = canPin
      setPinned(canPin)
      node.style.setProperty('--reading-distance', nextSpan + 'px')
      read()
    }

    function onScroll() {
      if (!raf) raf = requestAnimationFrame(read)
    }

    const size = new ResizeObserver(measure)
    size.observe(panel)
    measure()
    motion.addEventListener('change', measure)
    window.addEventListener('resize', measure)
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => {
      size.disconnect()
      cancelAnimationFrame(raf)
      motion.removeEventListener('change', measure)
      window.removeEventListener('resize', measure)
      window.removeEventListener('scroll', onScroll)
    }
  }, [pushTourVisuals])

  // Re-apply focusNodes and word lighting immediately after chapter swaps or vehicle type changes
  useLayoutEffect(() => {
    const stepPart = tourParts[frameRef.current.index] || tourParts[0]
    tourPayloadRef.current = {
      ...tourPayloadRef.current,
      focusNodes: stepPart.focusNodes,
    }
    applyStoryVisuals(storyRef.current, frameRef.current, inspecting, pinned)
  }, [tourIndex, type, inspecting, pinned, group, part, tourParts])

  function changeType(id) {
    if (type === id) return
    setType(id)
    setFocus({})
  }

  function inspect(id, target = type) {
    const found = findPart(catalogFor(target), id)
    if (!found) return false
    setType(target)
    choose(found.group, found.id)
    return true
  }

  useImperativeHandle(ref, () => ({
    inspect(id, target = vehicleType) {
      if (!inspect(id, target)) return false
      section.current.scrollIntoView({ behavior: 'instant' })
      return true
    },
  }))

  function back() {
    if (part) choose(group.id)
    else choose()
  }

  const items = part ? all : groups
  const current = part || group
  const inspectIndex = items.indexOf(current)

  function stepInspect(dir) {
    const next = items[(inspectIndex + dir + items.length) % items.length]
    if (part) choose(next.group, next.id)
    else choose(next.id)
  }

  // Details drawer works both for individual 360° parts AND for the 6 main tour parts
  const drawerPart = part || activeTourPart
  const drawerTopicId = part ? part.topic : activeTourPart.topic
  const drawerTopic = anatomyHotspots.find((h) => h.id === drawerTopicId)
  const drawerGuide = part
    ? drawerTopic?.byVehicleType?.[type] ?? drawerTopic
    : activeTourPart.guide ?? drawerTopic?.byVehicleType?.[type] ?? drawerTopic
  const briefTargetId = part
    ? part.id
    : activeTourPart.topic || groups.find((g) => g.id === activeTourPart.group)?.parts[0]?.id
  const added = Boolean(briefTargetId && includePartInBrief && briefTargetId === selectedPartId)

  function toggleBrief() {
    if (!briefTargetId) return
    onSelectPart(briefTargetId)
    if (added || !includePartInBrief) onTogglePartInBrief()
  }

  const displayTitle = current?.label || activeTourPart.label
  const displayDescription = current?.overview || activeTourPart.overview
  const descriptionWords = useMemo(() => displayDescription.split(/\s+/), [displayDescription])

  return (
    <section
      id="anatomi"
      ref={section}
      aria-label="Anatomi motor"
      onKeyDown={(e) => {
        if (e.key === 'Escape' && current && !directory.current.open && !details.current.open) {
          back()
        }
      }}
    >
      <div className="ride-track">
        <div className="anatomy-sheet" ref={sheet}>
          <Scooter />
          <div className="inspection">
            <div className="inspection-layout">
              <div className="motor-plate">
                <div className="motor-top">
                  <div role="group" aria-label="Jenis motor contoh">
                    {motorcycleTypes.map((t) => (
                      <button
                        key={t.id}
                        type="button"
                        aria-pressed={t.id === type}
                        onClick={() => changeType(t.id)}
                      >
                        {t.shortLabel}
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    className="motor-list"
                    onClick={() => directory.current.showModal()}
                  >
                    <List aria-hidden="true" /> Daftar<span> bagian</span>
                  </button>
                </div>

                <ModelView
                  key={type}
                  type={type}
                  groups={groups}
                  group={group}
                  part={part}
                  tourRef={tourPayloadRef}
                  studioRef={studioRef}
                  shadowRef={shadowRef}
                  choose={choose}
                  inspect={inspect}
                  onClickShell={onClickShell}
                />
              </div>

              <div className="inspection-copy">
                <div className="motor-path">
                  {current ? (
                    <button type="button" onClick={back}>
                      <ArrowLeft aria-hidden="true" /> {part ? group.label : 'Kembali ke tur'}
                    </button>
                  ) : (
                    <span>
                      {fmt(tourIndex + 1)} / {fmt(tourParts.length)} · {activeTourPart.subtitle}
                    </span>
                  )}
                  <span>
                    {current
                      ? fmt(inspectIndex + 1) + ' / ' + fmt(items.length)
                      : referenceModels[type]}
                  </span>
                </div>

                <div
                  aria-live="polite"
                  className="inspection-story"
                  ref={storyRef}
                  key={current ? current.id : `tour-${type}-${tourIndex}`}
                >
                  <h2 data-long={displayTitle.length > 12}>{displayTitle}</h2>
                  <p className="story-copy">
                    {descriptionWords.map((word, idx) => (
                      <span key={idx}>
                        <span className="story-word">{word}</span>
                        {idx < descriptionWords.length - 1 ? ' ' : ''}
                      </span>
                    ))}
                  </p>
                </div>

                <div className="inspection-controls">
                  <div className="motor-actions">
                    {!current ? (
                      <>
                        <button
                          type="button"
                          className="motor-main"
                          onClick={() => choose(activeTourPart.group)}
                        >
                          {activeTourPart.ctaLabel}
                          <ArrowUpRight aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          className="motor-ghost"
                          onClick={() => details.current.showModal()}
                          aria-label={`Info dan gejala ${activeTourPart.label}`}
                        >
                          <Info aria-hidden="true" />
                          <span>Gejala</span>
                        </button>
                        <button
                          type="button"
                          aria-label="Komponen utama sebelumnya"
                          onClick={() => jumpToTourStep(tourIndex - 1)}
                        >
                          <ArrowLeft aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          aria-label="Komponen utama berikutnya"
                          onClick={() => jumpToTourStep(tourIndex + 1)}
                        >
                          <ArrowRight aria-hidden="true" />
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          type="button"
                          className="motor-main"
                          onClick={() =>
                            part
                              ? details.current.showModal()
                              : choose(group.id, group.parts[0].id)
                          }
                        >
                          {part ? 'Info & konsultasi' : 'Lihat bagian'}{' '}
                          <ArrowUpRight aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          aria-label="Komponen sebelumnya"
                          onClick={() => stepInspect(-1)}
                        >
                          <ArrowLeft aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          aria-label="Komponen berikutnya"
                          onClick={() => stepInspect(1)}
                        >
                          <ArrowRight aria-hidden="true" />
                        </button>
                      </>
                    )}
                  </div>

                  {!current && (
                    <div className="tour-steps" role="tablist" aria-label="Urutan komponen utama">
                      {tourParts.map((stepItem, i) => (
                        <button
                          key={stepItem.id}
                          type="button"
                          role="tab"
                          aria-selected={i === tourIndex}
                          onClick={() => jumpToTourStep(i)}
                        >
                          <span className="tour-step-num">{fmt(i + 1)}</span>
                          <span className="tour-step-label">{stepItem.label}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="inspection-foot">
              <span>{ANATOMY_SAFETY_DISCLAIMER}</span>
              <a href="#cek-oli">Perawatan ↓</a>
            </div>
            <div className="tour-rail" ref={railRef} aria-hidden="true" />
          </div>

          <dialog className="inspection-details" ref={directory} aria-labelledby="part-list">
            <button
              type="button"
              className="inspection-close"
              aria-label="Tutup daftar"
              onClick={() => directory.current.close()}
            >
              <X aria-hidden="true" />
            </button>
            <small>
              {referenceModels[type]} · {all.length} bagian
            </small>
            <h3 id="part-list">Daftar komponen</h3>
            {groups.map((g) => (
              <div className="motor-group" key={g.id}>
                <button type="button" onClick={() => choose(g.id)}>
                  {g.label} <ChevronRight aria-hidden="true" />
                </button>
                <div>
                  {g.parts.map((item) => (
                    <button
                      type="button"
                      key={item.id}
                      aria-pressed={item.id === part?.id}
                      onClick={() => choose(g.id, item.id)}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </dialog>

          <dialog className="inspection-details" ref={details} aria-labelledby="part-name">
            <button
              type="button"
              className="inspection-close"
              aria-label="Tutup penjelasan"
              onClick={() => details.current.close()}
            >
              <X aria-hidden="true" />
            </button>
            {drawerPart && (
              <>
                <small>
                  {referenceModels[type]} / {part ? group.label : activeTourPart.subtitle}
                </small>
                <h3 id="part-name">{drawerPart.label}</h3>
                <p>{drawerPart.overview}</p>
                {drawerGuide && (
                  <>
                    <small>Gejala & perawatan · {drawerGuide.label}</small>
                    {[
                      ['Masalah umum', drawerGuide.commonIssues],
                      ['Tanda perlu diperiksa', drawerGuide.replacementSigns],
                      ['Cara merawat', drawerGuide.careTips],
                    ].map(([label, lines]) => (
                      <div key={label}>
                        <h4>{label}</h4>
                        <ul>
                          {lines.map((line) => (
                            <li key={line}>{line}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </>
                )}
                <p>{ANATOMY_SAFETY_DISCLAIMER}</p>
                <button
                  type="button"
                  className="motor-main"
                  aria-pressed={!!added}
                  onClick={toggleBrief}
                >
                  {added ? (
                    <>
                      <Check aria-hidden="true" /> Hapus dari brief WA
                    </>
                  ) : includePartInBrief ? (
                    'Ganti komponen di brief WA'
                  ) : (
                    'Masukkan ke brief WA'
                  )}
                </button>
                {drawerTopicId === 'oli_mesin' && (
                  <a href="#cek-oli" onClick={() => details.current.close()}>
                    Cek jadwal oli ↓
                  </a>
                )}
              </>
            )}
          </dialog>
        </div>
      </div>
    </section>
  )
}
