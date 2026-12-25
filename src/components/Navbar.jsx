import { useState } from 'react'
import { Menu, X, Wrench } from 'lucide-react'

const NAV_LINKS = [
  { href: '#anatomi', label: 'Anatomi 2D' },
  { href: '#cek-oli', label: 'Cek Oli' },
  { href: '#estimasi', label: 'Estimasi' },
  { href: '#info-bengkel', label: 'Info Bengkel' },
]

export default function Navbar({ workshop, liveStatus }) {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--color-workshop-line)] bg-[#f6f4ef]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <a href="#beranda" className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--color-workshop-steel)] text-white shadow-sm">
            <Wrench className="h-4 w-4" />
          </span>
          <div className="leading-tight">
            <span className="block text-sm font-bold tracking-tight text-[var(--color-workshop-ink)]">
              {workshop.shortName || workshop.brandName}
            </span>
            <span className="block text-[11px] text-[var(--color-workshop-muted)]">
              {workshop.area}
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-7 md:flex" aria-label="Navigasi utama">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[var(--color-workshop-muted)] transition hover:text-[var(--color-workshop-ink)]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Status + CTA */}
        <div className="hidden items-center gap-3 md:flex">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${
              liveStatus.isOpen
                ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                : 'border-stone-300 bg-white text-stone-700'
            }`}
          >
            <span
              className={`h-2 w-2 rounded-full ${
                liveStatus.isOpen ? 'bg-emerald-600' : 'bg-stone-400'
              }`}
            />
            {liveStatus.label}
          </span>
          <a
            href="#anatomi"
            className="rounded-xl bg-[var(--color-workshop-accent)] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[var(--color-workshop-accent-hover)] active:scale-[0.98]"
          >
            Cek Motor
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Toggle menu navigasi"
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--color-workshop-line)] bg-white text-[var(--color-workshop-ink)] md:hidden"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="border-t border-[var(--color-workshop-line)] bg-white px-4 py-4 md:hidden">
          <div className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-[var(--color-workshop-line)] bg-[var(--color-workshop-bg)] px-3 py-1 text-xs font-semibold">
            <span
              className={`h-2 w-2 rounded-full ${
                liveStatus.isOpen ? 'bg-emerald-600' : 'bg-stone-400'
              }`}
            />
            <span>
              {liveStatus.label} · {liveStatus.detail}
            </span>
          </div>
          <nav className="flex flex-col gap-1" aria-label="Navigasi seluler">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-[var(--color-workshop-ink)] hover:bg-[var(--color-workshop-bg)]"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#anatomi"
              onClick={() => setMenuOpen(false)}
              className="mt-2 rounded-xl bg-[var(--color-workshop-accent)] px-4 py-2.5 text-center text-sm font-semibold text-white"
            >
              Eksplorasi Anatomi Motor 2D
            </a>
          </nav>
        </div>
      )}
    </header>
  )
}
