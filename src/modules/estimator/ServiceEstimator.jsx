import { useState } from 'react'
import { Clock, Check, Package, MessageCircle, Info, ChevronDown } from 'lucide-react'
import {
  serviceCategories,
  services,
  isServiceAvailableForVehicle,
  sparePartCatalog,
  formatRupiahRange,
} from '../../data/services.js'
import { oilSchedules, resolveVehicleModelLabel } from '../../data/oilSchedule.js'

const CUSTOM_PLACEHOLDERS = {
  matic: 'Contoh: Vespa Sprint, Suzuki Burgman...',
  bebek: 'Contoh: Honda Astrea, Suzuki Shogun...',
  sport: 'Contoh: Kawasaki W175, Honda Tiger...',
}

function formatDuration(minutes) {
  if (!minutes || minutes <= 0) return '~0 menit'
  if (minutes < 60) return `~${minutes} menit`
  const hours = Math.floor(minutes / 60)
  const remainder = minutes % 60
  if (remainder === 0) return `~${hours} jam`
  return `~${hours} jam ${remainder} menit`
}

export default function ServiceEstimator({
  vehicleType,
  onChangeVehicleType,
  modelId,
  onChangeModelId,
  customModelName,
  onChangeCustomModelName,
  selectedServices,
  onToggleService,
  onChangePartOption,
  onOpenBrief,
}) {
  const [activeCategory, setActiveCategory] = useState('paket')
  const [expandedIds, setExpandedIds] = useState({})
  const [showPartsCatalog, setShowPartsCatalog] = useState(false)

  const toggleDetail = (id) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  const currentSchedule = oilSchedules[vehicleType] || oilSchedules.matic
  const selectedModel = currentSchedule.models.find((m) => m.id === modelId) || currentSchedule.models[0]
  const isOtherModel = Boolean(selectedModel?.isOther)
  const activeVehicleLabel = resolveVehicleModelLabel(vehicleType, modelId, customModelName)
  const customPlaceholder = CUSTOM_PLACEHOLDERS[vehicleType] || 'Contoh: Tulis merek & tipe motor...'

  const availableServices = services.filter((svc) =>
    isServiceAvailableForVehicle(svc, vehicleType, modelId)
  )

  const filteredServices = availableServices.filter(
    (svc) => activeCategory === 'all' || svc.category === activeCategory
  )

  const selectedEntries = availableServices
    .filter((svc) => Boolean(selectedServices[svc.id]))
    .map((svc) => {
      const optId = selectedServices[svc.id]
      const opt = svc.partOptions.find((o) => o.id === optId) || svc.partOptions[0]
      return { svc, opt }
    })

  const categoryCounts = serviceCategories.reduce((acc, cat) => {
    acc[cat.id] =
      cat.id === 'all'
        ? availableServices.length
        : availableServices.filter((svc) => svc.category === cat.id).length
    return acc
  }, {})

  const totals = selectedEntries.reduce(
    (acc, { svc, opt }) => ({
      min: acc.min + (svc.serviceFeeMin || 0) + (opt?.priceMin || 0),
      max: acc.max + (svc.serviceFeeMax || 0) + (opt?.priceMax || 0),
      sameDayMinutes: acc.sameDayMinutes + (svc.isMultiDay ? 0 : svc.durationMinutes || 0),
      multiDayLabels:
        svc.isMultiDay && svc.durationLabel
          ? [...acc.multiDayLabels, svc.durationLabel]
          : acc.multiDayLabels,
    }),
    { min: 0, max: 0, sameDayMinutes: 0, multiDayLabels: [] }
  )

  const totalDurationLabel =
    totals.multiDayLabels.length === 0
      ? formatDuration(totals.sameDayMinutes)
      : totals.sameDayMinutes === 0
        ? totals.multiDayLabels.join(' + ')
        : `${formatDuration(totals.sameDayMinutes)} + inap (${totals.multiDayLabels.join(', ')})`

  return (
    <section id="estimasi" className="workshop-chapter">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="chapter-title">
            <p className="text-xs font-bold tracking-[0.14em] text-[var(--color-workshop-accent)] uppercase">
              03 / Paket & perbaikan
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--color-workshop-ink)] sm:text-4xl">
              Pilih paket servis & perbaikan
            </h2>
            <p className="mt-3 text-base text-[var(--color-workshop-muted)]">
              Paket tune-up, injeksi/ECU, mesin, hingga kaki-kaki.
            </p>
          </div>
          <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-800">
            <Info className="h-3.5 w-3.5" aria-hidden="true" />
            Estimasi Gambaran Umum
          </span>
        </div>

        {/* Vehicle Type & Model Selector */}
        <div className="mt-7 rounded-2xl border border-[var(--color-workshop-line)] bg-[var(--color-workshop-surface)] p-4">
          <div className={`grid gap-3 sm:grid-cols-2 ${isOtherModel ? 'lg:grid-cols-3' : ''}`}>
            <div>
              <label
                htmlFor="estimator-vehicle-type"
                className="mb-1.5 block text-xs font-bold tracking-wider text-[var(--color-workshop-steel)] uppercase"
              >
                Jenis Motor
              </label>
              <select
                id="estimator-vehicle-type"
                value={vehicleType}
                onChange={(e) => onChangeVehicleType?.(e.target.value)}
                className="w-full rounded-xl border border-[var(--color-workshop-line)] bg-[var(--color-workshop-bg)]/60 px-3.5 py-2.5 text-sm font-medium text-[var(--color-workshop-ink)] outline-none focus:border-[var(--color-workshop-steel)]"
              >
                <option value="matic">Matic</option>
                <option value="bebek">Manual / Bebek (Gigi Tanpa Kopling)</option>
                <option value="sport">Sport / Manual Kopling</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="estimator-vehicle-model"
                className="mb-1.5 block text-xs font-bold tracking-wider text-[var(--color-workshop-steel)] uppercase"
              >
                Merek & Model Motor
              </label>
              <select
                id="estimator-vehicle-model"
                value={selectedModel?.id || ''}
                onChange={(e) => onChangeModelId?.(e.target.value)}
                className="w-full rounded-xl border border-[var(--color-workshop-line)] bg-[var(--color-workshop-bg)]/60 px-3.5 py-2.5 text-sm font-medium text-[var(--color-workshop-ink)] outline-none focus:border-[var(--color-workshop-steel)]"
              >
                {currentSchedule.models.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.name}
                  </option>
                ))}
              </select>
            </div>

            {isOtherModel && (
              <div className="sm:col-span-2 lg:col-span-1">
                <label
                  htmlFor="estimator-custom-model"
                  className="mb-1.5 block text-xs font-bold tracking-wider text-[var(--color-workshop-steel)] uppercase"
                >
                  Tulis Merek / Model Lainnya
                </label>
                <input
                  id="estimator-custom-model"
                  type="text"
                  maxLength={60}
                  value={customModelName}
                  onChange={(e) => onChangeCustomModelName?.(e.target.value)}
                  placeholder={customPlaceholder}
                  className="w-full rounded-xl border border-[var(--color-workshop-line)] bg-[var(--color-workshop-bg)]/60 px-3.5 py-2.5 text-sm font-medium text-[var(--color-workshop-ink)] outline-none focus:border-[var(--color-workshop-steel)]"
                />
              </div>
            )}
          </div>
        </div>

        {/* Category Filter */}
        <div className="mt-5 flex flex-wrap gap-2">
          {serviceCategories.map((cat) => {
            const active = cat.id === activeCategory
            return (
              <button
                key={cat.id}
                type="button"
                aria-pressed={active}
                onClick={() => setActiveCategory(cat.id)}
                className={`rounded-full border px-4 py-1.5 text-xs font-semibold transition sm:text-sm ${
                  active
                    ? 'border-[var(--color-workshop-steel)] chapter-selected'
                    : 'border-[var(--color-workshop-line)] bg-[var(--color-workshop-surface)] text-[var(--color-workshop-muted)] hover:border-[var(--color-workshop-steel)]/40 hover:text-[var(--color-workshop-ink)]'
                }`}
              >
                {cat.label} ({categoryCounts[cat.id] ?? 0})
              </button>
            )
          })}
        </div>

        <div className="mt-7 grid items-start gap-6 lg:grid-cols-12">
          {/* Service List */}
          <div className="grid items-start gap-3 sm:grid-cols-2 lg:col-span-8">
            {filteredServices.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-[var(--color-workshop-line)] bg-[var(--color-workshop-surface)] p-6 text-center text-sm text-[var(--color-workshop-muted)] sm:col-span-2">
                Tidak ada layanan pada kategori ini untuk jenis motor yang dipilih.
              </div>
            ) : filteredServices.map((svc) => {
              const selectedOptId = selectedServices[svc.id]
              const isSelected = Boolean(selectedOptId)
              const activeOpt = svc.partOptions.find((o) => o.id === selectedOptId) || svc.partOptions[0]
              const combinedMin = (svc.serviceFeeMin || 0) + (activeOpt?.priceMin || 0)
              const combinedMax = (svc.serviceFeeMax || 0) + (activeOpt?.priceMax || 0)

              return (
                <article
                  key={svc.id}
                  className={`flex flex-col rounded-2xl border p-5 transition ${
                    isSelected
                      ? 'border-[var(--color-workshop-accent)] bg-[var(--color-workshop-surface)] shadow-sm ring-1 ring-[var(--color-workshop-accent)]/20'
                      : 'border-[var(--color-workshop-line)] bg-[var(--color-workshop-surface)] hover:border-[var(--color-workshop-steel)]/40'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <button
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => onToggleService(svc.id, svc.partOptions[0]?.id)}
                      className="flex flex-1 items-start gap-3 text-left"
                    >
                      <span
                        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition ${
                          isSelected
                            ? 'border-[var(--color-workshop-accent)] chapter-selected'
                            : 'border-stone-400 bg-[var(--color-workshop-surface)]'
                        }`}
                      >
                        {isSelected && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
                      </span>
                      <div>
                        <h3 className="text-sm font-bold text-[var(--color-workshop-ink)]">
                          {svc.name}
                        </h3>
                        {svc.symptomHint && (
                          <p className="mt-1 text-xs leading-relaxed text-[var(--color-workshop-muted)]">
                            {svc.symptomHint}
                          </p>
                        )}
                      </div>
                    </button>
                  </div>

                  {/* Part options: equal 2-column full-width tiles */}
                  <div className="mt-3 mb-2 grid grid-cols-1 gap-2 min-[350px]:grid-cols-2">
                    {svc.partOptions.map((opt) => {
                      const optActive = isSelected && activeOpt?.id === opt.id
                      const hasExtraPrice = (opt.priceMin || 0) > 0 || (opt.priceMax || 0) > 0
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          aria-pressed={optActive}
                          onClick={() => onChangePartOption(svc.id, opt.id)}
                          className={`flex w-full flex-col items-start justify-center gap-0.5 rounded-lg border px-3 py-2 text-left transition ${
                            optActive
                              ? 'border-[var(--color-workshop-steel)] chapter-selected'
                              : 'border-[var(--color-workshop-line)] bg-[var(--color-workshop-bg)] text-[var(--color-workshop-ink)] hover:border-[var(--color-workshop-steel)]/40'
                          }`}
                        >
                          <span className="text-xs font-semibold leading-snug">{opt.label}</span>
                          <span
                            className={`text-[11px] leading-tight ${
                              optActive ? 'opacity-80' : 'text-[var(--color-workshop-muted)]'
                            }`}
                          >
                            {hasExtraPrice
                              ? `+ ${formatRupiahRange(opt.priceMin, opt.priceMax)}`
                              : 'Termasuk jasa'}
                          </span>
                        </button>
                      )
                    })}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--color-workshop-line)] pt-2 text-xs">
                    <div className="flex items-center gap-2">
                      <span className="inline-flex items-center gap-1 text-[var(--color-workshop-muted)]">
                        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                        {svc.durationLabel || `~${svc.durationMinutes} mnt`}
                      </span>
                      <span className="text-[var(--color-workshop-line)]" aria-hidden="true">·</span>
                      <button
                        type="button"
                        aria-expanded={Boolean(expandedIds[svc.id])}
                        onClick={() => toggleDetail(svc.id)}
                        className="inline-flex cursor-pointer items-center gap-0.5 font-semibold text-[var(--color-workshop-accent)] hover:underline"
                      >
                        {expandedIds[svc.id] ? 'Tutup' : 'Detail'}
                        <ChevronDown
                          aria-hidden="true"
                          className={`h-3.5 w-3.5 transition-transform duration-200 ${
                            expandedIds[svc.id] ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                    </div>
                    <span className="font-bold text-[var(--color-workshop-steel)]">
                      {formatRupiahRange(combinedMin, combinedMax)}
                    </span>
                  </div>

                  {expandedIds[svc.id] && (
                    <p className="mt-1 rounded-lg bg-[var(--color-workshop-bg)]/80 px-3 py-2 text-xs leading-relaxed text-[var(--color-workshop-muted)]">
                      {svc.description}
                      {svc.requiresLiquidCooling && selectedModel?.liquidCooled === null
                        ? ' (Berlaku jika motor beradiator.)'
                        : ''}
                    </p>
                  )}
                </article>
              )
            })}
          </div>

          {/* Summary Panel */}
          <aside className="sticky top-20 rounded-3xl border border-[var(--color-workshop-line)] bg-[var(--color-workshop-surface)] p-6 shadow-sm lg:col-span-4">
            <h3 className="font-display text-xl font-bold text-[var(--color-workshop-ink)]">
              Ringkasan Estimasi
            </h3>
            <p className="mt-3 rounded-xl bg-[var(--color-workshop-bg)] px-3 py-2 text-xs text-[var(--color-workshop-muted)]">
              Motor: <strong className="text-[var(--color-workshop-ink)]">{activeVehicleLabel}</strong>
            </p>

            {selectedEntries.length === 0 ? (
              <div className="mt-5 rounded-2xl border border-dashed border-[var(--color-workshop-line)] bg-[var(--color-workshop-bg)]/60 p-5 text-center text-xs text-[var(--color-workshop-muted)]">
                Centang layanan di kiri untuk hitung estimasi.
              </div>
            ) : (
              <div className="mt-5 space-y-3">
                <ul className="space-y-2 text-xs">
                  {selectedEntries.map(({ svc, opt }) => (
                    <li
                      key={svc.id}
                      className="flex items-start justify-between gap-2 rounded-xl bg-[var(--color-workshop-bg)] p-2.5"
                    >
                      <div>
                        <p className="font-bold text-[var(--color-workshop-ink)]">{svc.name}</p>
                        <p className="text-[11px] text-[var(--color-workshop-muted)]">{opt?.label}</p>
                      </div>
                      <span className="shrink-0 text-right font-semibold text-[var(--color-workshop-steel)]">
                        {svc.durationLabel || `~${svc.durationMinutes}m`}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="border-t border-[var(--color-workshop-line)] pt-3">
                  <div className="flex items-start justify-between gap-2 text-xs text-[var(--color-workshop-muted)]">
                    <span className="shrink-0">Perkiraan Durasi</span>
                    <span className="text-right font-bold text-[var(--color-workshop-ink)]">{totalDurationLabel}</span>
                  </div>
                  <div className="mt-2 flex items-baseline justify-between gap-2">
                    <span className="text-xs font-medium text-[var(--color-workshop-muted)]">
                      Estimasi Total
                    </span>
                    <span className="text-base font-bold text-[var(--color-workshop-accent)]">
                      {formatRupiahRange(totals.min, totals.max)}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={onOpenBrief}
                  className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-xl chapter-selected px-4 py-3 text-sm font-semibold transition"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Tinjau & Kirim ke WhatsApp
                </button>
              </div>
            )}

            <p className="mt-4 text-[11px] leading-relaxed text-[var(--color-workshop-muted)]">
              * Estimasi gambaran umum (jasa + part). Harga final dicek mekanik.
            </p>
          </aside>
        </div>

        {/* Collapsible Spare Part Availability Catalog */}
        <div className="mt-12 rounded-3xl border border-[var(--color-workshop-line)] bg-[var(--color-workshop-surface)] p-4 sm:p-6">
          <button
            type="button"
            aria-expanded={showPartsCatalog}
            onClick={() => setShowPartsCatalog((v) => !v)}
            className="flex min-h-[44px] w-full cursor-pointer items-center justify-between gap-3 text-left"
          >
            <span className="flex items-center gap-2 text-base font-bold text-[var(--color-workshop-ink)] sm:text-lg">
              <Package className="h-5 w-5 shrink-0 text-[var(--color-workshop-steel)]" aria-hidden="true" />
              Stok Spare Part Umum ({sparePartCatalog.length} kategori)
            </span>
            <span className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold text-[var(--color-workshop-steel)]">
              {showPartsCatalog ? 'Tutup' : 'Lihat daftar'}
              <ChevronDown
                aria-hidden="true"
                className={`h-4 w-4 transition-transform duration-200 ${
                  showPartsCatalog ? 'rotate-180' : ''
                }`}
              />
            </span>
          </button>

          {showPartsCatalog && (
            <div className="mt-4 border-t border-[var(--color-workshop-line)] pt-4">
              <p className="mb-4 text-xs text-[var(--color-workshop-muted)]">
                Konfirmasi ketersediaan tipe motor Anda via WhatsApp sebelum datang.
              </p>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {sparePartCatalog.map((part) => (
                  <div
                    key={part.id}
                    className="rounded-xl border border-[var(--color-workshop-line)] bg-[var(--color-workshop-bg)]/50 p-3.5"
                  >
                    <span className="text-[10px] font-bold tracking-wider text-[var(--color-workshop-accent)] uppercase">
                      {part.category}
                    </span>
                    <p className="mt-0.5 text-sm font-semibold text-[var(--color-workshop-ink)]">
                      {part.name}
                    </p>
                    <p className="mt-1 text-xs text-[var(--color-workshop-muted)]">{part.note}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
