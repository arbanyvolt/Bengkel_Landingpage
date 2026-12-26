import { Wrench } from 'lucide-react'

export default function Footer({ workshop }) {
  return (
    <footer className="border-t border-[var(--color-workshop-line)] bg-[var(--color-workshop-ink)] pb-24 pt-10 sm:pb-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-start">
          <div className="max-w-md">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--color-workshop-steel)] text-[var(--color-workshop-gold)]">
                <Wrench className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="text-base font-bold text-[var(--color-workshop-bg)]">
                {workshop.brandName}
              </span>
            </div>
            <p className="mt-2.5 text-sm text-[var(--color-workshop-bg)]/75">{workshop.tagline}</p>
            <p className="mt-3 text-xs leading-relaxed text-[var(--color-workshop-bg)]/75">
              <strong>Disclaimer:</strong> Panduan anatomi motor, panduan perawatan berkala, dan estimasi biaya pada halaman ini bersifat edukasi serta perkiraan awal. Diagnosa pasti dan harga akhir selalu dikonfirmasi oleh mekanik di bengkel.
            </p>
          </div>

          <div className="space-y-1.5 text-xs text-[var(--color-workshop-bg)]/75 sm:text-right">
            <p className="font-semibold text-[var(--color-workshop-bg)]">
              Karya Lomba VIBEIT 2026 · Informatics Expo UII
            </p>
            <p>Tim Zhangg bebas katanya · SMK Telkom Purwokerto (XI PPLG 2)</p>
            {workshop.isSampleData && (
              <p className="inline-block rounded-md border border-amber-300 bg-amber-50 px-2 py-0.5 text-[11px] font-medium text-amber-900">
                Data identitas, alamat, nomor WA, & tarif saat ini berupa gambaran umum.
              </p>
            )}
          </div>
        </div>
      </div>
    </footer>
  )
}
