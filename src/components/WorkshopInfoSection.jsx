import { useState } from 'react'
import {
  MapPin,
  Clock,
  CreditCard,
  ShieldCheck,
  ReceiptText,
  PackageCheck,
  MessagesSquare,
  ChevronDown,
  ExternalLink,
  Users,
} from 'lucide-react'

const COMMITMENT_ICONS = {
  'shield-check': ShieldCheck,
  'receipt-text': ReceiptText,
  'package-check': PackageCheck,
  'messages-square': MessagesSquare,
}

const LEVEL_STYLES = {
  lengang: { badge: 'bg-emerald-50 text-emerald-800 border-emerald-200', bar: 'bg-emerald-600' },
  sedang: { badge: 'bg-amber-50 text-amber-800 border-amber-200', bar: 'bg-amber-500' },
  ramai: { badge: 'bg-red-50 text-red-800 border-red-200', bar: 'bg-[#c4512d]' },
}

export default function WorkshopInfoSection({ workshop, liveStatus }) {
  const [openFaq, setOpenFaq] = useState(0)

  return (
    <section
      id="info-bengkel"
      className="border-t border-[var(--color-workshop-line)] bg-white py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="max-w-2xl">
          <p className="text-xs font-bold tracking-[0.14em] text-[var(--color-workshop-accent)] uppercase">
            04 / Info bengkel
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--color-workshop-ink)] sm:text-4xl">
            Rencanakan kunjungan
          </h2>
          <p className="mt-3 text-base text-[var(--color-workshop-muted)]">
            Lihat jam buka, lokasi, dan cara kerja bengkel sebelum berangkat.
          </p>
        </div>

        {/* 4 Commitments */}
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {workshop.commitments.map((item, idx) => {
            const Icon = COMMITMENT_ICONS[item.icon] || ShieldCheck
            return (
              <article
                key={item.title}
                className="rounded-2xl border border-[var(--color-workshop-line)] bg-[var(--color-workshop-bg)]/60 p-5 transition hover:-translate-y-0.5 hover:bg-white hover:shadow-sm"
              >
                <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--color-workshop-steel)] text-white">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </div>
                <p className="text-[11px] font-bold tracking-wider text-[var(--color-workshop-accent)] uppercase">
                  Komitmen 0{idx + 1}
                </p>
                <h3 className="mt-1 text-base font-bold text-[var(--color-workshop-ink)]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-workshop-muted)]">
                  {item.description}
                </p>
              </article>
            )
          })}
        </div>

        {/* Hours, Crowd Pattern & Location */}
        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          {/* Hours & Crowd */}
          <div className="rounded-3xl border border-[var(--color-workshop-line)] bg-[var(--color-workshop-bg)] p-6 lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="flex items-center gap-2 text-lg font-bold text-[var(--color-workshop-ink)]">
                <Clock className="h-5 w-5 text-[var(--color-workshop-steel)]" aria-hidden="true" />
                Jam Buka & Pola Keramaian
              </h3>
              <span
                className={`rounded-full border px-3 py-0.5 text-xs font-semibold ${
                  liveStatus.isOpen
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                    : liveStatus.label === 'Sedang Istirahat'
                      ? 'border-amber-200 bg-amber-50 text-amber-800'
                      : 'border-stone-300 bg-white text-stone-700'
                }`}
              >
                {liveStatus.label} · {liveStatus.dayName}
              </span>
            </div>

            <div className="mt-4 divide-y divide-[var(--color-workshop-line)] rounded-2xl border border-[var(--color-workshop-line)] bg-white px-4">
              {workshop.hoursSummary.map((row) => (
                <div
                  key={row.days}
                  className="flex flex-col gap-0.5 py-3 text-sm sm:flex-row sm:items-center sm:justify-between sm:gap-4"
                >
                  <span className="font-medium text-[var(--color-workshop-ink)]">{row.days}</span>
                  <span className="shrink-0 font-semibold text-[var(--color-workshop-steel)] sm:text-right">
                    {row.time}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-5">
              <p className="mb-3 flex items-center gap-1.5 text-xs font-bold tracking-wider text-[var(--color-workshop-muted)] uppercase">
                <Users className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                Pola Umum Antrean (Gambaran Pemilik)
              </p>
              <div className="space-y-3">
                {workshop.crowdPattern.map((slot) => {
                  const st = LEVEL_STYLES[slot.level] || LEVEL_STYLES.sedang
                  return (
                    <div key={slot.window} className="rounded-xl border border-[var(--color-workshop-line)] bg-white p-3">
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="font-bold text-[var(--color-workshop-ink)]">{slot.window} WIB</span>
                        <span className={`rounded-full border px-2 py-0.5 font-semibold capitalize ${st.badge}`}>
                          {slot.level}
                        </span>
                      </div>
                      <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-stone-100">
                        <div
                          className={`h-full rounded-full ${st.bar}`}
                          style={{ width: `${slot.percent}%` }}
                        />
                      </div>
                      <p className="mt-1.5 text-xs text-[var(--color-workshop-muted)]">{slot.note}</p>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>

          {/* Location & Payment */}
          <div className="flex flex-col justify-between gap-6 rounded-3xl border border-[var(--color-workshop-line)] bg-[var(--color-workshop-steel)] p-6 text-white lg:col-span-6">
            <div>
              <p className="text-xs font-bold tracking-[0.14em] text-[#f0a58a] uppercase">
                Lokasi & Pembayaran
              </p>
              <h3 className="mt-2 flex items-start gap-2.5 font-display text-2xl font-semibold">
                <MapPin className="mt-1 h-6 w-6 shrink-0 text-[#f0a58a]" aria-hidden="true" />
                {workshop.brandName}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-white/85">{workshop.address}</p>
              <p className="mt-1.5 text-xs text-white/65">{workshop.landmark}</p>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={workshop.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-[var(--color-workshop-steel)] transition hover:bg-stone-100"
                >
                  Buka Google Maps
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href="#estimasi"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-white/20"
                >
                  Lihat Estimasi Servis
                </a>
              </div>
            </div>

            <div className="rounded-2xl border border-white/15 bg-white/10 p-4">
              <p className="flex items-center gap-2 text-xs font-bold tracking-wider text-white/80 uppercase">
                <CreditCard className="h-4 w-4 text-[#f0a58a]" aria-hidden="true" />
                Metode Pembayaran di Tempat
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {workshop.paymentMethods.map((method) => (
                  <span
                    key={method}
                    className="rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-white"
                  >
                    {method}
                  </span>
                ))}
              </div>
              <p className="mt-2.5 text-xs leading-relaxed text-white/70">
                Tidak ada pembayaran otomatis di website. Biaya akhir selalu dibayar setelah pemeriksaan fisik dan pengerjaan disetujui pelanggan.
              </p>
            </div>
          </div>
        </div>

        {/* FAQ */}
        <div className="mt-14 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="text-xs font-bold tracking-[0.14em] text-[var(--color-workshop-accent)] uppercase">
              Pertanyaan Umum
            </p>
            <h3 className="mt-2 font-display text-2xl font-bold text-[var(--color-workshop-ink)]">
              Hal yang sering ditanyakan sebelum datang
            </h3>
            <p className="mt-2 text-sm text-[var(--color-workshop-muted)]">
              Membantu mengurangi tanya-jawab berulang di chat agar mekanik bisa fokus menangani motor Anda.
            </p>
          </div>

          <div className="space-y-2.5 lg:col-span-8">
            {workshop.faqs.map((faq, idx) => {
              const isOpen = openFaq === idx
              return (
                <div
                  key={faq.question}
                  className="overflow-hidden rounded-2xl border border-[var(--color-workshop-line)] bg-[var(--color-workshop-bg)]/50 transition"
                >
                  <button
                    id={`faq-btn-${idx}`}
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${idx}`}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left"
                  >
                    <div>
                      <span className="block text-[11px] font-semibold text-[var(--color-workshop-accent)] uppercase">
                        {faq.category}
                      </span>
                      <span className="mt-0.5 block text-sm font-bold text-[var(--color-workshop-ink)]">
                        {faq.question}
                      </span>
                    </div>
                    <ChevronDown
                      aria-hidden="true"
                      className={`h-5 w-5 shrink-0 text-[var(--color-workshop-muted)] transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div
                      id={`faq-panel-${idx}`}
                      role="region"
                      aria-labelledby={`faq-btn-${idx}`}
                      className="border-t border-[var(--color-workshop-line)] bg-white px-5 py-4 text-sm leading-relaxed text-[var(--color-workshop-muted)]"
                    >
                      {faq.answer}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
