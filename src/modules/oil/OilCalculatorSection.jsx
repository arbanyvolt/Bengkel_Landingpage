import { useEffect, useMemo, useRef, useState } from 'react'
import {
  AlertTriangle,
  Bike,
  Calendar,
  CalendarPlus,
  Check,
  Download,
  ExternalLink,
  Plus,
  Info,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Gauge,
  OctagonAlert,
  PanelRightOpen,
  PenLine,
  Repeat,
  Route,
  ShieldCheck,
  X,
} from 'lucide-react'
import { oilSchedules } from '../../data/oilSchedule.js'
import { getMaintenanceSlides } from '../../data/maintenanceSchedule.js'
import { calculateOilStatus, calculateComponentStatus } from '../../utils/oilCalculator.js'
import { buildGoogleCalendarUrl, downloadOilReminderICS } from '../../utils/icsGenerator.js'

// Aligned 1:1 with the 12 motorcycle models in src/data/anatomyCollection.js
const ANATOMY_MODELS = {
  matic: [
    { id: 'beat', label: 'Honda BeAT', type: 'matic', spec: '110 cc · eSP' },
    { id: 'scoopy', label: 'Honda Scoopy', type: 'matic', spec: '110 cc · eSP' },
    { id: 'vario-125', label: 'Honda Vario 125', type: 'matic', spec: '125 cc · eSP' },
    { id: 'vario-160', label: 'Honda Vario 160', type: 'matic', spec: '160 cc · eSP+' },
    { id: 'nmax', label: 'Yamaha NMAX 155', type: 'matic', spec: '155 cc · VVA' },
    { id: 'mio', label: 'Yamaha Mio M3', type: 'matic', spec: '125 cc · Blue Core' },
    { id: 'matic-lainnya', label: 'Motor Matic Lainnya', type: 'matic', spec: 'Custom', isOther: true },
  ],
  manual: [
    { id: 'supra-x', label: 'Honda Supra X 125 FI', type: 'bebek', spec: '125 cc · 4 gigi' },
    { id: 'mx-king', label: 'Yamaha MX King 150', type: 'sport', spec: '150 cc · 5 gigi' },
    { id: 'cb150r', label: 'Honda CB150R StreetFire', type: 'sport', spec: '150 cc · DOHC' },
    { id: 'vixion', label: 'Yamaha Vixion', type: 'sport', spec: '150 cc · 5 gigi' },
    { id: 'satria-f150', label: 'Suzuki Satria F150', type: 'sport', spec: '150 cc · DOHC' },
    { id: 'klx150', label: 'Kawasaki KLX 150', type: 'sport', spec: '144 cc · Trail' },
    { id: 'sport-lainnya', label: 'Motor Manual Lainnya', type: 'sport', spec: 'Custom', isOther: true },
  ],
}

const COMPACT_USAGE_PRESETS = [
  { id: 'ringan', label: 'Santai · 5 km', kmPerDay: 5 },
  { id: 'normal', label: 'Harian · 15 km', kmPerDay: 15 },
  { id: 'padat', label: 'Kerja · 30 km', kmPerDay: 30 },
  { id: 'ojol', label: 'Intens · 50 km', kmPerDay: 50 },
]

const STORAGE_KEY = 'bengkel_oil_draft_v1'
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/
const MAX_DAILY_KM = 100000
const MAX_KM_PER_TRIP = 10000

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
      draft.dailyKm = Math.min(MAX_DAILY_KM, Math.max(1, Number(parsed.dailyKm)))
    }
    if (Number.isFinite(Number(parsed.weeklyTrips))) {
      draft.weeklyTrips = Math.min(30, Math.max(1, Number(parsed.weeklyTrips)))
    }
    if (Number.isFinite(Number(parsed.kmPerTrip))) {
      draft.kmPerTrip = Math.min(MAX_KM_PER_TRIP, Math.max(1, Number(parsed.kmPerTrip)))
    }
    return draft
  } catch {
    return null
  }
}

