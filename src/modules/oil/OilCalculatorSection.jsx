import { useEffect, useMemo, useState } from 'react'
import { CalendarPlus, Check, Plus, CheckCircle2, AlertTriangle, AlertOctagon, Info } from 'lucide-react'
import { oilSchedules, usagePresetOptions, resolveVehicleModelLabel } from '../../data/oilSchedule.js'
import {
  getMaintenanceItems,
  evaluateMaintenanceByOdometer,
  MAINTENANCE_DISCLAIMER,
} from '../../data/maintenanceSchedule.js'
import { calculateOilStatus } from '../../utils/oilCalculator.js'
import { downloadOilReminderICS } from '../../utils/icsGenerator.js'

const STORAGE_KEY = 'bengkel_oil_draft_v1'

function defaultDateAgo(daysAgo = 45) {
  const d = new Date()
  d.setDate(d.getDate() - daysAgo)
  return d.toISOString().slice(0, 10)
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
    if (typeof parsed.lastChangeDate === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(parsed.lastChangeDate)) {
      draft.lastChangeDate = parsed.lastChangeDate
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
    if (typeof parsed.odometerKm === 'string' && /^\d{1,6}$/.test(parsed.odometerKm.trim())) {
      const odo = Number(parsed.odometerKm.trim())
      if (Number.isFinite(odo) && odo >= 1 && odo <= 500000) {
        draft.odometerKm = String(Math.round(odo))
      }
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
    pill: 'bg-amber-600 text-white',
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
  const [lastChangeDate, setLastChangeDate] = useState(saved?.lastChangeDate || defaultDateAgo(45))
  const [usageMode, setUsageMode] = useState(saved?.usageMode || 'daily')
  const [dailyKm, setDailyKm] = useState(saved?.dailyKm ?? 15)
  const [weeklyTrips, setWeeklyTrips] = useState(saved?.weeklyTrips ?? 6)
  const [kmPerTrip, setKmPerTrip] = useState(saved?.kmPerTrip ?? 12)
  const [odometerKm, setOdometerKm] = useState(saved?.odometerKm || '')
  const [icsSaved, setIcsSaved] = useState(false)

  const currentSchedule = oilSchedules[vehicleType] || oilSchedules.matic

  const selectedModel = currentSchedule.models.find(m => m.id === modelId) || currentSchedule.models[0]

  const { items: maintenanceItems, coolingSummary } = useMemo(
    () => getMaintenanceItems(vehicleType, modelId),
    [vehicleType, modelId]
  )
  const activeVehicleLabel = resolveVehicleModelLabel(vehicleType, modelId, customModelName)

  // Restore saved vehicle selection once on mount
  useEffect(() => {
    if (!saved) return
    if (saved.vehicleType) onChangeVehicleType?.(saved.vehicleType)
    if (saved.modelId) onChangeModelId?.(saved.modelId)
    if (saved.customModelName) onChangeCustomModelName?.(saved.customModelName)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const result = useMemo(
    () =>
      calculateOilStatus({
        vehicleType,
        modelId,
        customModelName,
        lastChangeDate,
        usageMode,
        dailyKm,
        weeklyTrips,
        kmPerTrip,
      }),
    [vehicleType, modelId, customModelName, lastChangeDate, usageMode, dailyKm, weeklyTrips, kmPerTrip]
  )

  useEffect(() => {
    onResultChange?.(result)
  }, [result, onResultChange])

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ vehicleType, modelId, customModelName, lastChangeDate, usageMode, dailyKm, weeklyTrips, kmPerTrip, odometerKm })
      )
    } catch {
      // Ignore storage errors (private mode)
    }
  }, [vehicleType, modelId, customModelName, lastChangeDate, usageMode, dailyKm, weeklyTrips, kmPerTrip, odometerKm])

  const ui = result.valid ? STATUS_UI[result.status] || STATUS_UI.hijau : STATUS_UI.hijau
  const StatusIcon = ui.icon

  const formattedRecDate = result.valid
    ? new Intl.DateTimeFormat('id-ID', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      }).format(result.recommendedDate)
    : '-'

  const handleDownloadICS = () => {
    if (!result.valid) return
    downloadOilReminderICS({
      brandName: workshop.brandName,
      modelName: result.modelName,
      recommendedDate: result.recommendedDate,
      estimatedKm: result.estimatedKm,
      intervalKm: result.intervalKm,
    })
    setIcsSaved(true)
    setTimeout(() => setIcsSaved(false), 3000)
  }

  return (
    <section
      id="cek-oli"
      className="border-y border-[var(--color-workshop-line)] bg-white py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-bold tracking-[0.14em] text-[var(--color-workshop-accent)] uppercase">
            02 / Perawatan
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--color-workshop-ink)] sm:text-4xl">
            Perawatan berkala motor Anda
          </h2>
          <p className="mt-3 text-base text-[var(--color-workshop-muted)]">
            Oli mesin hanya langkah awal. Cek jadwal ganti oli sekaligus daftar komponen lain yang wajib dirawat sesuai tipe motor.
          </p>
        </div>

        <div className="mt-8 grid items-start gap-6 lg:grid-cols-12">
          {/* Form Inputs */}
          <div className="space-y-5 rounded-3xl border border-[var(--color-workshop-line)] bg-[var(--color-workshop-bg)]/60 p-6 lg:col-span-6">
            {/* Vehicle Type */}
            <div>
              <label className="mb-2 block text-xs font-bold tracking-wider text-[var(--color-workshop-steel)] uppercase">
                1. Jenis Motor
              </label>
              <div className="grid grid-cols-3 gap-2">
                {Object.entries(oilSchedules).map(([id, cfg]) => {
                  const active = vehicleType === id
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => onChangeVehicleType(id)}
                      className={`rounded-xl border px-3 py-2.5 text-xs font-semibold transition ${
                        active
                          ? 'border-[var(--color-workshop-steel)] bg-[var(--color-workshop-steel)] text-white'
                          : 'border-[var(--color-workshop-line)] bg-white text-[var(--color-workshop-ink)] hover:border-[var(--color-workshop-steel)]/40'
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
                className="w-full rounded-xl border border-[var(--color-workshop-line)] bg-white px-3.5 py-2.5 text-sm font-medium text-[var(--color-workshop-ink)] outline-none focus:border-[var(--color-workshop-steel)]"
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
                    className="w-full rounded-xl border border-[var(--color-workshop-line)] bg-white px-3.5 py-2.5 text-sm font-medium text-[var(--color-workshop-ink)] outline-none focus:border-[var(--color-workshop-steel)]"
                  />
                </div>
              )}
              <p className="mt-2 text-sm text-[var(--color-workshop-muted)]">
                Acuan ganti oli sekitar {selectedModel.intervalKm.toLocaleString('id-ID')} km atau {selectedModel.intervalDays} hari.
              </p>
            </div>

            {/* Last change date */}
            <div>
              <label
                htmlFor="oil-date"
                className="mb-2 block text-xs font-bold tracking-wider text-[var(--color-workshop-steel)] uppercase"
              >
                3. Tanggal Terakhir Ganti Oli
              </label>
              <input
                id="oil-date"
                type="date"
                min="2000-01-01"
                max={new Date().toISOString().slice(0, 10)}
                value={lastChangeDate}
                onChange={(e) => setLastChangeDate(e.target.value)}
                className="w-full rounded-xl border border-[var(--color-workshop-line)] bg-white px-3.5 py-2.5 text-sm font-medium text-[var(--color-workshop-ink)] outline-none focus:border-[var(--color-workshop-steel)]"
              />
            </div>

            {/* Usage mode */}
            <div>
              <div className="mb-2 flex items-center justify-between gap-2">
                <span className="text-xs font-bold tracking-wider text-[var(--color-workshop-steel)] uppercase">
                  4. Perkiraan Pemakaian
                </span>
                <div className="inline-flex rounded-lg border border-[var(--color-workshop-line)] bg-white p-0.5 text-xs">
                  <button
                    type="button"
                    onClick={() => setUsageMode('daily')}
                    className={`rounded-md px-2.5 py-1 font-semibold ${
                      usageMode === 'daily'
                        ? 'bg-[var(--color-workshop-steel)] text-white'
                        : 'text-[var(--color-workshop-muted)]'
                    }`}
                  >
                    Harian
                  </button>
                  <button
                    type="button"
                    onClick={() => setUsageMode('weekly')}
                    className={`rounded-md px-2.5 py-1 font-semibold ${
                      usageMode === 'weekly'
                        ? 'bg-[var(--color-workshop-steel)] text-white'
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
                        onClick={() => setDailyKm(preset.kmPerDay)}
                        className={`rounded-xl border px-3 py-2 text-left text-xs font-medium transition ${
                          Number(dailyKm) === preset.kmPerDay
                            ? 'border-[var(--color-workshop-accent)] bg-[#faeae4] text-[#7a2c14]'
                            : 'border-[var(--color-workshop-line)] bg-white text-[var(--color-workshop-muted)] hover:border-stone-400'
                        }`}
                      >
                        {preset.label}
                      </button>
                    ))}
                  </div>
                  <div className="flex items-center gap-3 rounded-xl border border-[var(--color-workshop-line)] bg-white px-3.5 py-2.5">
                    <label htmlFor="daily-km" className="text-xs font-medium text-[var(--color-workshop-muted)]">
                      Atau isi manual:
                    </label>
                    <input
                      id="daily-km"
                      type="number"
                      min="1"
                      max="300"
                      value={dailyKm}
                      onChange={(e) => setDailyKm(Math.min(300, Math.max(1, Number(e.target.value) || 1)))}
                      className="w-20 rounded-lg border border-[var(--color-workshop-line)] px-2 py-1 text-center text-sm font-bold text-[var(--color-workshop-ink)] outline-none focus:border-[var(--color-workshop-steel)]"
                    />
                    <span className="text-xs font-semibold text-[var(--color-workshop-muted)]">km / hari</span>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-xl border border-[var(--color-workshop-line)] bg-white p-3">
                    <label htmlFor="weekly-trips" className="block text-xs text-[var(--color-workshop-muted)]">
                      Dipakai per minggu
                    </label>
                    <div className="mt-1.5 flex items-center gap-2">
                      <input
                        id="weekly-trips"
                        type="number"
                        min="1"
                        max="30"
                        value={weeklyTrips}
                        onChange={(e) => setWeeklyTrips(Math.min(30, Math.max(1, Number(e.target.value) || 1)))}
                        className="w-16 rounded-lg border border-[var(--color-workshop-line)] px-2 py-1 text-center text-sm font-bold"
                      />
                      <span className="text-xs font-medium text-[var(--color-workshop-muted)]">kali</span>
                    </div>
                  </div>
                  <div className="rounded-xl border border-[var(--color-workshop-line)] bg-white p-3">
                    <label htmlFor="km-per-trip" className="block text-xs text-[var(--color-workshop-muted)]">
                      Rata-rata jarak
                    </label>
                    <div className="mt-1.5 flex items-center gap-2">
                      <input
                        id="km-per-trip"
                        type="number"
                        min="1"
                        max="200"
                        value={kmPerTrip}
                        onChange={(e) => setKmPerTrip(Math.min(200, Math.max(1, Number(e.target.value) || 1)))}
                        className="w-16 rounded-lg border border-[var(--color-workshop-line)] px-2 py-1 text-center text-sm font-bold"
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
            {result.valid ? (
              <div className={`rounded-3xl border p-6 shadow-sm transition-colors ${ui.box}`}>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold tracking-wide uppercase ${ui.pill}`}>
                    <StatusIcon className="h-4 w-4" />
                    {result.status === 'hijau'
                      ? 'Hijau · Aman'
                      : result.status === 'kuning'
                        ? 'Kuning · Persiapan Ganti'
                        : 'Merah · Sudah Saatnya Ganti'}
                  </span>
                  <span className="text-xs font-semibold text-stone-600">{result.modelName}</span>
                </div>

                <h3 className={`mt-4 font-display text-2xl font-bold leading-snug ${ui.text}`}>
                  {result.headline}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-700">{result.advice}</p>

                {/* Progress Meter */}
                <div className="mt-5 rounded-2xl border border-black/10 bg-white/80 p-4">
                  <div className="mb-2 flex items-center justify-between text-xs font-semibold text-stone-700">
                    <span>Perkiraan tingkat pemakaian oli</span>
                    <span className="font-bold">{result.wearPercent}%</span>
                  </div>
                  <div className="h-3 w-full overflow-hidden rounded-full bg-stone-200">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${ui.bar}`}
                      style={{ width: `${result.wearPercent}%` }}
                    />
                  </div>
                  <div className="mt-4 grid grid-cols-3 gap-2 text-center">
                    <div className="rounded-xl bg-[var(--color-workshop-bg)] p-2.5">
                      <p className="text-[11px] text-[var(--color-workshop-muted)]">Estimasi Jarak</p>
                      <p className="mt-0.5 text-sm font-bold text-[var(--color-workshop-ink)]">
                        ~{result.estimatedKm.toLocaleString('id-ID')} km
                      </p>
                    </div>
                    <div className="rounded-xl bg-[var(--color-workshop-bg)] p-2.5">
                      <p className="text-[11px] text-[var(--color-workshop-muted)]">Hari Berlalu</p>
                      <p className="mt-0.5 text-sm font-bold text-[var(--color-workshop-ink)]">
                        {result.daysElapsed} hari
                      </p>
                    </div>
                    <div className="rounded-xl bg-[var(--color-workshop-bg)] p-2.5">
                      <p className="text-[11px] text-[var(--color-workshop-muted)]">Jadwal Berikut</p>
                      <p className="mt-0.5 text-xs font-bold text-[var(--color-workshop-ink)]">
                        {result.status === 'merah' ? 'Segera' : formattedRecDate}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Vehicle note */}
                <p className="mt-4 flex items-start gap-2 rounded-xl bg-white/70 p-3 text-xs leading-relaxed text-stone-700">
                  <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--color-workshop-steel)]" />
                  <span>{result.note}</span>
                </p>

                {/* Actions */}
                <div className="mt-5 flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={handleDownloadICS}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[var(--color-workshop-steel)] px-4 py-3 text-xs font-semibold text-white transition hover:opacity-90"
                  >
                    {icsSaved ? <Check className="h-4 w-4" /> : <CalendarPlus className="h-4 w-4" />}
                    {icsSaved ? 'File Pengingat Terunduh!' : 'Simpan Pengingat Kalender (.ics)'}
                  </button>
                  <button
                    type="button"
                    onClick={onToggleOilInBrief}
                    className={`inline-flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-3 text-xs font-semibold transition ${
                      includeOilInBrief
                        ? 'bg-emerald-700 text-white hover:bg-emerald-800'
                        : 'border border-stone-300 bg-white text-[var(--color-workshop-ink)] hover:border-[var(--color-workshop-accent)]'
                    }`}
                  >
                    {includeOilInBrief ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                    {includeOilInBrief ? 'Tercatat di Brief WA' : 'Sertakan ke Brief WA'}
                  </button>
                </div>

                <p className="mt-3 text-[11px] text-stone-600">
                  * Hasil adalah estimasi awal berbasis acuan umum (~{result.intervalKm.toLocaleString('id-ID')} km / {result.intervalDays} hari). Kondisi macet berat, medan nanjak, dan kualitas oli dapat mempercepat jadwal ganti.
                </p>
              </div>
            ) : (
              <div className="rounded-3xl border border-[var(--color-workshop-line)] bg-[var(--color-workshop-bg)] p-6 text-sm text-[var(--color-workshop-muted)]">
                Pilih tanggal terakhir ganti oli yang valid untuk melihat estimasi status oli motor Anda.
              </div>
            )}
          </div>
        </div>

        {/* Periodic Maintenance Checklist (Tailored to Vehicle Type & Cooling System) */}
        <div className="mt-12 border-t border-[var(--color-workshop-line)] pt-10">
          <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <h3 className="font-display text-2xl font-bold text-[var(--color-workshop-ink)] sm:text-3xl">
                Selain oli mesin, apa lagi yang perlu dirawat?
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--color-workshop-muted)]">
                Daftar khusus <strong className="text-[var(--color-workshop-ink)]">{activeVehicleLabel}</strong> ({coolingSummary}).
                Pilih komponen yang ingin sekalian dicek agar otomatis masuk ke ringkasan WhatsApp.
              </p>
            </div>

            <div className="w-full max-w-xs">
              <label
                htmlFor="maintenance-odometer"
                className="mb-1.5 block text-xs font-semibold text-[var(--color-workshop-steel)]"
              >
                Cek lewat odometer (opsional)
              </label>
              <div className="flex items-center gap-2">
                <div className="relative flex-1">
                  <input
                    id="maintenance-odometer"
                    type="number"
                    min="0"
                    max="500000"
                    inputMode="numeric"
                    value={odometerKm}
                    onChange={(e) => {
                      const raw = e.target.value.replace(/[^\d]/g, '').slice(0, 6)
                      if (!raw) {
                        setOdometerKm('')
                        return
                      }
                      const clamped = Math.min(500000, Number(raw))
                      setOdometerKm(String(clamped))
                    }}
                    placeholder="Misal: 12000"
                    className="min-h-[44px] w-full rounded-md border border-[var(--color-workshop-line)] bg-[var(--color-workshop-bg)]/60 py-2 pl-3.5 pr-11 text-sm font-medium text-[var(--color-workshop-ink)] outline-none focus:border-[var(--color-workshop-steel)]"
                  />
                  <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-[var(--color-workshop-muted)]">
                    km
                  </span>
                </div>
                {odometerKm && (
                  <button
                    type="button"
                    onClick={() => setOdometerKm('')}
                    className="min-h-[44px] cursor-pointer rounded-md border border-[var(--color-workshop-line)] bg-white px-3 text-xs font-semibold text-[var(--color-workshop-muted)] transition hover:border-[var(--color-workshop-steel)] hover:text-[var(--color-workshop-ink)]"
                  >
                    Hapus
                  </button>
                )}
              </div>
            </div>
          </div>

          <ul className="mt-6 divide-y divide-[var(--color-workshop-line)] border-y border-[var(--color-workshop-line)]">
            {maintenanceItems.map((item) => {
              const isSelected = selectedMaintenanceIds.includes(item.id)
              const odoStatus = evaluateMaintenanceByOdometer(item, odometerKm)
              return (
                <li
                  key={item.id}
                  className="flex flex-col justify-between gap-4 py-5 sm:flex-row sm:items-start"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h4 className="text-base font-bold text-[var(--color-workshop-ink)]">
                        {item.name}
                      </h4>
                      <span className="inline-flex items-center rounded-sm border border-[var(--color-workshop-line)] bg-[var(--color-workshop-bg)] px-2.5 py-0.5 text-xs font-semibold text-[var(--color-workshop-steel)]">
                        {item.action}
                      </span>
                      {odoStatus && (
                        <span
                          className={`inline-flex items-center rounded-sm border px-2.5 py-0.5 text-xs font-semibold ${
                            odoStatus.tone === 'due'
                              ? 'border-amber-200 bg-amber-50 text-[#9a3412]'
                              : 'border-emerald-200 bg-emerald-50 text-emerald-800'
                          }`}
                        >
                          {odoStatus.label}
                        </span>
                      )}
                    </div>

                    <p className="mt-1.5 text-sm font-semibold text-[var(--color-workshop-accent)]">
                      {item.intervalLabel}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--color-workshop-muted)] sm:text-sm">
                      {item.whyItMatters} <span className="font-medium text-[var(--color-workshop-ink)]">Tanda cek:</span> {item.warningSign}
                      {item.conditionalNote ? ` ${item.conditionalNote}` : ''}
                    </p>
                  </div>

                  <button
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => onToggleMaintenance?.(item.id)}
                    className={`inline-flex min-h-[44px] shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-md px-4 py-2 text-xs font-semibold transition sm:w-48 ${
                      isSelected
                        ? 'bg-emerald-700 text-white hover:bg-emerald-800'
                        : 'border border-[var(--color-workshop-line)] bg-white text-[var(--color-workshop-ink)] hover:border-[var(--color-workshop-steel)]'
                    }`}
                  >
                    {isSelected ? (
                      <>
                        <Check className="h-4 w-4" aria-hidden="true" />
                        Tercatat di Brief WA
                      </>
                    ) : (
                      <>
                        <Plus className="h-4 w-4" aria-hidden="true" />
                        Tambahkan ke Brief WA
                      </>
                    )}
                  </button>
                </li>
              )
            })}
          </ul>

          <p className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-[var(--color-workshop-muted)]">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-workshop-steel)]" aria-hidden="true" />
            <span>{MAINTENANCE_DISCLAIMER}</span>
          </p>
        </div>
      </div>
    </section>
  )
}
