import { useEffect, useRef, useState } from 'react'
import { ask, localAnswer } from '../modules/assistant/chat.js'
import { MessageSquare, X, Wrench, Send } from 'lucide-react'

const VEHICLE_LABELS = {
  matic: 'Matic',
  bebek: 'Bebek (Gigi)',
  sport: 'Sport / Kopling',
}

export default function AssistantShell({
  workshop,
  activeContext = {},
  onApplySuggestion,
}) {
  const [open, setOpen] = useState(false)

  const [draft, setDraft] = useState('')
  const [messages, setMessages] = useState([])
  const [pending, setPending] = useState(false)
  const log = useRef(null)
  const launcher = useRef(null)
  const inputRef = useRef(null)
  const quickPrompts = ['Motor matic getar pas tarikan awal', 'Kapan harus ganti oli?', 'Tanda kampas rem aus', 'Jam buka bengkel']

  const vehicleLabel = activeContext.vehicleType
    ? VEHICLE_LABELS[activeContext.vehicleType] ||
      activeContext.vehicleType.charAt(0).toUpperCase() + activeContext.vehicleType.slice(1)
    : ''
  const contextLabel = [
    vehicleLabel ? `Motor ${vehicleLabel}` : '',
    activeContext.selectedPart?.label || '',
  ].filter(Boolean).join(' · ')

  useEffect(() => {
    if (open && log.current) log.current.scrollTop = log.current.scrollHeight
  }, [open, messages, pending])

  useEffect(() => {
    if (open && window.matchMedia?.('(pointer: fine)').matches) {
      inputRef.current?.focus()
    }
  }, [open])

  function close() {
    setOpen(false)
    launcher.current?.focus()
  }

  async function send(value) {
    const content = value.trim()
    if (!content || pending) return
    const next = [...messages, { role: 'user', content }]
    setMessages(next)
    setDraft('')
    setPending(true)
    const answer = localAnswer(content, workshop, activeContext, messages)
    try {
      answer.content = await ask(next, activeContext)
      answer.ai = true
    } catch {
      answer.ai = false
    } finally {
      setMessages([...next, { ...answer, role: 'assistant' }])
      setPending(false)
    }
  }

  return (
    <div className="fixed right-4 bottom-4 z-[60] flex flex-col items-end gap-3">
      {open && (
        <section
          role="dialog" onKeyDown={e => { if (e.key === 'Escape') close() }}
          aria-label="Asisten Konsultasi Motor"
          className="flex h-[min(540px,calc(100dvh-96px))] w-[min(92vw,360px)] flex-col overflow-hidden rounded-2xl border border-[var(--color-workshop-line)] bg-[var(--color-workshop-surface)] shadow-2xl"
        >
          {/* Header */}
          <header className="flex items-center justify-between bg-[var(--color-workshop-steel)] py-2 pr-2 pl-4 text-white">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/15">
                <Wrench className="h-4 w-4" aria-hidden="true" />
              </div>
              <div>
                <p className="text-sm font-semibold leading-tight">Asisten Konsultasi Motor</p>
                <p className="text-[11px] text-white/75">{workshop?.brandName || 'Bengkel'}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={close}
              aria-label="Tutup asisten"
              className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-lg text-white/80 transition hover:bg-white/15 hover:text-white"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </header>

          <div ref={log} role="log" className="flex-1 space-y-3 overflow-y-auto overscroll-contain p-4 text-sm">
            <div className="rounded-xl rounded-tl-sm bg-[var(--color-workshop-bg)] p-3">
              <p>Halo! Ada keluhan apa dengan motormu? Ceritakan gejalanya dan kapan muncul.</p>
              {contextLabel && (
                <p className="mt-2 text-xs font-medium text-[var(--color-workshop-steel)]">
                  {contextLabel}
                </p>
              )}
            </div>
            {!messages.length &&
            <div className="space-y-1.5">
              <p className="text-[11px] font-semibold tracking-wide text-[var(--color-workshop-muted)] uppercase">
                Topik Cepat
              </p>
              <div className="flex flex-wrap gap-1.5">
                {quickPrompts.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => send(item)}
                    className="inline-flex min-h-[44px] cursor-pointer items-center rounded-full border border-[var(--color-workshop-line)] bg-white px-3.5 py-2 text-left text-xs text-[var(--color-workshop-ink)] transition hover:border-[var(--color-workshop-accent)] hover:text-[var(--color-workshop-accent)]"
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
            }
            {messages.map((message, index) => message.role === 'user' ? (
              <p key={index} className="ml-auto w-fit max-w-[90%] rounded-xl rounded-tr-sm bg-[var(--color-workshop-steel)] px-3 py-2 text-white wrap-anywhere">{message.content}</p>
            ) : (
              <div key={index} className="rounded-xl rounded-tl-sm bg-[var(--color-workshop-bg)] p-3">
                <p className="mb-1 text-xs font-semibold text-[var(--color-workshop-steel)]">{message.ai ? 'Asisten AI' : 'Panduan lokal'}</p>
                <p className="whitespace-pre-line wrap-anywhere">{message.content}</p>
                {message.label && <button type="button" className="mt-1 inline-flex min-h-[44px] cursor-pointer items-center py-2 text-left text-xs font-semibold underline underline-offset-4"
                  onClick={() => { close(); onApplySuggestion?.(message.suggestion) }}>
                  {message.label} →
                </button>}
              </div>
            ))}
            {pending && <p role="status">Sedang menjawab…</p>}
          </div>
          <footer className="border-t border-[var(--color-workshop-line)] bg-white p-3">
            <form className="flex items-center gap-2" onSubmit={e => { e.preventDefault(); send(draft) }}>
              <input
                ref={inputRef}
                aria-label="Keluhan motor"
                maxLength={600}
                value={draft}
                onChange={e => setDraft(e.target.value)}
                placeholder="Tulis keluhan motor…"
                className="min-h-[44px] min-w-0 flex-1 rounded-xl border border-[var(--color-workshop-line)] px-3 py-2 text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-workshop-steel)]"
              />
              <button
                type="submit"
                disabled={pending || !draft.trim()}
                aria-label="Kirim pesan"
                className="flex h-11 w-11 min-h-[44px] min-w-[44px] shrink-0 cursor-pointer items-center justify-center rounded-xl bg-[var(--color-workshop-steel)] text-white disabled:opacity-50"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
              </button>
            </form>
            <p className="mt-1.5 text-center text-[10px] text-[var(--color-workshop-muted)]">
              Pesan dapat diproses Google Gemini. Hindari data pribadi. Diagnosis perlu pemeriksaan mekanik.
            </p>
          </footer>
        </section>
      )}

      <button
        type="button"
        ref={launcher}
        aria-expanded={open}
        aria-label="Tanya Motor"
        onClick={() => setOpen((v) => !v)}
        className="max-lg:fixed max-lg:left-4 max-lg:top-2 max-lg:size-12 max-lg:justify-center max-lg:p-0 max-lg:bg-[#151513]/85 max-lg:border-white/25 max-lg:backdrop-blur-sm max-lg:shadow-md inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/30 bg-[#171715] px-4 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-[var(--color-workshop-accent-hover)] active:scale-[0.98]"
      >
        <MessageSquare className="h-4 w-4" aria-hidden="true" />
        <span className="max-lg:sr-only">Tanya Motor</span>
      </button>
    </div>
  )
}
