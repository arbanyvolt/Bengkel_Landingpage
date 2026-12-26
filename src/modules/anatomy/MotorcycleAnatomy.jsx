import { useEffect, useImperativeHandle, useLayoutEffect, useMemo, useRef, useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Layers,
  List,
  MessageCircle,
  Minus,
  Plus,
  X,
} from 'lucide-react'
import Scooter from '../../components/Scooter'
import { findPart, anatomyHotspots, ANATOMY_SAFETY_DISCLAIMER } from '../../data/anatomy'
import { collection, partsForModel } from '../../data/anatomyCollection'
import './anatomy.css'

const asset = (model, width) => '/anatomy/collection/' + model.id + '-' + width + '.webp'
const stop = (e) => e.stopPropagation()

function ModelPicker({ model, onPick, onDismiss }) {
  const [manual, setManual] = useState(+model.id > 6)
  const [leaving, leave] = useState(false)
  const picked = useRef(null)
  const menu = useRef(null)
  useEffect(() => {
    menu.current.querySelector('[aria-pressed=true]')?.focus({ preventScroll: true })
    const close = (e) => {
      if (e.key === 'Escape') leave(true)
    }
    window.addEventListener('keydown', close)
    return () => window.removeEventListener('keydown', close)
  }, [])
  useEffect(() => {
    if (!leaving) return
    const timer = setTimeout(
      () => (picked.current ? onPick(picked.current) : onDismiss()),
      matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 300,
    )
    return () => clearTimeout(timer)
  }, [leaving, onDismiss, onPick])
  return (
    <div
      className="fleet-shade"
      data-exit={leaving}
      onClick={(e) => {
        stop(e)
        leave(true)
      }}
    >
      <div className="fleet" ref={menu} role="group" aria-label="Pilih motor" onClick={stop}>
        <div className="fleet-types glass">
          {['Matic', 'Manual'].map((name, i) => (
            <button key={name} aria-pressed={manual === !!i} onClick={() => setManual(!!i)}>
              {name}
            </button>
          ))}
          <button onClick={() => leave(true)} aria-label="Tutup pilihan">
            <X />
          </button>
        </div>
        <div className="fleet-models" key={Number(manual)}>
          {collection.slice(manual ? 6 : 0, manual ? 12 : 6).map((m, i) => (
            <button
              className="glass"
              key={m.id}
              aria-pressed={m.id === model.id}
              style={{ '--delay': i * 48 + 'ms' }}
              onClick={() => {
                picked.current = m
                leave(true)
              }}
            >
              <img src={asset(m, 480)} alt="" />
              <span>{m.name}</span>
              {model === m && <Check />}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

function Letters({ text }) {
  return (
    <span aria-label={text}>
      {Array.from(text, (c, i) => (
        <span
          key={i}
          aria-hidden="true"
          style={{ animationDelay: 'calc(var(--delay) + ' + (690 + i * 11) + 'ms)' }}
        >
          {c}
        </span>
      ))}
    </span>
  )
}

// The chosen edge and offset are sampled once per explanation, never per frame.
function Drop({ delay, children }) {
  const [origin] = useState(() => ({
    '--dx': (Math.random() < 0.5 ? -1 : 1) * (56 + Math.random() * 16) + 'vw',
    '--dy': (Math.random() < 0.5 ? -1 : 1) * (50 + Math.random() * 14) + 'svh',
    '--shift': (Math.random() - 0.5) * 6 + '%',
    '--delay': delay + 'ms',
  }))
  return (
    <div className="drop" style={origin}>
      <div className="glass drop-surface">{children}</div>
    </div>
  )
}

// Landmarks in the supplied 16:9 side views. Split along the steering head,
// lower fairing and swingarm while the component meshes move into view.
const seams = [
  [44, 37, 60, 58],
  [43, 35, 62, 62],
  [45, 38, 61, 60],
  [45, 38, 60, 62],
  [47, 36, 62, 60],
  [45, 37, 61, 61],
  [47, 40, 58, 63],
  [45, 36, 61, 57],
  [44, 39, 60, 54],
  [40, 36, 60, 54],
  [46, 41, 59, 55],
  [44, 40, 59, 50],
]
function Panels({ model }) {
  const [neck, front, back, base] = seams[Number(model.id) - 1]
  const joint = front + '% ' + base + '%'
  const steering = neck + '% 0,' + (front - 3) + '% 48%,' + joint
  const rear = back + '% ' + base + '%,' + (back + 8) + '% ' + (base - 8) + '%,100% ' + (base - 8) + '%'
  const outlines = [
    '0 0,' + steering + ',' + front + '% 100%,0 100%',
    steering + ',' + rear + ',100% 0',
    rear + ',100% 100%,' + back + '% 100%',
    joint + ',' + back + '% ' + base + '%,' + back + '% 100%,' + front + '% 100%',
  ]
  return (
    <div aria-hidden="true" className="orb-panels">
      {outlines.map((points, i) => (
        <picture key={i}>
          <source media="(max-width:760px)" srcSet={asset(model, 1040)} />
          <img
            alt=""
            src={asset(model, 1920)}
            loading="lazy"
            style={{ clipPath: 'polygon(' + points + ')' }}
          />
        </picture>
      ))}
    </div>
  )
}

function Workshop({ model, active, detail, zoom, choose, reset }) {
  const host = useRef(null),
    renderer = useRef(null),
    drag = useRef(null),
    current = useRef(null)
  const [status, notify] = useState('idle')
  const [near, wake] = useState(false)
  const [retry, again] = useState(0)
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          wake(true)
          observer.disconnect()
        }
      },
      { rootMargin: '320px' },
    )
    observer.observe(host.current)
    return () => observer.disconnect()
  }, [])
  useLayoutEffect(() => {
    current.current = { selected: active, detail, zoom }
    renderer.current?.set(current.current)
  }, [active, detail, zoom])
  useEffect(() => {
    if (!near) return
    let alive = true
    notify('loading')
    import('./studio.js')
      .then(({ createStudio }) => {
        if (!alive) return
        const view = createStudio(host.current, model, notify)
        renderer.current = view
        view.set(current.current)
        notify('ready')
      })
      .catch((error) => {
        if (alive) {
          console.warn('Mode 2D aktif', error)
          notify('error')
        }
      })
    return () => {
      alive = false
      renderer.current?.dispose()
      renderer.current = null
    }
  }, [model, near, retry])

  const controls = (i) => ({
    onClick: (e) => {
      stop(e)
      if (e.detail && drag.current?.moved) return
      const pointer =
        e.detail > 0 && !drag.current?.label && e.target === e.currentTarget && status === 'ready'
      const target = pointer ? renderer.current?.hit(e.clientX, e.clientY, i) : null
      if (pointer && !target) {
        reset()
        return
      }
      if (!detail) choose(i, active === i && target ? target : null)
    },
    onPointerDown: (e) => {
      if (!e.isPrimary || e.button !== 0) return
      drag.current = { x: e.clientX, y: e.clientY, moved: false, label: e.target.tagName === 'SPAN' }
      e.currentTarget.setPointerCapture(e.pointerId)
    },
    onPointerMove: (e) => {
      const d = drag.current
      if (!d || !e.currentTarget.hasPointerCapture(e.pointerId) || i !== active) return
      const dx = e.clientX - d.x,
        dy = e.clientY - d.y
      if (!d.moved && Math.hypot(dx, dy) < 4) return
      d.moved = true
      renderer.current?.turn(dx * 0.017, dy * 0.012)
      d.x = e.clientX
      d.y = e.clientY
    },
    onKeyDown: (e) => {
      if (i !== active) return
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault()
        renderer.current?.turn(e.key === 'ArrowRight' ? 0.45 : -0.45, 0)
      }
    },
  })
  function onPhoto(e) {
    if (active != null) return
    const rect = e.currentTarget.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width) * 100
    const y = ((e.clientY - rect.top) / rect.height) * 100
    // Ignore the transparent margin and floor shadow around the motorcycle.
    const ctx = document.createElement('canvas').getContext('2d')
    ctx.drawImage(
      e.currentTarget,
      (-x * e.currentTarget.naturalWidth) / 100,
      (-y * e.currentTarget.naturalHeight) / 100,
    )
    if (ctx.getImageData(0, 0, 1, 1).data[3] < 170) return
    stop(e)
    const distance = (z) => Math.hypot(((x - z.x) * 16) / 9, y - z.y)
    const nearest = model.zones.reduce((a, b) => (distance(a) < distance(b) ? a : b))
    choose(model.zones.indexOf(nearest))
  }
  const hidden = active != null
  return (
    <>
      <div className="orb-image" style={{ '--scale': model.scale, '--ground': model.baseline + '%' }}>
        <picture>
          <source media="(max-width:760px)" srcSet={asset(model, 1040)} />
          <img
            className="orb-photo"
            onClick={onPhoto}
            src={asset(model, 1920)}
            decoding="async"
            loading="lazy"
            alt={model.name}
          />
        </picture>
        <Panels model={model} />
        {model.zones.map((zone, i) => (
          <button
            className="orb-pin"
            key={i}
            style={{ left: zone.x + '%', top: zone.y + '%', '--i': i }}
            disabled={hidden}
            aria-hidden={hidden}
            aria-label={zone.name}
            onClick={(e) => {
              stop(e)
              choose(i)
            }}
          >
            <span>
              <Plus />
            </span>
          </button>
        ))}
      </div>
      <canvas className="orb-scene" key={retry} ref={host} aria-hidden="true" />
      {model.zones.map((zone, i) => (
        <button
          key={i}
          className="orb-assembly"
          disabled={!hidden || !!detail}
          aria-hidden={!hidden || !!detail}
          data-slot={i}
          aria-label={zone.name}
          aria-pressed={i === active}
          {...controls(i)}
        >
          {status !== 'ready' && (
            <img alt="" src={asset(model, 480)} style={{ objectPosition: zone.x + '% ' + zone.y + '%' }} />
          )}
          <span>{zone.name}</span>
        </button>
      ))}
      <button
        className="orb-focus"
        aria-label="Putar komponen 360 derajat"
        disabled={!detail}
        {...controls(active)}
        aria-hidden={!detail}
      >
        {status !== 'ready' && detail && <img alt={model.name} src={asset(model, 1040)} />}
      </button>
      {status === 'error' && hidden && (
        <button
          className="orb-retry glass"
          onClick={(e) => {
            stop(e)
            again((n) => n + 1)
          }}
        >
          Mode 2D · Coba 3D lagi
        </button>
      )}
    </>
  )
}

