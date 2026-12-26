import { useState } from 'react'
import { Clock, Check, Package, MessageCircle, Info } from 'lucide-react'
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
  const [activeCategory, setActiveCategory] = useState('all')

  const currentSchedule = oilSchedules[vehicleType] || oilSchedules.matic
  const selectedModel = currentSchedule.models.find((m) => m.id === modelId) || currentSchedule.models[0]
  const isOtherModel = Boolean(selectedModel?.isOther)
  const activeVehicleLabel = resolveVehicleModelLabel(vehicleType, modelId, customModelName)
  const customPlaceholder = CUSTOM_PLACEHOLDERS[vehicleType] || 'Contoh: Tulis merek & tipe motor...'

  const filteredServices = services.filter(
    (svc) =>
      isServiceAvailableForVehicle(svc, vehicleType, modelId) &&
      (activeCategory === 'all' || svc.category === activeCategory)
  )

  const selectedEntries = services
    .filter((svc) => isServiceAvailableForVehicle(svc, vehicleType, modelId) && Boolean(selectedServices[svc.id]))
    .map((svc) => {
      const optId = selectedServices[svc.id]
      const opt = svc.partOptions.find((o) => o.id === optId) || svc.partOptions[0]
      return { svc, opt }
    })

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
    <section id="estimasi" className="py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-[0.14em] text-[var(--color-workshop-accent)] uppercase">
              03 / Paket & perbaikan
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--color-workshop-ink)] sm:text-4xl">
              Pilih paket servis & perbaikan
            </h2>
            <p className="mt-3 text-base text-[var(--color-workshop-muted)]">
              Fokus pada paket tune-up, spesialis injeksi/ECU, perbaikan mesin, kaki-kaki, hingga penanganan khusus. Untuk cek jadwal rutin per komponen, gunakan seksi 02 di atas.
            </p>
          </div>
          <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-800">
            <Info className="h-3.5 w-3.5" aria-hidden="true" />
            Estimasi Gambaran Umum
          </span>
        </div>

        {/* Vehicle Type & Model Selector */}
        <div className="mt-7 rounded-2xl border border-[var(--color-workshop-line)] bg-white p-4">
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
                    ? 'border-[var(--color-workshop-steel)] bg-[var(--color-workshop-steel)] text-white'
                    : 'border-[var(--color-workshop-line)] bg-white text-[var(--color-workshop-muted)] hover:border-[var(--color-workshop-steel)]/40 hover:text-[var(--color-workshop-ink)]'
                }`}
              >
                {cat.label}
              </button>
            )
          })}
        </div>

        <div className="mt-7 grid items-start gap-6 lg:grid-cols-12">
          {/* Service List */}
          <div className="grid gap-3 sm:grid-cols-2 lg:col-span-8">
            {filteredServices.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-[var(--color-workshop-line)] bg-white p-6 text-center text-sm text-[var(--color-workshop-muted)] sm:col-span-2">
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
                      ? 'border-[var(--color-workshop-accent)] bg-white shadow-sm ring-1 ring-[var(--color-workshop-accent)]/20'
                      : 'border-[var(--color-workshop-line)] bg-white hover:border-[var(--color-workshop-steel)]/40'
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
                            ? 'border-[var(--color-workshop-accent)] bg-[var(--color-workshop-accent)] text-white'
                            : 'border-stone-400 bg-white'
                        }`}
                      >
                        {isSelected && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
                      </span>
                      <div>
                        <h3 className="text-sm font-bold text-[var(--color-workshop-ink)]">
                          {svc.name}
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-[var(--color-workshop-muted)]">
                          {svc.description}
                        </p>
                        {svc.symptomHint && (
                          <p className="mt-2 rounded-lg bg-[var(--color-workshop-bg)]/80 px-2.5 py-1.5 text-[11px] leading-relaxed text-[var(--color-workshop-ink)]">
                            <span className="font-semibold text-[var(--color-workshop-accent)]">Cocok untuk:</span>{' '}
                            {svc.symptomHint}
                            {svc.requiresLiquidCooling && selectedModel?.liquidCooled === null
                              ? ' (Berlaku jika motor beradiator.)'
                              : ''}
                          </p>
                        )}
                      </div>
                    </button>
                  </div>

                  {/* Part options */}
                  <div className="mt-4 mb-4 flex flex-wrap gap-1.5">
                    {svc.partOptions.map((opt) => {
                      const optActive = isSelected && activeOpt?.id === opt.id
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          aria-pressed={optActive}
                          onClick={() => onChangePartOption(svc.id, opt.id)}
                          className={`rounded-lg border px-2.5 py-1 text-[11px] font-medium transition ${
                            optActive
                              ? 'border-[var(--color-workshop-steel)] bg-[var(--color-workshop-steel)] text-white'
                              : 'border-[var(--color-workshop-line)] bg-[var(--color-workshop-bg)] text-[var(--color-workshop-ink)] hover:border-[var(--color-workshop-steel)]/40'
                          }`}
                        >
                          {opt.label}
                        </button>
                      )
                    })}
                  </div>

                  <div className="mt-auto flex items-center justify-between border-t border-[var(--color-workshop-line)] pt-3.5 text-xs">
                    <span className="inline-flex items-center gap-1 text-[var(--color-workshop-muted)]">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      {svc.durationLabel || `~${svc.durationMinutes} mnt`}
                    </span>
                    <span className="font-bold text-[var(--color-workshop-steel)]">
                      {formatRupiahRange(combinedMin, combinedMax)}
                    </span>
                  </div>
                </article>
              )
            })}
          </div>

          {/* Summary Panel */}
          <aside className="sticky top-20 rounded-3xl border border-[var(--color-workshop-line)] bg-white p-6 shadow-sm lg:col-span-4">
            <h3 className="font-display text-xl font-bold text-[var(--color-workshop-ink)]">
              Ringkasan Estimasi
            </h3>
            <p className="mt-1 text-xs text-[var(--color-workshop-muted)]">
              Dipisah jelas agar tidak ada biaya tersembunyi sebelum motor dikerjakan.
            </p>
            <p className="mt-3 rounded-xl bg-[var(--color-workshop-bg)] px-3 py-2 text-xs text-[var(--color-workshop-muted)]">
              Motor: <strong className="text-[var(--color-workshop-ink)]">{activeVehicleLabel}</strong>
            </p>

            {selectedEntries.length === 0 ? (
              <div className="mt-5 rounded-2xl border border-dashed border-[var(--color-workshop-line)] bg-[var(--color-workshop-bg)]/60 p-5 text-center text-xs text-[var(--color-workshop-muted)]">
                Belum ada layanan dipilih. Centang satu atau beberapa layanan di sebelah kiri untuk menghitung estimasi.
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
                  <div className="mt-2 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                    <span className="text-xs font-medium text-[var(--color-workshop-muted)]">
                      Estimasi Total
                    </span>
                    <span className="whitespace-nowrap text-base font-bold text-[var(--color-workshop-accent)]">
                      {formatRupiahRange(totals.min, totals.max)}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={onOpenBrief}
                  className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--color-workshop-accent)] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[var(--color-workshop-accent-hover)]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Tinjau & Kirim ke WhatsApp
                </button>
              </div>
            )}

            <p className="mt-4 text-[11px] leading-relaxed text-[var(--color-workshop-muted)]">
              * Angka di atas adalah estimasi gambaran umum (jasa + opsi part). Harga pasti selalu dikonfirmasi mekanik setelah pemeriksaan fisik.
            </p>
          </aside>
        </div>

        {/* Spare Part Availability Catalog */}
        <div className="mt-12 rounded-3xl border border-[var(--color-workshop-line)] bg-white p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="flex items-start gap-2 text-lg font-bold text-[var(--color-workshop-ink)]">
                <Package className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-workshop-steel)]" aria-hidden="true" />
                Katalog Kategori Spare Part Umum
              </h3>
              <p className="mt-1 text-xs text-[var(--color-workshop-muted)]">
                Stok berubah mengikuti pemakaian harian. Konfirmasi tipe motor Anda lewat WhatsApp sebelum berkunjung.
              </p>
            </div>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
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
      </div>
    </section>
  )
}
