import { useEffect, useMemo, useRef, useState } from 'react'
import {
  CalendarPlus,
  Check,
  Plus,
  CheckCircle2,
  AlertTriangle,
  AlertOctagon,
  Info,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react'
import { oilSchedules, usagePresetOptions } from '../../data/oilSchedule.js'
import { getMaintenanceSlides } from '../../data/maintenanceSchedule.js'
import { calculateOilStatus, calculateComponentStatus } from '../../utils/oilCalculator.js'
import { downloadOilReminderICS } from '../../utils/icsGenerator.js'

const STORAGE_KEY = 'bengkel_oil_draft_v1'
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/

function defaultDateAgo(daysAgo = 45) {
  const d = new Date()
  d.setDate(d.getDate() - daysAgo)
  try {
    return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Jakarta' }).format(d)
  } catch {
    const year = d.getFullYear()
    const month = String(d.getMonth() + 1).padStart(2, '0')
    const day = String(d.getDate()).padStart(2, '0')
    return `${year}-${month}-${day}`
  }
}

function updateBoundedInput(raw, max, setRaw, setVal) {
  if (raw === '') {
    setRaw('')
    return
  }
  const digits = raw.replace(/\D/g, '')
  if (digits === '') {
    setRaw('')
    return
  }
  const n = Number(digits)
  if (n > max) {
    setRaw(String(max))
    setVal(max)
  } else if (n >= 1) {
    setRaw(digits)
    setVal(n)
  } else {
    setRaw(digits)
  }
}

function commitBoundedInput(raw, min, max, setRaw, setVal) {
  const clamped = Math.min(max, Math.max(min, Number(raw) || min))
  setVal(clamped)
  setRaw(String(clamped))
}

function handleNumericKeyDown(e, commitFn) {
  if (['e', 'E', '+', '-', '.'].includes(e.key)) {
    e.preventDefault()
    return
  }
  if (e.key === 'Enter') {
    commitFn()
    e.currentTarget.blur()
  }
}

function loadDraft() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw)
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return null
    const draft = {}
    if (parsed.vehicleType === 'matic' || parsed.vehicleType === 'bebek' || parsed.vehicleType === 'sport') {
      draft.vehicleType = parsed.vehicleType
    }
    if (typeof parsed.modelId === 'string' && parsed.modelId.trim()) {
      draft.modelId = parsed.modelId.trim()
    }
    if (typeof parsed.customModelName === 'string') {
      draft.customModelName = parsed.customModelName.trim().slice(0, 60)
    }
    if (typeof parsed.lastChangeDate === 'string' && DATE_RE.test(parsed.lastChangeDate)) {
      draft.lastChangeDate = parsed.lastChangeDate
    }
    if (parsed.datesByComponent && typeof parsed.datesByComponent === 'object' && !Array.isArray(parsed.datesByComponent)) {
      const cleanMap = {}
      for (const [key, val] of Object.entries(parsed.datesByComponent)) {
        if (typeof val === 'string' && DATE_RE.test(val) && key !== '__proto__' && key !== 'constructor') {
          cleanMap[key] = val
        }
      }
      draft.datesByComponent = cleanMap
    }
    if (parsed.usageMode === 'daily' || parsed.usageMode === 'weekly') {
      draft.usageMode = parsed.usageMode
    }
    if (Number.isFinite(Number(parsed.dailyKm))) {
      draft.dailyKm = Math.min(300, Math.max(1, Number(parsed.dailyKm)))
    }
    if (Number.isFinite(Number(parsed.weeklyTrips))) {
      draft.weeklyTrips = Math.min(30, Math.max(1, Number(parsed.weeklyTrips)))
    }
    if (Number.isFinite(Number(parsed.kmPerTrip))) {
      draft.kmPerTrip = Math.min(200, Math.max(1, Number(parsed.kmPerTrip)))
    }
    return draft
  } catch {
    return null
  }
}

