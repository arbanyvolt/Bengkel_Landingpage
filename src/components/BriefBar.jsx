import { useState } from 'react'
import { MessageCircle, Copy, Check, X, ChevronUp } from 'lucide-react'
import { buildWhatsAppMessage, buildWhatsAppUrl } from '../utils/waBrief.js'

export default function BriefBar({
  workshop,
  vehicleLabel,
  selectedPart,
  oilResult,
  selectedMaintenance = [],
  selectedServices,
  isOpen,
  onSetOpen,
}) {
  const [preferredVisitTime, setPreferredVisitTime] = useState('')
  const [extraNote, setExtraNote] = useState('')
  const [copied, setCopied] = useState(false)

  const itemCount =
    (selectedPart ? 1 : 0) +
    (oilResult?.valid ? 1 : 0) +
    selectedMaintenance.length +
    selectedServices.length

  const summaryParts = []
  if (selectedPart?.label) summaryParts.push(selectedPart.label)
  if (oilResult?.valid) summaryParts.push(`Oli: ${oilResult.statusLabel}`)
  if (selectedMaintenance.length > 0) summaryParts.push(`${selectedMaintenance.length} cek berkala`)
  if (selectedServices.length > 0) summaryParts.push(`${selectedServices.length} layanan`)

  const message = buildWhatsAppMessage({
    workshop,
    vehicleLabel,
    selectedPart,
    oilResult,
    selectedMaintenance,
    selectedServices,
    preferredVisitTime,
    extraNote,
  })
  const waUrl = buildWhatsAppUrl(workshop.whatsappNumber, message)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message)
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    } catch {
      // Clipboard fallback ignored silently
    }
  }

  if (itemCount === 0 && !isOpen) return null

  return (
    <>
      {/* Expandable Brief Drawer */}
      {isOpen && (
        <div className="fixed inset-x-0 bottom-0 z-50 flex justify-center p-3 sm:p-5">
          <div
            role="dialog"
            aria-label="Pratinjau Brief WhatsApp"
            className="w-full max-w-xl overflow-hidden rounded-3xl border border-[var(--color-workshop-line)] bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between bg-[var(--color-workshop-steel)] px-5 py-3.5 text-white">
              <div>
                <p className="text-sm font-bold">Ringkasan Konsultasi WhatsApp</p>
                <p className="text-[11px] text-white/75">
                  Terkirim terstruktur ke {workshop.brandName}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onSetOpen(false)}
                aria-label="Tutup ringkasan WA"
                className="rounded-lg p-1.5 text-white/80 hover:bg-white/15 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-4 p-5">
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="brief-visit-time"
                    className="mb-1 block text-xs font-semibold text-[var(--color-workshop-ink)]"
                  >
                    Rencana jam datang (opsional)
                  </label>
                  <input
                    id="brief-visit-time"
                    type="text"
                    maxLength={80}
                    value={preferredVisitTime}
                    onChange={(e) => setPreferredVisitTime(e.target.value)}
                    placeholder="Contoh: Besok pagi jam 09.30"
                    className="w-full rounded-xl border border-[var(--color-workshop-line)] bg-[var(--color-workshop-bg)] px-3 py-2 text-xs outline-none focus:border-[var(--color-workshop-steel)]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="brief-note"
                    className="mb-1 block text-xs font-semibold text-[var(--color-workshop-ink)]"
                  >
                    Keluhan tambahan (opsional)
                  </label>
                  <input
                    id="brief-note"
                    type="text"
                    maxLength={250}
                    value={extraNote}
                    onChange={(e) => setExtraNote(e.target.value)}
                    placeholder="Contoh: Bunyi decit pas ngerem"
                    className="w-full rounded-xl border border-[var(--color-workshop-line)] bg-[var(--color-workshop-bg)] px-3 py-2 text-xs outline-none focus:border-[var(--color-workshop-steel)]"
                  />
                </div>
              </div>

              <div>
                <p className="mb-1.5 text-[11px] font-bold tracking-wider text-[var(--color-workshop-muted)] uppercase">
                  Pratinjau Pesan Otomatis
                </p>
                <pre className="max-h-40 overflow-y-auto whitespace-pre-wrap rounded-xl border border-[var(--color-workshop-line)] bg-[var(--color-workshop-bg)] p-3 font-sans text-xs leading-relaxed text-[var(--color-workshop-ink)]">
                  {message}
                </pre>
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[var(--color-workshop-line)] bg-white px-4 py-2.5 text-xs font-semibold text-[var(--color-workshop-ink)] hover:bg-[var(--color-workshop-bg)]"
                >
                  {copied ? <Check className="h-4 w-4 text-emerald-700" /> : <Copy className="h-4 w-4" />}
                  {copied ? 'Tersalin!' : 'Salin Teks'}
                </button>
                {waUrl ? (
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-emerald-700 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-emerald-800"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Kirim via WhatsApp
                  </a>
                ) : (
                  <span className="inline-flex flex-1 items-center justify-center rounded-xl bg-stone-200 px-4 py-2.5 text-xs font-semibold text-stone-600">
                    Nomor WA belum diisi
                  </span>
                )}
              </div>

              {workshop.isSampleData && (
                <p className="text-[11px] text-amber-800">
                  Catatan: nomor WhatsApp saat ini masih placeholder gambaran umum di <code>src/data/workshop.js</code>.
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Compact Sticky Summary Bar (left-aligned on desktop so it never overlaps AssistantShell) */}
      {!isOpen && itemCount > 0 && (
        <div className="fixed bottom-4 left-4 z-40 max-w-[calc(100vw-165px)] sm:max-w-md">
          <button
            type="button"
            onClick={() => onSetOpen(true)}
            className="flex w-full items-center gap-3 rounded-full border border-[var(--color-workshop-steel)]/20 bg-[var(--color-workshop-steel)] px-4 py-2.5 text-left text-white shadow-lg transition hover:opacity-95"
          >
            <span className="flex h-6 min-w-6 items-center justify-center rounded-full bg-[var(--color-workshop-accent)] px-1.5 text-xs font-bold">
              {itemCount}
            </span>
            <div className="min-w-0 flex-1 leading-tight">
              <span className="block text-xs font-bold">Brief WA Siap</span>
              <span className="block truncate text-[11px] text-white/75">
                {summaryParts.join(' · ')}
              </span>
            </div>
            <ChevronUp className="h-4 w-4 shrink-0 text-white/80" />
          </button>
        </div>
      )}
    </>
  )
}
