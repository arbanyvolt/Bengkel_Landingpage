import { ArrowRight, Clock, ShieldCheck, MessageSquareText, Gauge, Compass } from 'lucide-react'
import { motorcycleTypes } from '../data/anatomy.js'

export default function Hero({ workshop, liveStatus, vehicleType, onChangeVehicleType }) {
  const activeVehicle = motorcycleTypes.find((m) => m.id === vehicleType) || motorcycleTypes[0]

  return (
    <section
      id="beranda"
      className="relative border-b border-[var(--color-workshop-line)] bg-[var(--color-workshop-bg)]"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-20">
        {/* Left column — Value proposition */}
        <div className="lg:col-span-7">
          <div className="mb-5 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--color-workshop-line)] bg-white px-3 py-1 text-xs font-semibold text-[var(--color-workshop-steel)]">
              <Clock className="h-3.5 w-3.5 text-[var(--color-workshop-accent)]" />
              {liveStatus.label} · {liveStatus.detail}
            </span>
            {workshop.isSampleData && (
              <span className="rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-[11px] font-semibold text-amber-800">
                Data Gambaran Umum (Prototipe)
              </span>
            )}
          </div>

          <h1 className="font-display text-4xl leading-[1.12] font-bold tracking-tight text-[var(--color-workshop-ink)] sm:text-5xl lg:text-[3.35rem]">
            Rawat motor harian lebih tenang, paham kondisi sebelum ke bengkel.
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--color-workshop-muted)] sm:text-lg">
            Tidak perlu bingung istilah teknis atau takut kaget biaya. Cek bagian motor lewat{' '}
            <strong className="font-semibold text-[var(--color-workshop-ink)]">
              anatomi 2D interaktif
            </strong>
            , pantau jadwal ganti oli, dan lihat estimasi servis sebelum menghubungi mekanik{' '}
            {workshop.brandName}.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#anatomi"
              className="inline-flex items-center gap-2 rounded-xl bg-[var(--color-workshop-accent)] px-5 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[var(--color-workshop-accent-hover)] active:translate-y-0"
            >
              <Compass className="h-4 w-4" />
              Eksplorasi Anatomi Motor 2D
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#cek-oli"
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--color-workshop-steel)]/20 bg-white px-5 py-3.5 text-sm font-semibold text-[var(--color-workshop-steel)] transition hover:-translate-y-0.5 hover:border-[var(--color-workshop-steel)]/40"
            >
              <Gauge className="h-4 w-4" />
              Cek Jadwal Ganti Oli
            </a>
          </div>

          <div className="mt-9 grid max-w-xl grid-cols-1 gap-3 border-t border-[var(--color-workshop-line)] pt-6 sm:grid-cols-3">
            <div className="flex items-start gap-2.5">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-workshop-steel)]" />
              <p className="text-xs leading-snug text-[var(--color-workshop-muted)]">
                <strong className="block font-semibold text-[var(--color-workshop-ink)]">
                  Konfirmasi Dulu
                </strong>
                Tanpa ganti part tanpa izin
              </p>
            </div>
            <div className="flex items-start gap-2.5">
              <Gauge className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-workshop-steel)]" />
              <p className="text-xs leading-snug text-[var(--color-workshop-muted)]">
                <strong className="block font-semibold text-[var(--color-workshop-ink)]">
                  Edukasi Ramah Awam
                </strong>
                Bahasa sederhana & jelas
              </p>
            </div>
            <div className="flex items-start gap-2.5">
              <MessageSquareText className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-workshop-steel)]" />
              <p className="text-xs leading-snug text-[var(--color-workshop-muted)]">
                <strong className="block font-semibold text-[var(--color-workshop-ink)]">
                  Siap Kirim ke WA
                </strong>
                Ringkasan rapi 1 klik
              </p>
            </div>
          </div>
        </div>

        {/* Right column — Practical Quick Start Panel */}
        <div className="lg:col-span-5">
          <div className="rounded-3xl border border-[var(--color-workshop-line)] bg-white p-6 shadow-sm sm:p-7">
            <p className="text-[11px] font-bold tracking-[0.12em] text-[var(--color-workshop-accent)] uppercase">
              Mulai Sesuai Motormu
            </p>
            <h2 className="mt-1.5 font-display text-2xl font-semibold text-[var(--color-workshop-ink)]">
              Pilih jenis motor harian
            </h2>
            <p className="mt-1 text-sm text-[var(--color-workshop-muted)]">
              Pilihan ini langsung menyinkronkan anatomi 2D, kalkulator oli, dan estimasi layanan di bawah.
            </p>

            <div className="mt-4 grid grid-cols-1 gap-2">
              {motorcycleTypes.map((type) => {
                const active = type.id === vehicleType
                return (
                  <button
                    key={type.id}
                    type="button"
                    onClick={() => onChangeVehicleType(type.id)}
                    className={`flex items-center justify-between rounded-xl border px-4 py-3 text-left transition ${
                      active
                        ? 'border-[var(--color-workshop-steel)] bg-[var(--color-workshop-steel)] text-white shadow-sm'
                        : 'border-[var(--color-workshop-line)] bg-[var(--color-workshop-bg)]/60 text-[var(--color-workshop-ink)] hover:border-[var(--color-workshop-steel)]/40 hover:bg-white'
                    }`}
                  >
                    <div>
                      <span className="block text-sm font-semibold">{type.label}</span>
                      <span
                        className={`block text-xs ${
                          active ? 'text-white/80' : 'text-[var(--color-workshop-muted)]'
                        }`}
                      >
                        Penggerak: {type.drivetrainLabel}
                      </span>
                    </div>
                    <span
                      className={`h-3 w-3 rounded-full border-2 ${
                        active ? 'border-white bg-[var(--color-workshop-accent)]' : 'border-stone-400'
                      }`}
                    />
                  </button>
                )
              })}
            </div>

            <div className="mt-6 border-t border-[var(--color-workshop-line)] pt-5">
              <p className="mb-3 text-[11px] font-bold tracking-[0.12em] text-[var(--color-workshop-steel)] uppercase">
                Alur Servis 3 Langkah Jujur
              </p>
              <ol className="space-y-2.5 text-sm">
                <li className="flex items-start gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--color-workshop-bg)] text-xs font-bold text-[var(--color-workshop-steel)]">
                    1
                  </span>
                  <span className="text-[var(--color-workshop-muted)]">
                    Cek gejala {activeVehicle.shortLabel.toLowerCase()} & jadwal oli dari rumah.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--color-workshop-bg)] text-xs font-bold text-[var(--color-workshop-steel)]">
                    2
                  </span>
                  <span className="text-[var(--color-workshop-muted)]">
                    Kirim ringkasan ke WhatsApp untuk konfirmasi stok & perkiraan antrean.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--color-workshop-bg)] text-xs font-bold text-[var(--color-workshop-steel)]">
                    3
                  </span>
                  <span className="text-[var(--color-workshop-muted)]">
                    Servis tenang — biaya & part selalu disetujui dulu sebelum dikerjakan.
                  </span>
                </li>
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
