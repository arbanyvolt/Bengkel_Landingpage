import { useEffect, useRef, useState } from 'react'
import { MessageCircle, Copy, Check, X, ChevronUp } from 'lucide-react'
import {
  buildWhatsAppMessage,
  buildWhatsAppUrl,
  formatPreferredVisitTime,
  getVisitScheduleNotice,
} from '../utils/waBrief.js'

function getTodayWib() {
  try {
    return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Jakarta' }).format(new Date())
  } catch {
    const now = new Date()
    const y = now.getFullYear()
    const m = String(now.getMonth() + 1).padStart(2, '0')
    const d = String(now.getDate()).padStart(2, '0')
    return `${y}-${m}-${d}`
  }
}

function getTimeBounds(workshop) {
  const entries = Object.values(workshop?.hours || {})
  const opens = []
  const closes = []
  for (const entry of entries) {
    if (!entry) continue
    const list = Array.isArray(entry) ? entry : [entry]
    for (const s of list) {
      if (typeof s?.open === 'string' && /^\d{2}:\d{2}$/.test(s.open)) opens.push(s.open)
      if (typeof s?.close === 'string' && /^\d{2}:\d{2}$/.test(s.close)) closes.push(s.close)
    }
  }
  opens.sort()
  closes.sort()
  return {
    min: opens[0] || '08:00',
    max: closes[closes.length - 1] || '20:00',
  }
}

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
  const [visitDate, setVisitDate] = useState('')
  const [visitTime, setVisitTime] = useState('')
  const [extraNote, setExtraNote] = useState('')
  const [copied, setCopied] = useState(false)
  const closeButtonRef = useRef(null)
  const previousFocusRef = useRef(null)
  const wasOpenRef = useRef(false)

  useEffect(() => {
    if (isOpen && !wasOpenRef.current) {
      previousFocusRef.current = document.activeElement
      closeButtonRef.current?.focus({ preventScroll: true })
    } else if (!isOpen && wasOpenRef.current) {
      previousFocusRef.current?.focus?.({ preventScroll: true })
      previousFocusRef.current = null
    }
    wasOpenRef.current = isOpen
  }, [isOpen])

  useEffect(() => {
    if (!isOpen) return undefined
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onSetOpen(false)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onSetOpen])

  const todayWib = getTodayWib()
  const timeBounds = getTimeBounds(workshop)
  const preferredVisitTime = formatPreferredVisitTime(visitDate, visitTime)
  const visitNotice = getVisitScheduleNotice(workshop, visitDate, visitTime)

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
        <div
          onClick={() => onSetOpen(false)}
          className="fixed inset-0 z-[70] flex items-end justify-center bg-black/45 p-3 backdrop-blur-[2px] sm:items-center sm:p-5"
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Pratinjau Brief WhatsApp"
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[90dvh] w-full max-w-xl flex-col overflow-hidden rounded-3xl border border-[var(--color-workshop-line)] bg-white shadow-2xl"
          >
            <div className="flex shrink-0 items-center justify-between bg-[var(--color-workshop-steel)] px-5 py-3.5 text-white">
              <div>
                <p className="text-sm font-bold">Ringkasan Konsultasi WhatsApp</p>
                <p className="text-[11px] text-white/75">
                  Terkirim terstruktur ke {workshop.brandName}
                </p>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => onSetOpen(false)}
                aria-label="Tutup ringkasan WA"
                className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-lg text-white/80 hover:bg-white/15 hover:text-white"
              >
                <X aria-hidden="true" className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-4 overflow-y-auto p-5">
              <div className="space-y-3">
                <div>
                  <div className="mb-1 flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[var(--color-workshop-ink)]">
                      Rencana datang (opsional)
                    </span>
                    {(visitDate || visitTime) && (
                      <button
                        type="button"
                        onClick={() => {
                          setVisitDate('')
                          setVisitTime('')
                        }}
                        className="-my-2 inline-flex min-h-[44px] cursor-pointer items-center rounded-lg px-2 text-xs font-semibold text-[var(--color-workshop-steel)] underline-offset-2 hover:underline"
                      >
                        Reset
                      </button>
                    )}
                  </div>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    <div className="min-w-0">
                      <label
                        htmlFor="brief-visit-date"
                        className="mb-1 block text-[11px] font-medium text-[var(--color-workshop-muted)]"
                      >
                        Tanggal
                      </label>
                      <input
                        id="brief-visit-date"
                        type="date"
                        min={todayWib}
                        value={visitDate}
                        onChange={(e) => setVisitDate(e.target.value)}
                        className="min-h-[44px] w-full rounded-xl border border-[var(--color-workshop-line)] bg-[var(--color-workshop-bg)] px-3 py-2 text-base outline-none focus:border-[var(--color-workshop-steel)] sm:text-xs"
                      />
                    </div>
                    <div className="min-w-0">
                      <label
                        htmlFor="brief-visit-time"
                        className="mb-1 block text-[11px] font-medium text-[var(--color-workshop-muted)]"
                      >
                        Jam (WIB)
                      </label>
                      <input
                        id="brief-visit-time"
                        type="time"
                        min={timeBounds.min}
                        max={timeBounds.max}
                        value={visitTime}
                        onChange={(e) => setVisitTime(e.target.value)}
                        className="min-h-[44px] w-full rounded-xl border border-[var(--color-workshop-line)] bg-[var(--color-workshop-bg)] px-3 py-2 text-base outline-none focus:border-[var(--color-workshop-steel)] sm:text-xs"
                      />
                    </div>
                  </div>
                  {visitNotice && (
                    <p
                      role="status"
                      className="mt-1.5 rounded-lg border border-amber-200 bg-amber-50 px-2.5 py-1.5 text-[11px] leading-snug text-amber-900"
                    >
                      {visitNotice}
                    </p>
                  )}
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
                    className="min-h-[44px] w-full rounded-xl border border-[var(--color-workshop-line)] bg-[var(--color-workshop-bg)] px-3 py-2 text-base outline-none focus:border-[var(--color-workshop-steel)] sm:text-xs"
                  />
                </div>
              </div>

              <div>
                <p className="mb-1.5 text-[11px] font-bold tracking-wider text-[var(--color-workshop-muted)] uppercase">
                  Pratinjau Pesan Otomatis
                </p>
                <pre className="max-h-56 overflow-y-auto whitespace-pre-wrap rounded-xl border border-[var(--color-workshop-line)] bg-[var(--color-workshop-bg)] p-3 font-sans text-xs leading-relaxed text-[var(--color-workshop-ink)] sm:max-h-64">
                  {message}
                </pre>
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-[var(--color-workshop-line)] bg-white px-4 py-2.5 text-xs font-semibold text-[var(--color-workshop-ink)] hover:bg-[var(--color-workshop-bg)]"
                >
                  {copied ? (
                    <Check aria-hidden="true" className="h-4 w-4 text-emerald-700" />
                  ) : (
                    <Copy aria-hidden="true" className="h-4 w-4" />
                  )}
                  {copied ? 'Tersalin!' : 'Salin Teks'}
                </button>
                {waUrl ? (
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl bg-emerald-700 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-emerald-800"
                  >
                    <MessageCircle aria-hidden="true" className="h-4 w-4" />
                    Kirim via WhatsApp
                  </a>
                ) : (
                  <span className="inline-flex min-h-[44px] flex-1 items-center justify-center rounded-xl bg-stone-200 px-4 py-2.5 text-xs font-semibold text-stone-600">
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
        <div className="fixed right-4 bottom-4 left-4 z-40 lg:right-auto lg:max-w-md">
          <button
            type="button"
            onClick={() => onSetOpen(true)}
            className="flex min-h-[44px] w-full cursor-pointer items-center gap-3 rounded-full border border-[var(--color-workshop-steel)]/20 bg-[var(--color-workshop-steel)] px-4 py-2.5 text-left text-white shadow-lg transition hover:opacity-95"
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
            <ChevronUp aria-hidden="true" className="h-4 w-4 shrink-0 text-white/80" />
          </button>
        </div>
      )}
    </>
  )
}
