import Scooter from '../../components/Scooter'
import {
  RotateCcw,
  AlertTriangle,
  Wrench,
  ShieldCheck,
  Check,
  Plus,
  Gauge,
  Info,
} from 'lucide-react'
import {
  motorcycleTypes,
  anatomyHotspots,
  ANATOMY_SAFETY_DISCLAIMER,
} from '../../data/anatomy.js'
import MotorcycleSVG from './MotorcycleSVG.jsx'

const URGENCY_BADGE = {
  hijau: { label: 'Cek Rutin', cls: 'border-emerald-200 bg-emerald-50 text-emerald-800' },
  kuning: { label: 'Periksa Berkala', cls: 'border-amber-200 bg-amber-50 text-amber-800' },
  merah: { label: 'Prioritas Keselamatan', cls: 'border-red-200 bg-red-50 text-red-800' },
}

function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v))
}

export default function MotorcycleAnatomy({
  vehicleType,
  onChangeVehicleType,
  selectedPartId,
  onSelectPart,
  includePartInBrief,
  onTogglePartInBrief,
}) {
  const activeHotspot = anatomyHotspots.find((h) => h.id === selectedPartId) || null
  const vehicleMeta = activeHotspot?.byVehicleType?.[vehicleType] || null

  const displayLabel = vehicleMeta?.label || activeHotspot?.label
  const commonIssues = vehicleMeta?.commonIssues || activeHotspot?.commonIssues || []
  const replacementSigns = vehicleMeta?.replacementSigns || activeHotspot?.replacementSigns || []
  const careTips = vehicleMeta?.careTips || activeHotspot?.careTips || []
  const urgency = activeHotspot ? URGENCY_BADGE[activeHotspot.urgencyHint] || URGENCY_BADGE.kuning : null

  // Exact zoom-to-center transform with edge clamping + matching SVG visibleBounds
  let stageTransform = 'translate(0%, 0%) scale(1)'
  let visibleBounds = { minX: 0, minY: 0, maxX: 1000, maxY: 625 }
  if (activeHotspot) {
    const { x, y, scale } = activeHotspot.zoomTarget
    const minShift = 100 - 100 * scale
    const tx = clamp(50 - x * scale, minShift, 0)
    const ty = clamp(50 - y * scale, minShift, 0)
    stageTransform = `translate(${tx}%, ${ty}%) scale(${scale})`
    const minX = (-tx / (100 * scale)) * 1000
    const minY = (-ty / (100 * scale)) * 625
    const visW = 1000 / scale
    const visH = 625 / scale
    visibleBounds = { minX, minY, maxX: minX + visW, maxY: minY + visH }
  }

  return (
    <section
      id="anatomi"
      onKeyDown={(e) => {
        if (e.key === 'Escape' && activeHotspot) {
          e.preventDefault()
          onSelectPart(null)
        }
      }}
    >
      <div className="ride-track">
        <div className="anatomy-sheet">
        <Scooter />
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-[0.14em] text-[var(--color-workshop-accent)] uppercase">
              01 / Anatomi motor
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--color-workshop-ink)] sm:text-4xl">
              Bagian mana yang bermasalah?
            </h2>
            <p className="mt-3 text-base text-[var(--color-workshop-muted)]">
              Pilih jenis motor, lalu ketuk titik bernomor untuk melihat gejala dan cara merawatnya.
            </p>
          </div>

          {/* Vehicle Type Switcher */}
          <div
            className="inline-flex flex-wrap gap-1.5 rounded-2xl border border-[var(--color-workshop-line)] bg-white p-1.5"
            role="tablist"
            aria-label="Pilih tipe motor"
          >
            {motorcycleTypes.map((t) => {
              const active = t.id === vehicleType
              return (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onChangeVehicleType(t.id)}
                  className={`rounded-xl px-2.5 sm:px-3.5 py-2 text-xs font-semibold transition sm:text-sm ${
                    active
                      ? 'bg-[var(--color-workshop-steel)] text-white shadow-sm'
                      : 'text-[var(--color-workshop-muted)] hover:bg-[var(--color-workshop-bg)] hover:text-[var(--color-workshop-ink)]'
                  }`}
                >
                  {t.shortLabel}
                </button>
              )
            })}
          </div>
        </div>

        {/* Interactive Stage + Side Education Panel */}
        <div className="mt-8 grid items-start gap-6 lg:grid-cols-12">
          {/* SVG Viewport */}
          <div className="min-w-0 lg:col-span-7">
            <div className="relative overflow-hidden rounded-3xl border border-[var(--color-workshop-line)] bg-[#faf8f4] shadow-sm">
              <div className="flex items-center justify-between gap-2 border-b border-[var(--color-workshop-line)] bg-white px-3.5 py-2.5 sm:px-4">
                <span className="min-w-0 truncate text-xs font-semibold text-[var(--color-workshop-steel)]">
                  Tampak Samping ·{' '}
                  {motorcycleTypes.find((t) => t.id === vehicleType)?.label}
                </span>
                {activeHotspot ? (
                  <button
                    type="button"
                    onClick={() => onSelectPart(null)}
                    className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-[var(--color-workshop-line)] bg-[var(--color-workshop-bg)] px-2.5 py-1.5 text-xs font-semibold text-[var(--color-workshop-ink)] transition hover:border-[var(--color-workshop-accent)] hover:text-[var(--color-workshop-accent)]"
                  >
                    <RotateCcw className="h-3.5 w-3.5 shrink-0" />
                    Lihat Utuh
                  </button>
                ) : (
                  <span className="shrink-0 whitespace-nowrap text-[11px] font-medium text-[var(--color-workshop-muted)]">
                    <span className="hidden sm:inline">Klik angka 1–6 untuk zoom</span>
                    <span className="sm:hidden">Ketuk 1–6</span>
                  </span>
                )}
              </div>

              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <div
                  className="anatomy-stage h-full w-full"
                  style={{
                    transformOrigin: '0% 0%',
                    transform: stageTransform,
                  }}
                >
                  <MotorcycleSVG
                    vehicleType={vehicleType}
                    hotspots={anatomyHotspots}
                    activeId={selectedPartId}
                    onSelect={(id) => onSelectPart(id === selectedPartId ? null : id)}
                    visibleBounds={visibleBounds}
                  />
                </div>
              </div>
            </div>

            {/* Mobile-friendly quick part selector pills */}
            <div className="mt-3 flex flex-wrap gap-2">
              {anatomyHotspots.map((h, idx) => {
                const isActive = h.id === selectedPartId
                const label = h.byVehicleType?.[vehicleType]?.label || h.shortLabel
                return (
                  <button
                    key={h.id}
                    type="button"
                    onClick={() => onSelectPart(isActive ? null : h.id)}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
                      isActive
                        ? 'border-[var(--color-workshop-accent)] bg-[var(--color-workshop-accent)] text-white'
                        : 'border-[var(--color-workshop-line)] bg-white text-[var(--color-workshop-ink)] hover:border-[var(--color-workshop-steel)]/40'
                    }`}
                  >
                    <span
                      className={`inline-flex h-4 w-4 items-center justify-center rounded-full text-[10px] font-bold ${
                        isActive ? 'bg-white/25 text-white' : 'bg-[var(--color-workshop-bg)] text-[var(--color-workshop-steel)]'
                      }`}
                    >
                      {idx + 1}
                    </span>
                    {label}
                  </button>
                )
              })}
            </div>
          </div>

          {/* Education Panel (outside zoom so text stays crisp) */}
          <div className="min-w-0 rounded-3xl border border-[var(--color-workshop-line)] bg-white p-6 shadow-sm lg:col-span-5">
            {!activeHotspot ? (
              <div className="py-4">
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--color-workshop-bg)] text-[var(--color-workshop-steel)]">
                  <Wrench className="h-5 w-5" />
                </div>
                <h3 className="font-display text-2xl font-bold text-[var(--color-workshop-ink)]">
                  Pilih komponen untuk mulai mengecek
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--color-workshop-muted)]">
                  Klik titik <strong>Rem, Ban, Lampu, Oli Mesin, Penggerak,</strong> atau <strong>Aki</strong> pada gambar motor. Penjelasan kerusakan umum, tanda waktunya diganti, dan cara perawatannya akan langsung muncul di sini.
                </p>

                <div className="mt-5 space-y-2 rounded-2xl border border-[var(--color-workshop-line)] bg-[var(--color-workshop-bg)]/60 p-4 text-xs text-[var(--color-workshop-muted)]">
                  <p className="font-bold text-[var(--color-workshop-ink)]">
                    Tip untuk Pengguna Awam:
                  </p>
                  <p>
                    Bagian <strong>5. Penggerak</strong> otomatis menyesuaikan pilihan motor Anda:
                    <strong> CVT</strong> untuk Matic, <strong>Rantai & Gir</strong> untuk Bebek, serta{' '}
                    <strong>Rantai, Gir & Kopling</strong> untuk Sport.
                  </p>
                </div>
              </div>
            ) : (
              <div>
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <span className={`inline-block rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${urgency.cls}`}>
                      {urgency.label}
                    </span>
                    <h3 className="mt-2 font-display text-2xl font-bold text-[var(--color-workshop-ink)]">
                      {displayLabel}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => onSelectPart(null)}
                    className="rounded-lg p-1.5 text-xs font-medium text-[var(--color-workshop-muted)] hover:bg-[var(--color-workshop-bg)] hover:text-[var(--color-workshop-ink)]"
                  >
                    Tutup
                  </button>
                </div>

                <div className="mt-5 space-y-4 text-sm">
                  <div>
                    <h4 className="mb-1.5 flex items-center gap-1.5 text-xs font-bold tracking-wider text-[var(--color-workshop-steel)] uppercase">
                      <Wrench className="h-3.5 w-3.5" />
                      Kerusakan yang Sering Terjadi
                    </h4>
                    <ul className="space-y-1.5 text-xs leading-relaxed text-[var(--color-workshop-muted)]">
                      {commonIssues.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-workshop-accent)]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="mb-1.5 flex items-center gap-1.5 text-xs font-bold tracking-wider text-amber-800 uppercase">
                      <AlertTriangle className="h-3.5 w-3.5" />
                      Tanda Saatnya Dicek / Diganti
                    </h4>
                    <ul className="space-y-1.5 text-xs leading-relaxed text-[var(--color-workshop-muted)]">
                      {replacementSigns.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-600" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="mb-1.5 flex items-center gap-1.5 text-xs font-bold tracking-wider text-emerald-800 uppercase">
                      <ShieldCheck className="h-3.5 w-3.5" />
                      Cara Perawatan Harian
                    </h4>
                    <ul className="space-y-1.5 text-xs leading-relaxed text-[var(--color-workshop-muted)]">
                      {careTips.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-600" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Actions */}
                <div className="mt-5 flex flex-col gap-2.5 border-t border-[var(--color-workshop-line)] pt-4 sm:flex-row">
                  <button
                    type="button"
                    onClick={onTogglePartInBrief}
                    className={`inline-flex flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl px-4 py-2.5 text-xs font-semibold transition ${
                      includePartInBrief
                        ? 'bg-emerald-700 text-white hover:bg-emerald-800'
                        : 'bg-[var(--color-workshop-accent)] text-white hover:bg-[var(--color-workshop-accent-hover)]'
                    }`}
                  >
                    {includePartInBrief ? (
                      <>
                        <Check className="h-4 w-4 shrink-0" />
                        Tercatat di Brief WA
                      </>
                    ) : (
                      <>
                        <Plus className="h-4 w-4 shrink-0" />
                        Masukkan ke Brief WA
                      </>
                    )}
                  </button>
                  {activeHotspot.id === 'oli_mesin' && (
                    <a
                      href="#cek-oli"
                      className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border border-[var(--color-workshop-steel)]/25 bg-[var(--color-workshop-bg)] px-3.5 py-2.5 text-xs font-semibold text-[var(--color-workshop-steel)] hover:bg-stone-200/70"
                    >
                      <Gauge className="h-4 w-4 shrink-0" />
                      Cek Jadwal Oli
                    </a>
                  )}
                </div>
              </div>
            )}

            <div className="mt-5 flex items-start gap-2 rounded-xl border border-[var(--color-workshop-line)] bg-[var(--color-workshop-bg)]/80 p-3 text-[11px] leading-relaxed text-[var(--color-workshop-muted)]">
              <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--color-workshop-steel)]" />
              <span>{ANATOMY_SAFETY_DISCLAIMER}</span>
            </div>
          </div>
        </div>
      </div>
        </div>
      </div>
    </section>
  )
}