const STATUS_UI = {
  hijau: {
    box: 'border-emerald-200 bg-emerald-50',
    pill: 'bg-emerald-700 text-white',
    bar: 'bg-emerald-600',
    text: 'text-emerald-950',
    icon: CheckCircle2,
  },
  kuning: {
    box: 'border-amber-200 bg-amber-50',
    pill: 'bg-amber-800 text-white',
    bar: 'bg-amber-500',
    text: 'text-amber-950',
    icon: AlertTriangle,
  },
  merah: {
    box: 'border-red-200 bg-red-50',
    pill: 'bg-red-700 text-white',
    bar: 'bg-red-600',
    text: 'text-red-950',
    icon: AlertOctagon,
  },
}

export default function OilCalculatorSection({
  workshop,
  vehicleType,
  onChangeVehicleType,
  modelId,
  onChangeModelId,
  customModelName,
  onChangeCustomModelName,
  includeOilInBrief,
  onToggleOilInBrief,
  onResultChange,
  selectedMaintenanceIds = [],
  onToggleMaintenance,
}) {
  const saved = useMemo(() => loadDraft(), [])
  const [activeSlideId, setActiveSlideId] = useState('oli-mesin')
  const [datesByComponent, setDatesByComponent] = useState(() => ({
    ...(saved?.datesByComponent || {}),
    'oli-mesin': saved?.datesByComponent?.['oli-mesin'] || saved?.lastChangeDate || defaultDateAgo(45),
  }))
  const [usageMode, setUsageMode] = useState(saved?.usageMode || 'daily')
  const [dailyKm, setDailyKm] = useState(saved?.dailyKm ?? 15)
  const [dailyKmInput, setDailyKmInput] = useState(() => String(saved?.dailyKm ?? 15))
  const [weeklyTrips, setWeeklyTrips] = useState(saved?.weeklyTrips ?? 6)
  const [weeklyTripsInput, setWeeklyTripsInput] = useState(() => String(saved?.weeklyTrips ?? 6))
  const [kmPerTrip, setKmPerTrip] = useState(saved?.kmPerTrip ?? 12)
  const [kmPerTripInput, setKmPerTripInput] = useState(() => String(saved?.kmPerTrip ?? 12))
  const isUsageReady =
    usageMode === 'daily'
      ? Number(dailyKmInput) >= 1
      : Number(weeklyTripsInput) >= 1 && Number(kmPerTripInput) >= 1
  const [icsSaved, setIcsSaved] = useState(false)
  const [showDetail, setShowDetail] = useState(false)
  const activeTabRef = useRef(null)

  const currentSchedule = oilSchedules[vehicleType] || oilSchedules.matic
  const selectedModel = currentSchedule.models.find((m) => m.id === modelId) || currentSchedule.models[0]

  const { slides, coolingSummary } = useMemo(
    () => getMaintenanceSlides(vehicleType, modelId),
    [vehicleType, modelId]
  )

  const activeIndex = Math.max(0, slides.findIndex((s) => s.id === activeSlideId))
  const activeSlide = slides[activeIndex] || slides[0]
  const activeDate = datesByComponent[activeSlide.id] || defaultDateAgo(activeSlide.defaultDaysAgo)

  // Reset active slide to engine oil if switching bike removes the current component (e.g. Air Radiator)
  useEffect(() => {
    if (!slides.some((s) => s.id === activeSlideId)) {
      setActiveSlideId('oli-mesin')
    }
  }, [slides, activeSlideId])

  // Restore saved vehicle selection once on mount
  useEffect(() => {
    if (!saved) return
    if (saved.vehicleType) onChangeVehicleType?.(saved.vehicleType)
    if (saved.modelId) onChangeModelId?.(saved.modelId)
    if (saved.customModelName) onChangeCustomModelName?.(saved.customModelName)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Keep engine oil result synced with App/BriefBar/AssistantShell regardless of active slide
  const oilDate = datesByComponent['oli-mesin'] || defaultDateAgo(45)
  const oilResult = useMemo(
    () =>
      calculateOilStatus({
        vehicleType,
        modelId,
        customModelName,
        lastChangeDate: oilDate,
        usageMode,
        dailyKm,
        weeklyTrips,
        kmPerTrip,
      }),
    [vehicleType, modelId, customModelName, oilDate, usageMode, dailyKm, weeklyTrips, kmPerTrip]
  )

  useEffect(() => {
    onResultChange?.(oilResult)
  }, [oilResult, onResultChange])

  const activeResult = useMemo(() => {
    if (activeSlide.isOil) return oilResult
    return calculateComponentStatus({
      vehicleType,
      modelId,
      customModelName,
      componentName: activeSlide.name,
      intervalKm: activeSlide.intervalKm,
      intervalDays: activeSlide.intervalDays,
      note: activeSlide.whyItMatters,
      lastChangeDate: activeDate,
      usageMode,
      dailyKm,
      weeklyTrips,
      kmPerTrip,
    })
  }, [
    activeSlide,
    oilResult,
    vehicleType,
    modelId,
    customModelName,
    activeDate,
    usageMode,
    dailyKm,
    weeklyTrips,
    kmPerTrip,
  ])

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          vehicleType,
          modelId,
          customModelName,
          lastChangeDate: oilDate,
          datesByComponent,
          usageMode,
          dailyKm,
          weeklyTrips,
          kmPerTrip,
        })
      )
    } catch {
      // Ignore storage errors (private mode)
    }
  }, [vehicleType, modelId, customModelName, oilDate, datesByComponent, usageMode, dailyKm, weeklyTrips, kmPerTrip])

  useEffect(() => {
    setShowDetail(false)
    // Only move the horizontal tab strip. Scrolling the page here overrides deep links.
    const tab = activeTabRef.current
    if (!tab) return
    const strip = tab.parentElement
    const bounds = strip.getBoundingClientRect()
    const item = tab.getBoundingClientRect()
    const left = Math.min(0, item.left - bounds.left) + Math.max(0, item.right - bounds.right)
    if (left) strip.scrollBy({ left, behavior: 'auto' })
  }, [activeSlideId])

  const ui = activeResult.valid ? STATUS_UI[activeResult.status] || STATUS_UI.hijau : STATUS_UI.hijau
  const StatusIcon = ui.icon

  const formattedRecDate = activeResult.valid
    ? new Intl.DateTimeFormat('id-ID', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      }).format(activeResult.recommendedDate)
    : '-'

  const isCurrentIncluded = activeSlide.isOil
    ? includeOilInBrief
    : selectedMaintenanceIds.includes(activeSlide.id)

  const handleToggleCurrentBrief = () => {
    if (activeSlide.isOil) onToggleOilInBrief?.()
    else onToggleMaintenance?.(activeSlide.id)
  }

  const handleChangeDate = (nextDate) => {
    setDatesByComponent((prev) => ({ ...prev, [activeSlide.id]: nextDate }))
  }

  const handleStepSlide = (delta) => {
    const nextIdx = (activeIndex + delta + slides.length) % slides.length
    setActiveSlideId(slides[nextIdx].id)
  }

  const handleDownloadICS = () => {
    if (!activeResult.valid) return
    downloadOilReminderICS({
      brandName: workshop.brandName,
      modelName: activeResult.modelName,
      componentName: activeSlide.isOil ? 'Ganti Oli' : activeSlide.shortLabel,
      recommendedDate: activeResult.recommendedDate,
      estimatedKm: activeResult.estimatedKm,
      intervalKm: activeResult.intervalKm,
    })
    setIcsSaved(true)
    setTimeout(() => setIcsSaved(false), 3000)
  }

  const totalQueuedCount = (includeOilInBrief ? 1 : 0) + selectedMaintenanceIds.length

  return (
    <section
      id="cek-oli"
      className="workshop-chapter"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="chapter-title">
          <p className="text-xs font-bold tracking-[0.14em] text-[var(--color-workshop-accent)] uppercase">
            02 / Perawatan
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--color-workshop-ink)] sm:text-4xl">
            Perawatan berkala motor Anda
          </h2>
          <p className="mt-3 text-base text-[var(--color-workshop-muted)]">
            Cek jadwal oli mesin & komponen berkala dalam satu kartu.
          </p>
        </div>

        {/* Interactive 2-Column Card */}
        <div
          role="tabpanel"
          aria-label={`Kalkulator perawatan ${activeSlide.name}`}
          className="mt-8 grid items-start gap-6 lg:grid-cols-12"
        >
          {/* Form Inputs */}
          <div className="space-y-5 rounded-3xl border border-[var(--color-workshop-line)] bg-[var(--color-workshop-bg)]/60 p-6 lg:col-span-6">
            {/* Active Component Context Header */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--color-workshop-line)] pb-3.5">
              <div>
                <p className="text-xs font-semibold text-[var(--color-workshop-accent)]">
                  Komponen {activeIndex + 1} dari {slides.length}{activeSlide.system ? ` · ${activeSlide.system}` : ''}
                </p>
                <h3 className="mt-0.5 text-lg font-bold text-[var(--color-workshop-ink)]">
                  {activeSlide.name}
                </h3>
              </div>
              <span className="rounded-sm border border-[var(--color-workshop-line)] bg-[var(--color-workshop-surface)] px-2.5 py-1 text-xs font-semibold text-[var(--color-workshop-steel)]">
                {activeSlide.action}
              </span>
            </div>

            {/* Vehicle Type */}
            <div>
              <label className="mb-2 block text-xs font-bold tracking-wider text-[var(--color-workshop-steel)] uppercase">
                1. Jenis Motor
              </label>
              <div className="grid grid-cols-3 gap-2">
                {Object.entries(oilSchedules).map(([id]) => {
                  const active = vehicleType === id
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => onChangeVehicleType(id)}
                      className={`min-h-[44px] cursor-pointer rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                        active
                          ? 'border-[var(--color-workshop-steel)] chapter-selected'
                          : 'border-[var(--color-workshop-line)] bg-[var(--color-workshop-surface)] text-[var(--color-workshop-ink)] hover:border-[var(--color-workshop-steel)]/40'
                      }`}
                    >
                      {id === 'matic' ? 'Matic' : id === 'bebek' ? 'Bebek (Gigi)' : 'Sport / Kopling'}
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Model */}
            <div>
              <label
                htmlFor="oil-model"
                className="mb-2 block text-xs font-bold tracking-wider text-[var(--color-workshop-steel)] uppercase"
              >
                2. Merek / Model Motor
              </label>
              <select
                id="oil-model"
                value={selectedModel?.id || ''}
                onChange={(e) => onChangeModelId?.(e.target.value)}
                className="w-full rounded-xl border border-[var(--color-workshop-line)] bg-[var(--color-workshop-surface)] px-3.5 py-2.5 text-sm font-medium text-[var(--color-workshop-ink)] outline-none focus:border-[var(--color-workshop-steel)]"
              >
                {currentSchedule.models.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.name}
                  </option>
                ))}
              </select>
              {selectedModel?.isOther && (
                <div className="mt-2.5">
                  <label
                    htmlFor="oil-custom-model"
                    className="mb-1 block text-xs font-semibold text-[var(--color-workshop-steel)]"
                  >
                    Tulis Merek / Model Lainnya
                  </label>
                  <input
                    id="oil-custom-model"
                    type="text"
                    maxLength={60}
                    value={customModelName}
                    onChange={(e) => onChangeCustomModelName?.(e.target.value)}
                    placeholder={
                      vehicleType === 'matic'
                        ? 'Contoh: Vespa Sprint, Suzuki Burgman...'
                        : vehicleType === 'bebek'
                          ? 'Contoh: Honda Astrea, Suzuki Shogun...'
                          : 'Contoh: Kawasaki W175, Honda Tiger...'
                    }
                    className="w-full rounded-xl border border-[var(--color-workshop-line)] bg-[var(--color-workshop-surface)] px-3.5 py-2.5 text-sm font-medium text-[var(--color-workshop-ink)] outline-none focus:border-[var(--color-workshop-steel)]"
                  />
                </div>
              )}
              <p className="mt-2 text-xs leading-relaxed text-[var(--color-workshop-muted)]">
                Acuan: ~{activeSlide.intervalKm.toLocaleString('id-ID')} km / {activeSlide.intervalDays} hari · {coolingSummary}
              </p>
            </div>

            {/* Last service date for active component */}
            <div>
              <label
                htmlFor="oil-date"
                className="mb-2 block text-xs font-bold tracking-wider text-[var(--color-workshop-steel)] uppercase"
              >
                3. Terakhir {activeSlide.isOil ? 'Ganti Oli' : `Cek ${activeSlide.shortLabel}`}
              </label>
              <input
                id="oil-date"
                type="date"
                min="2000-01-01"
                max={defaultDateAgo(0)}
                value={activeDate}
                onChange={(e) => handleChangeDate(e.target.value)}
                className="w-full rounded-xl border border-[var(--color-workshop-line)] bg-[var(--color-workshop-surface)] px-3.5 py-2.5 text-sm font-medium text-[var(--color-workshop-ink)] outline-none focus:border-[var(--color-workshop-steel)]"
              />
            </div>

            {/* Usage mode */}
            <div>
              <div className="mb-2 flex items-center justify-between gap-2">
                <span className="text-xs font-bold tracking-wider text-[var(--color-workshop-steel)] uppercase">
                  4. Perkiraan Pemakaian
                </span>
                <div className="inline-flex rounded-lg border border-[var(--color-workshop-line)] bg-[var(--color-workshop-surface)] p-0.5 text-xs">
                  <button
                    type="button"
                    onClick={() => setUsageMode('daily')}
                    className={`cursor-pointer rounded-md px-2.5 py-1 font-semibold ${
                      usageMode === 'daily'
                        ? 'chapter-selected'
                        : 'text-[var(--color-workshop-muted)]'
                    }`}
                  >
                    Harian
                  </button>
                  <button
                    type="button"
                    onClick={() => setUsageMode('weekly')}
                    className={`cursor-pointer rounded-md px-2.5 py-1 font-semibold ${
                      usageMode === 'weekly'
                        ? 'chapter-selected'
                        : 'text-[var(--color-workshop-muted)]'
                    }`}
                  >
                    Mingguan
                  </button>
                </div>
              </div>

              {usageMode === 'daily' ? (
                <div className="space-y-3">
                  <div className="grid grid-cols-2 gap-2">
                    {usagePresetOptions.map((preset) => (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => {
                          setDailyKm(preset.kmPerDay)
                          setDailyKmInput(String(preset.kmPerDay))
                        }}
                        className={`cursor-pointer rounded-xl border px-3 py-2 text-left text-xs font-medium transition ${
                          Number(dailyKmInput) === preset.kmPerDay
                            ? 'border-[var(--color-workshop-accent)] bg-[var(--color-workshop-tint)] text-[var(--color-workshop-accent)]'
                            : 'border-[var(--color-workshop-line)] bg-[var(--color-workshop-surface)] text-[var(--color-workshop-muted)] hover:border-stone-400'
                        }`}
                      >
                        {preset.label}
                      </button>
                    ))}
                  </div>
                  <div className="flex items-center gap-3 rounded-xl border border-[var(--color-workshop-line)] bg-[var(--color-workshop-surface)] px-3.5 py-2">
                    <label htmlFor="daily-km" className="text-xs font-medium text-[var(--color-workshop-muted)]">
                      Atau isi manual:
                    </label>
                    <input
                      id="daily-km"
                      type="number"
                      min={1}
                      max={300}
                      step={1}
                      inputMode="numeric"
                      value={dailyKmInput}
                      onChange={(e) => updateBoundedInput(e.target.value, 300, setDailyKmInput, setDailyKm)}
                      onBlur={() => commitBoundedInput(dailyKmInput, 1, 300, setDailyKmInput, setDailyKm)}
                      onKeyDown={(e) =>
                        handleNumericKeyDown(e, () =>
                          commitBoundedInput(dailyKmInput, 1, 300, setDailyKmInput, setDailyKm)
                        )
                      }
                      className="w-20 rounded-lg border border-[var(--color-workshop-line)] px-2 py-1 text-center text-sm font-bold text-[var(--color-workshop-ink)] outline-none focus:border-[var(--color-workshop-steel)]"
                    />
                    <span className="text-xs font-semibold text-[var(--color-workshop-muted)]">km / hari</span>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-xl border border-[var(--color-workshop-line)] bg-[var(--color-workshop-surface)] p-3">
                    <label htmlFor="weekly-trips" className="block text-xs text-[var(--color-workshop-muted)]">
                      Dipakai per minggu
                    </label>
                    <div className="mt-1.5 flex items-center gap-2">
                      <input
                        id="weekly-trips"
                        type="number"
                        min={1}
                        max={30}
                        step={1}
                        inputMode="numeric"
                        value={weeklyTripsInput}
                        onChange={(e) => updateBoundedInput(e.target.value, 30, setWeeklyTripsInput, setWeeklyTrips)}
                        onBlur={() => commitBoundedInput(weeklyTripsInput, 1, 30, setWeeklyTripsInput, setWeeklyTrips)}
                        onKeyDown={(e) =>
                          handleNumericKeyDown(e, () =>
                            commitBoundedInput(weeklyTripsInput, 1, 30, setWeeklyTripsInput, setWeeklyTrips)
                          )
                        }
                        className="w-16 rounded-lg border border-[var(--color-workshop-line)] px-2 py-1 text-center text-sm font-bold text-[var(--color-workshop-ink)] outline-none focus:border-[var(--color-workshop-steel)]"
                      />
                      <span className="text-xs font-medium text-[var(--color-workshop-muted)]">kali</span>
                    </div>
                  </div>
                  <div className="rounded-xl border border-[var(--color-workshop-line)] bg-[var(--color-workshop-surface)] p-3">
                    <label htmlFor="km-per-trip" className="block text-xs text-[var(--color-workshop-muted)]">
                      Rata-rata jarak
                    </label>
                    <div className="mt-1.5 flex items-center gap-2">
                      <input
                        id="km-per-trip"
                        type="number"
                        min={1}
                        max={200}
                        step={1}
                        inputMode="numeric"
                        value={kmPerTripInput}
                        onChange={(e) => updateBoundedInput(e.target.value, 200, setKmPerTripInput, setKmPerTrip)}
                        onBlur={() => commitBoundedInput(kmPerTripInput, 1, 200, setKmPerTripInput, setKmPerTrip)}
                        onKeyDown={(e) =>
                          handleNumericKeyDown(e, () =>
                            commitBoundedInput(kmPerTripInput, 1, 200, setKmPerTripInput, setKmPerTrip)
                          )
                        }
                        className="w-16 rounded-lg border border-[var(--color-workshop-line)] px-2 py-1 text-center text-sm font-bold text-[var(--color-workshop-ink)] outline-none focus:border-[var(--color-workshop-steel)]"
                      />
                      <span className="text-xs font-medium text-[var(--color-workshop-muted)]">km / pergi</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Result Card */}
          <div className="lg:col-span-6">
            {activeResult.valid && isUsageReady ? (
              <div className={`oil-result rounded-3xl border p-6 shadow-sm transition-colors ${ui.box}`}>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold tracking-wide uppercase ${ui.pill}`}>
                    <StatusIcon className="h-4 w-4" aria-hidden="true" />
                    {activeResult.status === 'hijau'
                      ? 'Hijau · Aman'
                      : activeResult.status === 'kuning'
                        ? `Kuning · ${activeResult.statusLabel}`
                        : `Merah · ${activeResult.statusLabel}`}
                  </span>
                  <span className="text-xs font-semibold text-[var(--color-workshop-muted)]">
                    {activeResult.modelName} · {activeSlide.shortLabel}
                  </span>
                </div>

                <h3 className={`mt-4 font-display text-2xl font-bold leading-snug ${ui.text}`}>
                  {activeResult.headline}
                </h3>

                {/* Progress Meter */}
                <div className="mt-5 rounded-2xl border border-black/10 bg-[var(--color-workshop-surface)]/80 p-4">
                  <div className="mb-2 flex items-center justify-between text-xs font-semibold text-[var(--color-workshop-muted)]">
                    <span>Perkiraan tingkat pemakaian {activeSlide.shortLabel.toLowerCase()}</span>
                    <span className="font-bold">{activeResult.wearPercent}%</span>
                  </div>
                  <div className="h-3 w-full overflow-hidden rounded-full bg-stone-200">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${ui.bar}`}
                      style={{ width: `${activeResult.wearPercent}%` }}
                    />
                  </div>
                  <div className="mt-4 grid grid-cols-3 gap-2 text-center">
                    <div className="rounded-xl bg-[var(--color-workshop-bg)] p-2.5">
                      <p className="text-xs text-[var(--color-workshop-muted)]">Estimasi Jarak</p>
                      <p className="mt-0.5 text-sm font-bold text-[var(--color-workshop-ink)]">
                        ~{activeResult.estimatedKm.toLocaleString('id-ID')} km
                      </p>
                    </div>
                    <div className="rounded-xl bg-[var(--color-workshop-bg)] p-2.5">
                      <p className="text-xs text-[var(--color-workshop-muted)]">Hari Berlalu</p>
                      <p className="mt-0.5 text-sm font-bold text-[var(--color-workshop-ink)]">
                        {activeResult.daysElapsed} hari
                      </p>
                    </div>
                    <div className="rounded-xl bg-[var(--color-workshop-bg)] p-2.5">
                      <p className="text-xs text-[var(--color-workshop-muted)]">Jadwal Berikut</p>
                      <p className="mt-0.5 text-xs font-bold text-[var(--color-workshop-ink)]">
                        {activeResult.status === 'merah' ? 'Segera' : formattedRecDate}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Collapsible Component Notes & Warning Signs */}
                <div className="mt-4 overflow-hidden rounded-xl border border-black/10 bg-[var(--color-workshop-surface)]/75">
                  <button
                    type="button"
                    aria-expanded={showDetail}
                    onClick={() => setShowDetail((v) => !v)}
                    className="flex min-h-[44px] w-full cursor-pointer items-center justify-between gap-2 px-3 py-2 text-left text-xs font-semibold text-[var(--color-workshop-ink)] transition hover:bg-white/10"
                  >
                    <span className="inline-flex items-center gap-2">
                      <Info className="h-4 w-4 shrink-0 text-[var(--color-workshop-steel)]" aria-hidden="true" />
                      Info & tanda cek {activeSlide.shortLabel}
                    </span>
                    <ChevronDown
                      aria-hidden="true"
                      className={`h-4 w-4 shrink-0 text-[var(--color-workshop-muted)] transition-transform duration-200 ${
                        showDetail ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {showDetail && (
                    <div className="space-y-1.5 border-t border-black/10 px-3 py-2.5 text-xs leading-relaxed text-[var(--color-workshop-muted)]">
                      <p>
                        <strong className="text-[var(--color-workshop-ink)]">Acuan:</strong> {activeSlide.intervalLabel}
                      </p>
                      <p>{activeSlide.whyItMatters}</p>
                      <p>
                        <strong className="text-[var(--color-workshop-ink)]">Tanda cek:</strong> {activeSlide.warningSign}
                        {activeSlide.conditionalNote ? ` ${activeSlide.conditionalNote}` : ''}
                      </p>
                    </div>
                  )}
                </div>

                {/* Actions */}
                <div className="mt-5 flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={handleDownloadICS}
                    className="inline-flex min-h-[44px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl chapter-selected px-4 py-2.5 text-xs font-semibold transition hover:opacity-90"
                  >
                    {icsSaved ? <Check className="h-4 w-4" aria-hidden="true" /> : <CalendarPlus className="h-4 w-4" aria-hidden="true" />}
                    {icsSaved ? 'File Pengingat Terunduh!' : 'Simpan Pengingat Kalender (.ics)'}
                  </button>
                  <button
                    type="button"
                    aria-pressed={isCurrentIncluded}
                    onClick={handleToggleCurrentBrief}
                    className={`inline-flex min-h-[44px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition ${
                      isCurrentIncluded
                        ? 'bg-emerald-700 text-white hover:bg-emerald-800'
                        : 'border border-stone-300 bg-[var(--color-workshop-surface)] text-[var(--color-workshop-ink)] hover:border-[var(--color-workshop-accent)]'
                    }`}
                  >
                    {isCurrentIncluded ? <Check className="h-4 w-4" aria-hidden="true" /> : <Plus className="h-4 w-4" aria-hidden="true" />}
                    {isCurrentIncluded ? 'Tercatat di Brief WA' : 'Sertakan ke Brief WA'}
                  </button>
                </div>

                <p className="mt-3 text-xs leading-relaxed text-[var(--color-workshop-muted)]">
                  * Estimasi awal (~{activeResult.intervalKm.toLocaleString('id-ID')} km / {activeResult.intervalDays} hari). Pastikan kondisi fisik dengan mekanik.
                </p>
              </div>
            ) : (
              <div className="rounded-3xl border border-[var(--color-workshop-line)] bg-[var(--color-workshop-bg)] p-6 text-sm text-[var(--color-workshop-muted)]">
                {!activeResult.valid
                  ? `Pilih tanggal terakhir yang valid untuk melihat estimasi perawatan ${activeSlide.shortLabel}.`
                  : `Masukkan perkiraan pemakaian (minimal 1) untuk melihat estimasi perawatan ${activeSlide.shortLabel}.`}
              </div>
            )}
          </div>
        </div>

        {/* Component Slider Bar (changes content inside the card above) */}
        <div className="mt-5 rounded-2xl border border-[var(--color-workshop-line)] bg-[var(--color-workshop-bg)]/70 p-3 sm:p-4">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => handleStepSlide(-1)}
              aria-label="Komponen sebelumnya"
              className="inline-flex min-h-[44px] min-w-[44px] shrink-0 cursor-pointer items-center justify-center rounded-md border border-[var(--color-workshop-line)] bg-[var(--color-workshop-surface)] text-[var(--color-workshop-ink)] transition hover:border-[var(--color-workshop-steel)]"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>

            <div
              role="tablist"
              aria-label="Pilih komponen perawatan"
              className="flex min-w-0 flex-1 items-center gap-2 overflow-x-auto py-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {slides.map((slide) => {
                const isActive = slide.id === activeSlide.id
                const isSavedInBrief = slide.isOil
                  ? includeOilInBrief
                  : selectedMaintenanceIds.includes(slide.id)
                return (
                  <button
                    key={slide.id}
                    ref={isActive ? activeTabRef : null}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveSlideId(slide.id)}
                    className={`inline-flex min-h-[44px] shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-md border px-3.5 py-2 text-xs font-semibold transition ${
                      isActive
                        ? 'border-[var(--color-workshop-steel)] chapter-selected'
                        : 'border-[var(--color-workshop-line)] bg-[var(--color-workshop-surface)] text-[var(--color-workshop-ink)] hover:border-[var(--color-workshop-steel)]/60'
                    }`}
                  >
                    {isSavedInBrief && (
                      <Check
                        className={`h-3.5 w-3.5 ${isActive ? 'text-emerald-700' : 'text-emerald-400'}`}
                        aria-hidden="true"
                      />
                    )}
                    {slide.shortLabel}
                  </button>
                )
              })}
            </div>

            <button
              type="button"
              onClick={() => handleStepSlide(1)}
              aria-label="Komponen berikutnya"
              className="inline-flex min-h-[44px] min-w-[44px] shrink-0 cursor-pointer items-center justify-center rounded-md border border-[var(--color-workshop-line)] bg-[var(--color-workshop-surface)] text-[var(--color-workshop-ink)] transition hover:border-[var(--color-workshop-steel)]"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 px-1 text-xs text-[var(--color-workshop-muted)]">
            <span>Geser untuk komponen lain</span>
            <span className="font-semibold text-[var(--color-workshop-ink)]">
              {activeIndex + 1} / {slides.length} komponen
              {totalQueuedCount > 0 ? ` · ${totalQueuedCount} tercatat di Brief WA` : ''}
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
