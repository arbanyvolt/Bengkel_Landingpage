import { useState } from 'react'
import { Wrench, AlertCircle } from 'lucide-react'
import { workshop } from './data/workshop.js'
import { motorcycleTypes } from './data/anatomy.js'
import { services } from './data/services.js'
import AssistantShell from './components/AssistantShell.jsx'

/**
 * Kerangka awal fondasi proyek (Tahap 1).
 * Implementasi penuh UI landing page akan dibangun pada Tahap 2 (Vibe Coding Sprint)
 * mengacu pada docs/PRD.md dan docs/ARCHITECTURE.md.
 */
export default function App() {
  const [selectedVehicleType, setSelectedVehicleType] = useState('matic')

  const handleApplySuggestion = (suggestion) => {
    if (suggestion?.vehicleType) {
      setSelectedVehicleType(suggestion.vehicleType)
    }
  }

  return (
    <div className="min-h-screen bg-[var(--color-workshop-bg)] text-[var(--color-workshop-ink)]">
      <main className="mx-auto max-w-3xl px-5 py-16">
        <div className="rounded-2xl border border-[var(--color-workshop-line)] bg-[var(--color-workshop-surface)] p-8 shadow-sm">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-[var(--color-workshop-bg)] px-3 py-1 text-xs font-semibold tracking-wide text-[var(--color-workshop-steel)] uppercase">
            <Wrench className="h-3.5 w-3.5" />
            Fondasi Proyek &middot; Tahap 1
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-[var(--color-workshop-ink)]">
            {workshop.brandName}
          </h1>
          <p className="mt-2 text-base text-[var(--color-workshop-muted)]">
            {workshop.tagline}
          </p>

          <div className="mt-6 flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
            <div>
              <p className="font-semibold">Status Data: {workshop.verificationStatus}</p>
              <p className="mt-1 text-amber-800">
                Identitas bengkel, alamat, nomor WhatsApp, tarif jasa, dan harga spare part
                masih menunggu konfirmasi resmi dari pemilik bengkel di{' '}
                <code className="rounded bg-amber-100 px-1 py-0.5 text-xs">
                  src/data/workshop.js
                </code>{' '}
                dan{' '}
                <code className="rounded bg-amber-100 px-1 py-0.5 text-xs">
                  src/data/services.js
                </code>
                .
              </p>
            </div>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-[var(--color-workshop-line)] p-4">
              <p className="text-xs font-medium text-[var(--color-workshop-muted)] uppercase">
                Tipe Motor Siap
              </p>
              <p className="mt-1 text-xl font-bold">{motorcycleTypes.length}</p>
            </div>
            <div className="rounded-xl border border-[var(--color-workshop-line)] p-4">
              <p className="text-xs font-medium text-[var(--color-workshop-muted)] uppercase">
                Skema Layanan
              </p>
              <p className="mt-1 text-xl font-bold">{services.length}</p>
            </div>
            <div className="rounded-xl border border-[var(--color-workshop-line)] p-4">
              <p className="text-xs font-medium text-[var(--color-workshop-muted)] uppercase">
                Mode Sistem
              </p>
              <p className="mt-1 text-xl font-bold">100% Frontend</p>
            </div>
          </div>

          <p className="mt-6 text-sm text-[var(--color-workshop-muted)]">
            Baca <code>AGENTS.md</code>, <code>docs/PRD.md</code>, dan{' '}
            <code>docs/ARCHITECTURE.md</code> sebelum memulai pengerjaan UI penuh.
          </p>
        </div>
      </main>

      <AssistantShell
        workshop={workshop}
        activeContext={{ vehicleType: selectedVehicleType, selectedPart: null, oilStatus: null }}
        onApplySuggestion={handleApplySuggestion}
      />
    </div>
  )
}
