import { useState } from 'react'
import { MessageSquare, X, Wrench, Send } from 'lucide-react'

/**
 * AssistantShell — Kerangka / Layout Plug-and-Play untuk Fitur Chatbot / Asisten Motor
 *
 * KONTRAK INTEGRASI (UNTUK REKAN TIM):
 * - File UI/logika lanjutan silakan dikembangkan di `src/modules/assistant/` dan dipasang di sini.
 * - Props yang disediakan oleh `App.jsx`:
 *   @param {object} workshop - Data tunggal dari `src/data/workshop.js`
 *   @param {{ vehicleType: string, selectedPart: object|null, oilStatus: object|null }} activeContext
 *   @param {(suggestion: { vehicleType?: string, partId?: string, sectionId?: string }) => void} onApplySuggestion
 *
 * ATURAN KEAMANAN:
 * - JANGAN menaruh API key LLM di kode frontend atau repo GitHub publik!
 * - Jika menggunakan AI eksternal, wajib lewat Vercel Serverless Function + fallback lokal.
 */
export default function AssistantShell({
  workshop,
  activeContext = {},
  onApplySuggestion,
}) {
  const [open, setOpen] = useState(false)

  const quickPrompts = [
    {
      label: 'Motor matic getar pas tarikan awal',
      suggestion: { vehicleType: 'matic', partId: 'penggerak', sectionId: 'anatomi' },
    },
    {
      label: 'Kapan harus ganti oli motor saya?',
      suggestion: { sectionId: 'cek-oli' },
    },
    {
      label: 'Tanda kampas rem sudah harus diganti',
      suggestion: { partId: 'rem', sectionId: 'anatomi' },
    },
    {
      label: 'Cek jam buka & konsultasi WhatsApp',
      suggestion: { sectionId: 'info-bengkel' },
    },
  ]

  return (
    <div className="fixed right-4 bottom-4 z-40 flex flex-col items-end gap-3">
      {open && (
        <section
          role="dialog"
          aria-label="Asisten Konsultasi Motor"
          className="flex h-[440px] w-[min(92vw,360px)] flex-col overflow-hidden rounded-2xl border border-[var(--color-workshop-line)] bg-[var(--color-workshop-surface)] shadow-2xl"
        >
          {/* Header */}
          <header className="flex items-center justify-between bg-[var(--color-workshop-steel)] px-4 py-3 text-white">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15">
                <Wrench className="h-4 w-4" />
              </div>
              <div>
                <p className="text-sm font-semibold leading-tight">Asisten Konsultasi Motor</p>
                <p className="text-[11px] text-white/75">{workshop?.brandName || 'Bengkel'}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Tutup asisten"
              className="rounded-lg p-1.5 text-white/80 transition hover:bg-white/15 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </header>

          {/* Body Slot — area implementasi rekan tim */}
          <div className="flex-1 space-y-3 overflow-y-auto p-4 text-sm">
            <div className="rounded-xl rounded-tl-sm bg-[var(--color-workshop-bg)] p-3 text-[var(--color-workshop-ink)]">
              <p className="font-medium">Halo! Ini kerangka Asisten Konsultasi Motor.</p>
              <p className="mt-1 text-xs leading-relaxed text-[var(--color-workshop-muted)]">
                Logika percakapan akan diintegrasikan rekan tim di{' '}
                <code>src/modules/assistant/</code>. Sementara ini, klik topik cepat di bawah untuk langsung melompat ke fitur terkait.
              </p>
              <p className="mt-2 text-[11px] text-[var(--color-workshop-steel)]">
                Konteks aktif: <strong>{activeContext?.vehicleType || 'matic'}</strong>
                {activeContext?.selectedPart?.label ? ` · ${activeContext.selectedPart.label}` : ''}
                {activeContext?.oilStatus?.valid ? ` · Oli: ${activeContext.oilStatus.statusLabel}` : ''}
              </p>
            </div>

            <div className="space-y-1.5">
              <p className="text-[11px] font-semibold tracking-wide text-[var(--color-workshop-muted)] uppercase">
                Topik Cepat
              </p>
              <div className="flex flex-wrap gap-1.5">
                {quickPrompts.map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => {
                      onApplySuggestion?.(item.suggestion)
                      setOpen(false)
                    }}
                    className="rounded-full border border-[var(--color-workshop-line)] bg-white px-3 py-1.5 text-left text-xs text-[var(--color-workshop-ink)] transition hover:border-[var(--color-workshop-accent)] hover:text-[var(--color-workshop-accent)]"
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Input Slot (placeholder non-aktif hingga logika terpasang) */}
          <footer className="border-t border-[var(--color-workshop-line)] bg-white p-3">
            <div className="flex items-center gap-2">
              <input
                type="text"
                disabled
                placeholder="Tulis keluhan motor (segera terhubung)..."
                className="flex-1 rounded-xl border border-[var(--color-workshop-line)] bg-[var(--color-workshop-bg)] px-3 py-2 text-xs text-[var(--color-workshop-muted)] outline-none"
              />
              <button
                type="button"
                disabled
                aria-label="Kirim pesan"
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--color-workshop-steel)] text-white opacity-50"
              >
                <Send className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-1.5 text-center text-[10px] text-[var(--color-workshop-muted)]">
              Edukasi awal — diagnosa pasti tetap dikonfirmasi mekanik bengkel.
            </p>
          </footer>
        </section>
      )}

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="inline-flex items-center gap-2 rounded-full bg-[var(--color-workshop-accent)] px-4 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-[var(--color-workshop-accent-hover)] active:scale-[0.98]"
      >
        <MessageSquare className="h-4 w-4" />
        <span>Tanya Motor</span>
      </button>
    </div>
  )
}