const STATUS_META = {
  hijau: { label: 'Kondisi aman', icon: ShieldCheck },
  kuning: { label: 'Segera jadwalkan', icon: AlertTriangle },
  merah: { label: 'Perlu dicek', icon: OctagonAlert },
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
  const [modelMenuOpen, setModelMenuOpen] = useState(false)
  const [calMenuOpen, setCalMenuOpen] = useState(false)
  const [compDrawerOpen, setCompDrawerOpen] = useState(false)
  const [highlightedIdx, setHighlightedIdx] = useState(0)
  const activeTabRef = useRef(null)
  const resultCardRef = useRef(null)
  const modelDropdownRef = useRef(null)
  const calDropdownRef = useRef(null)
  const detailPopoverRef = useRef(null)

  const currentSchedule = oilSchedules[vehicleType] || oilSchedules.matic
  const selectedModel = currentSchedule.models.find((m) => m.id === modelId) || currentSchedule.models[0]
  const activeGroup = vehicleType === 'matic' ? 'matic' : 'manual'
  const groupModels = ANATOMY_MODELS[activeGroup]
  const activeSelectValue = useMemo(() => {
    if (groupModels.some((m) => m.id === modelId)) return modelId
    if (modelId === 'vario') return 'vario-125'
    if (vehicleType === 'bebek') return 'supra-x'
    if (modelId?.endsWith('-lainnya')) return activeGroup === 'matic' ? 'matic-lainnya' : 'sport-lainnya'
    return groupModels[0].id
  }, [groupModels, modelId, vehicleType, activeGroup])
  const activeModelMeta = groupModels.find((m) => m.id === activeSelectValue) || groupModels[0]

  useEffect(() => {
    if (!modelMenuOpen && !calMenuOpen && !compDrawerOpen && !showDetail) return
    const onPointerDown = (e) => {
      if (modelMenuOpen && modelDropdownRef.current && !modelDropdownRef.current.contains(e.target)) {
        setModelMenuOpen(false)
      }
      if (calMenuOpen && calDropdownRef.current && !calDropdownRef.current.contains(e.target)) {
        setCalMenuOpen(false)
      }
      if (showDetail && detailPopoverRef.current && !detailPopoverRef.current.contains(e.target)) {
        setShowDetail(false)
      }
    }
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setModelMenuOpen(false)
        setCalMenuOpen(false)
        setCompDrawerOpen(false)
        setShowDetail(false)
      }
    }
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [modelMenuOpen, calMenuOpen, compDrawerOpen, showDetail])

  const handleChangeGroup = (group) => {
    if (group === activeGroup) return
    setModelMenuOpen(false)
    const first = ANATOMY_MODELS[group][0]
    onChangeVehicleType?.(first.type)
    onChangeModelId?.(first.id)
  }

  const handleSelectModel = (nextId) => {
    const found = groupModels.find((m) => m.id === nextId)
    if (!found) return
    if (found.type !== vehicleType) onChangeVehicleType?.(found.type)
    onChangeModelId?.(found.id)
    setModelMenuOpen(false)
  }

  const handleModelTriggerKeyDown = (e) => {
    const currentIdx = Math.max(0, groupModels.findIndex((m) => m.id === activeSelectValue))
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      if (!modelMenuOpen) {
        setHighlightedIdx(currentIdx)
        setModelMenuOpen(true)
      } else {
        setHighlightedIdx((prev) => (prev + 1) % groupModels.length)
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      if (!modelMenuOpen) {
        setHighlightedIdx(currentIdx)
        setModelMenuOpen(true)
      } else {
        setHighlightedIdx((prev) => (prev - 1 + groupModels.length) % groupModels.length)
      }
    } else if (e.key === 'Enter' || e.key === ' ') {
      if (modelMenuOpen) {
        e.preventDefault()
        handleSelectModel(groupModels[highlightedIdx]?.id || activeSelectValue)
      }
    }
  }

  const { slides } = useMemo(
    () => getMaintenanceSlides(vehicleType, modelId),
    [vehicleType, modelId]
  )
  const groupedSlides = useMemo(() => {
    const groups = new Map()
    for (const slide of slides) {
      const key = slide.system || 'Lainnya'
      if (!groups.has(key)) groups.set(key, [])
      groups.get(key).push(slide)
    }
    return [...groups.entries()]
  }, [slides])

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

  const statusKey = activeResult.valid ? (STATUS_META[activeResult.status] ? activeResult.status : 'hijau') : 'hijau'
  const statusMeta = activeResult.valid ? (STATUS_META[statusKey] || STATUS_META.hijau) : STATUS_META.hijau
  const StatusIcon = statusMeta.icon

  const formattedRecDate = activeResult.valid
    ? new Intl.DateTimeFormat('id-ID', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }).format(activeResult.recommendedDate)
    : '-'

  const reminderLocation = [workshop?.brandName, workshop?.area].filter(Boolean).join(', ')
  const reminderPayload = activeResult.valid
    ? {
        brandName: workshop.brandName,
        location: reminderLocation,
        modelName: activeModelMeta.isOther ? activeResult.modelName : activeModelMeta.label,
        componentName: activeSlide.isOil ? 'Ganti Oli' : activeSlide.shortLabel,
        recommendedDate: activeResult.recommendedDate,
        estimatedKm: activeResult.estimatedKm,
        intervalKm: activeResult.intervalKm,
      }
    : null
  const googleCalUrl = reminderPayload ? buildGoogleCalendarUrl(reminderPayload) : ''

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
    if (!reminderPayload) return
    downloadOilReminderICS(reminderPayload)
    setCalMenuOpen(false)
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
          className="mt-8 grid items-stretch gap-6 lg:grid-cols-12"
        >
          {/* Form Inputs */}
          <div className="oil-form-card flex flex-col gap-6 lg:col-span-6">
            {/* Minimal Component Context Header */}
            <div className="flex items-baseline justify-between gap-3 border-b border-white/[0.08] pb-3.5">
              <h3 className="truncate text-[15px] font-semibold tracking-tight text-[#f2f1ed]">
                {activeSlide.name}
              </h3>
              <span className="shrink-0 font-mono text-xs tabular-nums text-[#8f8d88]">
                {activeIndex + 1}/{slides.length} · ~{activeSlide.intervalKm.toLocaleString('id-ID')} km
              </span>
            </div>

            {/* Motor (mirrors Destinations block) */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <label htmlFor="oil-model" className="text-sm font-medium text-[#f2f1ed]">
                  Motor
                </label>
                <div className="oil-seg" role="group" aria-label="Jenis motor">
                  <button
                    type="button"
                    aria-pressed={activeGroup === 'matic'}
                    onClick={() => handleChangeGroup('matic')}
                    className="oil-seg-btn cursor-pointer"
                  >
                    Matic
                  </button>
                  <button
                    type="button"
                    aria-pressed={activeGroup === 'manual'}
                    onClick={() => handleChangeGroup('manual')}
                    className="oil-seg-btn cursor-pointer"
                  >
                    Manual
                  </button>
                </div>
              </div>

              <div
                ref={modelDropdownRef}
                className="oil-select-wrap"
                onKeyDown={handleModelTriggerKeyDown}
              >
                <button
                  id="oil-model"
                  type="button"
                  aria-haspopup="listbox"
                  aria-expanded={modelMenuOpen}
                  aria-controls="oil-model-listbox"
                  onClick={() => {
                    const idx = Math.max(0, groupModels.findIndex((m) => m.id === activeSelectValue))
                    setHighlightedIdx(idx)
                    setModelMenuOpen((v) => !v)
                  }}
                  className="oil-select-trigger cursor-pointer"
                >
                  <Bike className="h-4 w-4 shrink-0 text-[#8f8d88]" strokeWidth={1.6} aria-hidden="true" />
                  <span className="min-w-0 flex-1 truncate">{activeModelMeta.label}</span>
                  <span className="hidden shrink-0 font-mono text-[11px] tabular-nums text-[#7c7a75] sm:inline">
                    {activeModelMeta.spec}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-[#8f8d88] transition-transform duration-200 ${
                      modelMenuOpen ? 'rotate-180 text-[#f2f1ed]' : ''
                    }`}
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />
                </button>

                {modelMenuOpen && (
                  <div
                    id="oil-model-listbox"
                    role="listbox"
                    aria-label="Pilih merek dan model motor"
                    className="oil-select-menu"
                  >
                    {groupModels.map((m, idx) => {
                      const isSelected = m.id === activeSelectValue
                      const isHighlighted = idx === highlightedIdx
                      return (
                        <div key={m.id}>
                          {m.isOther && <div className="oil-select-divider" role="separator" />}
                          <button
                            type="button"
                            role="option"
                            aria-selected={isSelected}
                            data-active={isHighlighted}
                            onMouseEnter={() => setHighlightedIdx(idx)}
                            onClick={() => handleSelectModel(m.id)}
                            className="oil-select-option cursor-pointer"
                          >
                            <span className="flex min-w-0 items-center gap-2">
                              {m.isOther && (
                                <PenLine className="h-3.5 w-3.5 shrink-0 text-[#8f8d88]" strokeWidth={1.6} aria-hidden="true" />
                              )}
                              <span className="truncate">{m.label}</span>
                            </span>
                            <span className="flex shrink-0 items-center gap-2">
                              <span className="font-mono text-[11px] tabular-nums text-[#7c7a75]">
                                {m.spec}
                              </span>
                              <span className="flex h-4 w-4 items-center justify-center">
                                {isSelected && (
                                  <Check className="h-3.5 w-3.5 text-[#f2f1ed]" strokeWidth={2} aria-hidden="true" />
                                )}
                              </span>
                            </span>
                          </button>
                        </div>
                      )
                    })}
                  </div>
                )}
              </div>

              {selectedModel?.isOther && (
                <div className="oil-field">
                  <PenLine className="h-4 w-4 shrink-0 text-[#8f8d88]" strokeWidth={1.6} aria-hidden="true" />
                  <input
                    id="oil-custom-model"
                    type="text"
                    maxLength={60}
                    aria-label="Tulis merek dan model motor lainnya"
                    value={customModelName}
                    onChange={(e) => onChangeCustomModelName?.(e.target.value)}
                    placeholder={
                      activeGroup === 'matic'
                        ? 'Tulis merek & model, mis. Vespa Sprint'
                        : 'Tulis merek & model, mis. Kawasaki W175'
                    }
                  />
                </div>
              )}
            </div>

            {/* Detail pemakaian (mirrors Details row of icon pills) */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-medium text-[#f2f1ed]">Detail pemakaian</span>
                <div className="oil-seg" role="group" aria-label="Mode perkiraan pemakaian">
                  <button
                    type="button"
                    aria-pressed={usageMode === 'daily'}
                    onClick={() => setUsageMode('daily')}
                    className="oil-seg-btn cursor-pointer"
                  >
                    Harian
                  </button>
                  <button
                    type="button"
                    aria-pressed={usageMode === 'weekly'}
                    onClick={() => setUsageMode('weekly')}
                    className="oil-seg-btn cursor-pointer"
                  >
                    Mingguan
                  </button>
                </div>
              </div>

              {usageMode === 'daily' ? (
                <div className="space-y-2.5">
                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-12">
                    <div className="oil-field sm:col-span-7">
                      <Calendar className="h-4 w-4 shrink-0 text-[#8f8d88]" strokeWidth={1.6} aria-hidden="true" />
                      <input
                        id="oil-date"
                        type="date"
                        min="2000-01-01"
                        max={defaultDateAgo(0)}
                        aria-label={`Terakhir ${activeSlide.isOil ? 'ganti oli' : `cek ${activeSlide.shortLabel}`}`}
                        value={activeDate}
                        onChange={(e) => handleChangeDate(e.target.value)}
                      />
                    </div>
                    <div className="oil-field sm:col-span-5">
                      <Gauge className="h-4 w-4 shrink-0 text-[#8f8d88]" strokeWidth={1.6} aria-hidden="true" />
                      <input
                        id="daily-km"
                        type="number"
                        min={1}
                        max={MAX_DAILY_KM}
                        step={1}
                        inputMode="numeric"
                        aria-label="Jarak manual per hari (km)"
                        value={dailyKmInput}
                        onChange={(e) => updateBoundedInput(e.target.value, MAX_DAILY_KM, setDailyKmInput, setDailyKm)}
                        onBlur={() => commitBoundedInput(dailyKmInput, 1, MAX_DAILY_KM, setDailyKmInput, setDailyKm)}
                        onKeyDown={(e) =>
                          handleNumericKeyDown(e, () =>
                            commitBoundedInput(dailyKmInput, 1, MAX_DAILY_KM, setDailyKmInput, setDailyKm)
                          )
                        }
                      />
                      <span className="shrink-0 text-xs text-[#8f8d88]">km/hr</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-4" role="group" aria-label="Pilih jarak harian cepat">
                    {COMPACT_USAGE_PRESETS.map((preset) => (
                      <button
                        key={preset.id}
                        type="button"
                        aria-pressed={Number(dailyKmInput) === preset.kmPerDay}
                        onClick={() => {
                          setDailyKm(preset.kmPerDay)
                          setDailyKmInput(String(preset.kmPerDay))
                        }}
                        className="oil-chip cursor-pointer text-center"
                      >
                        {preset.label}
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-12">
                  <div className="oil-field col-span-2 sm:col-span-6">
                    <Calendar className="h-4 w-4 shrink-0 text-[#8f8d88]" strokeWidth={1.6} aria-hidden="true" />
                    <input
                      id="oil-date"
                      type="date"
                      min="2000-01-01"
                      max={defaultDateAgo(0)}
                      aria-label={`Terakhir ${activeSlide.isOil ? 'ganti oli' : `cek ${activeSlide.shortLabel}`}`}
                      value={activeDate}
                      onChange={(e) => handleChangeDate(e.target.value)}
                    />
                  </div>
                  <div className="oil-field col-span-1 sm:col-span-3">
                    <Repeat className="h-4 w-4 shrink-0 text-[#8f8d88]" strokeWidth={1.6} aria-hidden="true" />
                    <input
                      id="weekly-trips"
                      type="number"
                      min={1}
                      max={30}
                      step={1}
                      inputMode="numeric"
                      aria-label="Kali pakai per minggu"
                      value={weeklyTripsInput}
                      onChange={(e) => updateBoundedInput(e.target.value, 30, setWeeklyTripsInput, setWeeklyTrips)}
                      onBlur={() => commitBoundedInput(weeklyTripsInput, 1, 30, setWeeklyTripsInput, setWeeklyTrips)}
                      onKeyDown={(e) =>
                        handleNumericKeyDown(e, () =>
                          commitBoundedInput(weeklyTripsInput, 1, 30, setWeeklyTripsInput, setWeeklyTrips)
                        )
                      }
                    />
                    <span className="shrink-0 text-xs text-[#8f8d88]">×</span>
                  </div>
                  <div className="oil-field col-span-1 sm:col-span-3">
                    <Route className="h-4 w-4 shrink-0 text-[#8f8d88]" strokeWidth={1.6} aria-hidden="true" />
                    <input
                      id="km-per-trip"
                      type="number"
                      min={1}
                      max={MAX_KM_PER_TRIP}
                      step={1}
                      inputMode="numeric"
                      aria-label="Jarak rata-rata per pergi (km)"
                      value={kmPerTripInput}
                      onChange={(e) => updateBoundedInput(e.target.value, MAX_KM_PER_TRIP, setKmPerTripInput, setKmPerTrip)}
                      onBlur={() => commitBoundedInput(kmPerTripInput, 1, MAX_KM_PER_TRIP, setKmPerTripInput, setKmPerTrip)}
                      onKeyDown={(e) =>
                        handleNumericKeyDown(e, () =>
                          commitBoundedInput(kmPerTripInput, 1, MAX_KM_PER_TRIP, setKmPerTripInput, setKmPerTrip)
                        )
                      }
                    />
                    <span className="shrink-0 text-xs text-[#8f8d88]">km</span>
                  </div>
                </div>
              )}
            </div>

            {/* Primary CTA (mirrors Check Availability button) */}
            <button
              type="button"
              aria-pressed={isCurrentIncluded}
              onClick={() => {
                handleToggleCurrentBrief()
                if (typeof window !== 'undefined' && window.innerWidth < 1024) {
                  resultCardRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
                }
              }}
              className="oil-cta mt-auto cursor-pointer"
            >
              {isCurrentIncluded ? (
                <>
                  <Check className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
                  Tercatat di Brief WA
                </>
              ) : (
                <>
                  <Plus className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
                  Simpan ke Brief WA
                </>
              )}
            </button>
          </div>

          {/* Result Card */}
          <div ref={resultCardRef} className="flex lg:col-span-6">
            {activeResult.valid && isUsageReady ? (
              <div className="oil-result-card flex w-full flex-col gap-5">
                <div className="flex items-center justify-between gap-3 border-b border-white/[0.08] pb-3.5">
                  <span className="oil-status-inline" data-status={statusKey}>
                    <StatusIcon className="h-4 w-4 shrink-0" strokeWidth={1.8} aria-hidden="true" />
                    {statusMeta.label}
                  </span>
                  <span className="truncate font-mono text-xs text-[#8f8d88]">
                    {(activeModelMeta.isOther ? activeResult.modelName : activeModelMeta.label)} · {activeSlide.shortLabel}
                  </span>
                </div>

                <h3 className="font-display text-[30px] font-normal leading-[1.08] tracking-[-0.03em] text-[#f2f1ed] sm:text-[34px]">
                  {activeResult.headline}
                </h3>

                {/* Progress Meter & Key Figures */}
                <div className="oil-telemetry space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-[#a8a6a1]">
                        Pemakaian {activeSlide.shortLabel.toLowerCase()}
                      </span>
                      <span className="font-mono font-medium tabular-nums text-[#f2f1ed]">
                        {activeResult.wearPercent}%
                      </span>
                    </div>
                    <div className="oil-meter-track">
                      <div
                        className="oil-meter-fill"
                        data-status={statusKey}
                        style={{ width: `${activeResult.wearPercent}%` }}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-3 divide-x divide-white/[0.08] pt-1">
                    <div className="pr-3">
                      <p className="text-[11px] text-[#8f8d88]">Estimasi jarak</p>
                      <p className="mt-1 font-mono text-sm font-medium tabular-nums text-[#f2f1ed]">
                        ~{activeResult.estimatedKm.toLocaleString('id-ID')} km
                      </p>
                    </div>
                    <div className="px-3">
                      <p className="text-[11px] text-[#8f8d88]">Berlalu</p>
                      <p className="mt-1 font-mono text-sm font-medium tabular-nums text-[#f2f1ed]">
                        {activeResult.daysElapsed} hari
                      </p>
                    </div>
                    <div className="pl-3">
                      <p className="text-[11px] text-[#8f8d88]">Jadwal berikut</p>
                      <p className="mt-1 font-mono text-sm font-medium tabular-nums text-[#f2f1ed]">
                        {activeResult.status === 'merah' ? 'Segera' : formattedRecDate}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Component Notes & Warning Signs Popover */}
                <div className="space-y-2.5">
                  <div ref={detailPopoverRef} className="oil-detail-wrap">
                    {showDetail && (
                      <div
                        role="dialog"
                        aria-label={`Info dan tanda cek ${activeSlide.shortLabel}`}
                        className="oil-detail-popover space-y-2.5 text-xs leading-relaxed text-[#a8a6a1]"
                      >
                        <div className="flex items-center justify-between gap-2 border-b border-white/[0.08] pb-2">
                          <span className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[#f2f1ed]">
                            <Info className="h-3.5 w-3.5 shrink-0 text-[#8f8d88]" strokeWidth={1.8} aria-hidden="true" />
                            Info & tanda cek {activeSlide.shortLabel}
                          </span>
                          <button
                            type="button"
                            aria-label="Tutup info komponen"
                            onClick={() => setShowDetail(false)}
                            className="inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-md text-[#8f8d88] transition hover:bg-white/[0.08] hover:text-[#f2f1ed]"
                          >
                            <X className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden="true" />
                          </button>
                        </div>
                        <p>
                          <strong className="font-medium text-[#f2f1ed]">Acuan:</strong> {activeSlide.intervalLabel}
                        </p>
                        <p>{activeSlide.whyItMatters}</p>
                        <p>
                          <strong className="font-medium text-[#f2f1ed]">Tanda cek:</strong> {activeSlide.warningSign}
                          {activeSlide.conditionalNote ? ` ${activeSlide.conditionalNote}` : ''}
                        </p>
                      </div>
                    )}
                    <div className="oil-detail-box">
                      <button
                        type="button"
                        aria-haspopup="dialog"
                        aria-expanded={showDetail}
                        onClick={() => {
                          setCalMenuOpen(false)
                          setShowDetail((v) => !v)
                        }}
                        className="flex min-h-[44px] w-full cursor-pointer items-center justify-between gap-2 px-3.5 py-2 text-left text-xs font-medium text-[#d4d2cd] transition hover:text-[#f2f1ed]"
                      >
                        <span className="inline-flex items-center gap-2">
                          <Info className="h-4 w-4 shrink-0 text-[#8f8d88]" strokeWidth={1.6} aria-hidden="true" />
                          Info & tanda cek {activeSlide.shortLabel}
                        </span>
                        <ChevronDown
                          strokeWidth={1.6}
                          aria-hidden="true"
                          className={`h-4 w-4 shrink-0 text-[#8f8d88] transition-transform duration-200 ${
                            showDetail ? 'rotate-180 text-[#f2f1ed]' : ''
                          }`}
                        />
                      </button>
                    </div>
                  </div>
                  <p className="text-[11px] leading-relaxed text-[#7c7a75]">
                    Estimasi awal (~{activeResult.intervalKm.toLocaleString('id-ID')} km / {activeResult.intervalDays} hari). Pastikan kondisi fisik dengan mekanik.
                  </p>
                </div>

                {/* Calendar Reminder Action (Google Calendar + .ics for Apple/Outlook) */}
                <div ref={calDropdownRef} className="oil-cal-wrap mt-auto">
                  {calMenuOpen && (
                    <div
                      role="menu"
                      aria-label="Pilih aplikasi kalender"
                      className="oil-cal-menu"
                    >
                      <a
                        href={googleCalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        role="menuitem"
                        onClick={() => setCalMenuOpen(false)}
                        className="oil-cal-option"
                      >
                        <span className="min-w-0">
                          <span className="block font-medium text-[#f2f1ed]">Google Calendar</span>
                          <span className="block text-[11px] text-[#8f8d88]">
                            Android & desktop · langsung simpan
                          </span>
                        </span>
                        <ExternalLink className="h-4 w-4 shrink-0 text-[#8f8d88]" strokeWidth={1.6} aria-hidden="true" />
                      </a>
                      <div className="mx-2 my-1 h-px bg-white/[0.08]" role="separator" />
                      <button
                        type="button"
                        role="menuitem"
                        onClick={handleDownloadICS}
                        className="oil-cal-option cursor-pointer"
                      >
                        <span className="min-w-0">
                          <span className="block font-medium text-[#f2f1ed]">Apple / Outlook (.ics)</span>
                          <span className="block text-[11px] text-[#8f8d88]">
                            iPhone, Mac & Windows · alarm H-1
                          </span>
                        </span>
                        <Download className="h-4 w-4 shrink-0 text-[#8f8d88]" strokeWidth={1.6} aria-hidden="true" />
                      </button>
                    </div>
                  )}
                  <button
                    type="button"
                    aria-haspopup="menu"
                    aria-expanded={calMenuOpen}
                    onClick={() => {
                      setShowDetail(false)
                      setCalMenuOpen((v) => !v)
                    }}
                    className="oil-cta cursor-pointer"
                  >
                    {icsSaved ? (
                      <>
                        <Check className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
                        Pengingat .ics Terunduh
                      </>
                    ) : (
                      <>
                        <CalendarPlus className="h-4 w-4 shrink-0" strokeWidth={1.8} aria-hidden="true" />
                        Simpan Pengingat Kalender
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                            calMenuOpen ? 'rotate-180' : ''
                          }`}
                          strokeWidth={1.8}
                          aria-hidden="true"
                        />
                      </>
                    )}
                  </button>
                </div>
              </div>
            ) : (
              <div className="oil-result-card flex w-full items-center text-sm text-[#a8a6a1]">
                {!activeResult.valid
                  ? `Pilih tanggal terakhir yang valid untuk melihat estimasi perawatan ${activeSlide.shortLabel}.`
                  : `Masukkan perkiraan pemakaian (minimal 1) untuk melihat estimasi perawatan ${activeSlide.shortLabel}.`}
              </div>
            )}
          </div>
        </div>

        {/* Component Dock (changes content inside the cards above) */}
        <div className="oil-comp-dock mt-6 space-y-3.5">
          <div className="flex items-center justify-between gap-3">
            <div className="flex min-w-0 items-baseline gap-2.5">
              <span className="text-sm font-medium text-[#f2f1ed]">Komponen berkala</span>
              <span className="shrink-0 font-mono text-xs tabular-nums text-[#8f8d88]">
                {activeIndex + 1}/{slides.length}
                {totalQueuedCount > 0 ? ` · ${totalQueuedCount} di Brief WA` : ''}
              </span>
            </div>
            <div className="oil-dock-nav">
              <button
                type="button"
                onClick={() => setCompDrawerOpen(true)}
                aria-haspopup="dialog"
                aria-expanded={compDrawerOpen}
                className="oil-dock-all-btn cursor-pointer"
              >
                <PanelRightOpen className="h-3.5 w-3.5 shrink-0 text-[#8f8d88]" strokeWidth={1.7} aria-hidden="true" />
                Semua
              </button>
              <button
                type="button"
                onClick={() => handleStepSlide(-1)}
                aria-label="Komponen sebelumnya"
                className="oil-dock-arrow cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => handleStepSlide(1)}
                aria-label="Komponen berikutnya"
                className="oil-dock-arrow cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
              </button>
            </div>
          </div>

          <div
            role="tablist"
            aria-label="Pilih komponen perawatan"
            className="oil-dock-rail"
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
                  className="oil-dock-tab cursor-pointer"
                >
                  {isSavedInBrief && (
                    <Check
                      className={`h-3.5 w-3.5 shrink-0 ${isActive ? 'text-emerald-700' : 'text-emerald-400'}`}
                      strokeWidth={2.2}
                      aria-hidden="true"
                    />
                  )}
                  {slide.shortLabel}
                </button>
              )
            })}
          </div>
        </div>
      </div>

      {/* Drop-Side Drawer for browsing all periodic components grouped by system */}
      {compDrawerOpen && (
        <div
          className="oil-drawer-backdrop"
          onClick={(e) => {
            if (e.target === e.currentTarget) setCompDrawerOpen(false)
          }}
        >
          <aside
            role="dialog"
            aria-modal="true"
            aria-label="Daftar komponen perawatan berkala"
            className="oil-drawer-panel"
          >
            <header className="flex items-center justify-between gap-3 border-b border-white/[0.08] px-5 py-4">
              <div className="min-w-0">
                <h3 className="text-[15px] font-semibold tracking-tight text-[#f2f1ed]">
                  Komponen berkala
                </h3>
                <p className="mt-0.5 truncate font-mono text-xs tabular-nums text-[#8f8d88]">
                  {slides.length} titik cek · {activeModelMeta.label}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setCompDrawerOpen(false)}
                aria-label="Tutup daftar komponen"
                className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-white/[0.12] bg-[#0d0d0d] text-[#a8a6a1] transition hover:border-white/25 hover:text-[#f2f1ed]"
              >
                <X className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
              </button>
            </header>

            <div className="flex-1 space-y-5 overflow-y-auto overscroll-contain p-5">
              {groupedSlides.map(([systemName, items]) => (
                <div key={systemName} className="space-y-2">
                  <p className="px-1 text-xs font-medium text-[#8f8d88]">{systemName}</p>
                  <div className="space-y-1.5">
                    {items.map((slide) => {
                      const isActive = slide.id === activeSlide.id
                      const isSavedInBrief = slide.isOil
                        ? includeOilInBrief
                        : selectedMaintenanceIds.includes(slide.id)
                      return (
                        <button
                          key={slide.id}
                          type="button"
                          aria-current={isActive ? 'true' : undefined}
                          onClick={() => {
                            setActiveSlideId(slide.id)
                            setCompDrawerOpen(false)
                          }}
                          className="oil-drawer-item cursor-pointer"
                        >
                          <span className="flex min-w-0 items-center gap-2">
                            {isSavedInBrief && (
                              <Check
                                className={`h-3.5 w-3.5 shrink-0 ${isActive ? 'text-emerald-700' : 'text-emerald-400'}`}
                                strokeWidth={2.2}
                                aria-hidden="true"
                              />
                            )}
                            <span className="truncate">{slide.shortLabel}</span>
                          </span>
                          <span className="oil-drawer-meta shrink-0 font-mono text-[11px] tabular-nums">
                            ~{slide.intervalKm.toLocaleString('id-ID')} km
                          </span>
                        </button>
                      )
                    })}
                  </div>
                </div>
              ))}
            </div>
          </aside>
        </div>
      )}
    </section>
  )
}