export default function MotorcycleAnatomy({
  ref,
  vehicleType,
  onSelectPart,
  selectedPartId,
  selectedMotor,
  includePartInBrief,
  onTogglePartInBrief,
}) {
  const [model, setModel] = useState(collection[0])
  const [active, setActive] = useState(null)
  const [detail, setDetail] = useState(null)
  const [zoom, setZoom] = useState(1)
  const [menu, setMenu] = useState(false)
  const [leaving, exit] = useState(false)
  const [picker, setPicker] = useState(false)
  const section = useRef(null),
    trigger = useRef(null)
  const parts = useMemo(() => partsForModel(model), [model])
  const zone = model.zones[active]
  const part = parts.find((p) => p.id === detail)
  const included = includePartInBrief && detail === selectedPartId && model.name === selectedMotor
  const [guide, setGuide] = useState(false)
  useEffect(() => {
    if (location.hash !== '#anatomi') return
    let alive = true
    document.fonts.ready.then(() => {
      if (alive && location.hash === '#anatomi') section.current.scrollIntoView({ behavior: 'instant' })
    })
    return () => {
      alive = false
    }
  }, [])
  const base = anatomyHotspots.find((h) => h.id === part?.topic)
  const info = base?.byVehicleType?.[model.type] ?? base

  function alignStage() {
    const el = section.current
    if (el && Math.abs(el.getBoundingClientRect().top) > 4) el.scrollIntoView({ behavior: 'instant' })
  }
  function choose(i, id = null) {
    if (i != null && active == null) alignStage()
    exit(false)
    setActive(i)
    setDetail(id)
    setZoom(1)
    setPicker(false)
    setGuide(false)
    if (!includePartInBrief) onSelectPart(id, model.name)
  }
  function reset() {
    if (menu) setMenu(false)
    if (active != null) exit(true)
  }
  useEffect(() => {
    if (!leaving) return
    const timer = setTimeout(
      () => {
        setActive(null)
        setDetail(null)
        setPicker(false)
        setGuide(false)
        exit(false)
      },
      matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 480,
    )
    return () => clearTimeout(timer)
  }, [leaving])
  useEffect(() => {
    if (!zone || menu) return
    function outside(e) {
      if (!section.current.contains(e.target)) exit(true)
    }
    function escape(e) {
      if (e.key !== 'Escape') return
      if (picker || guide) {
        setPicker(false)
        setGuide(false)
      } else if (detail) choose(active)
      else exit(true)
    }
    document.addEventListener('click', outside)
    document.addEventListener('keydown', escape)
    return () => {
      document.removeEventListener('click', outside)
      document.removeEventListener('keydown', escape)
    }
  })
  useImperativeHandle(ref, () => ({
    inspect(id, type = vehicleType) {
      const target = model.type === type ? model : collection.find((b) => b.type === type)
      if (!target) return false
      const item = findPart([{ parts: partsForModel(target) }], id)
      if (!item) return false
      setModel(target)
      setMenu(false)
      const i = target.zones.findIndex((z) => z.parts.includes(item.id))
      choose(i < 0 ? 0 : i, item.id)
      section.current.scrollIntoView({ behavior: 'instant' })
      return true
    },
  }))
  function pick(next) {
    setModel(next)
    choose(null)
    setMenu(false)
    trigger.current.focus({ preventScroll: true })
  }
  function step(dir) {
    const ids = zone.parts
    const order = ids.includes(detail) ? ids : parts.map((p) => p.id)
    choose(active, order[(order.indexOf(detail) + dir + order.length) % order.length])
  }
  function brief() {
    onSelectPart(detail, model.name)
    if (included || !includePartInBrief) onTogglePartInBrief()
  }
  return (
    <section id="anatomi" ref={section} aria-label="Anatomi motor">
      <div className="ride-track">
        <div className="anatomy-sheet">
          <Scooter />
          <div
            className="orb-stage"
            data-open={!!zone && !leaving}
            data-detail={!!part}
            data-leaving={leaving}
            onClick={reset}
          >
            <div className="orb-room" />
            <Workshop
              key={model.id}
              {...{
                model,
                active: leaving ? null : active,
                detail: leaving ? null : detail,
                zoom,
                choose,
                reset,
              }}
            />
            <button
              className="orb-switch glass"
              ref={trigger}
              aria-label={'Pilih motor, sekarang ' + model.name}
              aria-expanded={menu}
              onClick={(e) => {
                stop(e)
                alignStage()
                setMenu(!menu)
              }}
            >
              <Layers />
            </button>
            {menu && <ModelPicker model={model} onPick={pick} onDismiss={() => setMenu(false)} />}
            {zone && !part && (
              <div className="orb-notes" key={model.id + active} onClick={stop} aria-live="polite">
                <Drop delay={70}>
                  <small>
                    {model.name} · {model.engine}
                  </small>
                  <h2>{zone.name}</h2>
                  <p>
                    <Letters text={zone.role} />
                  </p>
                </Drop>
                <Drop delay={1380}>
                  <p>
                    <Letters text={zone.symptom} />
                  </p>
                  <div className="orb-actions">
                    <button onClick={() => choose(active, zone.parts[0])}>
                      Lihat detail <ArrowUpRight />
                    </button>
                    <button aria-label="Pasang kembali" onClick={reset}>
                      <X />
                    </button>
                  </div>
                </Drop>
              </div>
            )}
            {part && (
              <div className="orb-details" onClick={stop}>
                <div className="orb-adjust glass">
                  <button onClick={() => choose(active)} aria-label="Kembali ke empat bagian">
                    <ArrowLeft />
                  </button>
                  <button onClick={() => setZoom(Math.max(0.55, zoom - 0.2))} aria-label="Perkecil">
                    <Minus />
                  </button>
                  <button onClick={() => setZoom(Math.min(1.65, zoom + 0.2))} aria-label="Perbesar">
                    <Plus />
                  </button>
                  <button onClick={() => setPicker(true)} aria-label="Daftar semua bagian">
                    <List />
                  </button>
                </div>
                <Drop delay={0}>
                  <div className="orb-arrows">
                    <button aria-label="Bagian sebelumnya" onClick={() => step(-1)}>
                      <ChevronLeft />
                    </button>
                    <h2 aria-live="polite">{part.label}</h2>
                    <button aria-label="Bagian berikutnya" onClick={() => step(1)}>
                      <ChevronRight />
                    </button>
                  </div>
                  <p key={detail}>
                    <Letters text={part.overview} />
                  </p>
                  <div className="orb-actions">
                    {info && <button onClick={() => setGuide(true)}>Perawatan</button>}
                    <button onClick={brief} aria-pressed={included}>
                      {included ? <Check /> : <MessageCircle />}
                      {included ? 'Hapus dari WA' : 'Simpan ke WA'}
                    </button>
                    <button aria-label="Pasang kembali" onClick={reset}>
                      <X />
                    </button>
                  </div>
                  <small>Ilustrasi edukasi. Diagnosis memerlukan pemeriksaan mekanik.</small>
                </Drop>
              </div>
            )}
            {(picker || guide) && (
              <aside className="orb-overlay" onClick={reset}>
                <div className="glass" onClick={stop}>
                  <button
                    aria-label="Tutup"
                    onClick={() => {
                      setGuide(false)
                      setPicker(false)
                    }}
                  >
                    <X />
                  </button>
                  <h2>{guide ? info?.label : model.name}</h2>
                  {picker ? (
                    parts.map((p) => (
                      <button
                        key={p.id}
                        onClick={() => {
                          const i = model.zones.findIndex((z) => z.parts.includes(p.id))
                          choose(i < 0 ? active : i, p.id)
                        }}
                      >
                        {p.label}
                      </button>
                    ))
                  ) : (
                    <>
                      {[
                        ['Gejala', info?.commonIssues],
                        ['Tanda perlu diperiksa', info?.replacementSigns],
                        ['Perawatan', info?.careTips],
                      ].map(([name, lines]) => (
                        <div key={name}>
                          <h3>{name}</h3>
                          <ul>
                            {lines?.map((line) => (
                              <li key={line}>{line}</li>
                            ))}
                          </ul>
                        </div>
                      ))}
                      <p>{ANATOMY_SAFETY_DISCLAIMER}</p>
                    </>
                  )}
                </div>
              </aside>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
