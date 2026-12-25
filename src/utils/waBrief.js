/**
 * Menyusun pesan WhatsApp terstruktur dari seluruh modul interaktif
 * (Anatomi Motor 2D + Kalkulator Ganti Oli + Estimasi Servis/Spare Part).
 */
export function buildWhatsAppMessage({
  workshop,
  vehicleLabel,
  selectedPart,
  oilResult,
  selectedServices = [],
  preferredVisitTime = '',
  extraNote = '',
}) {
  const lines = [`Halo ${workshop.brandName}, saya ingin konsultasi servis motor:`]

  if (vehicleLabel) lines.push(`• Tipe/Model Motor: ${vehicleLabel}`)
  if (selectedPart?.label) {
    lines.push(`• Area yang Diperiksa (Anatomi 2D): ${selectedPart.label}`)
  }
  if (oilResult?.valid) {
    lines.push(
      `• Hasil Cek Oli: ${oilResult.statusLabel} (~${oilResult.estimatedKm} km / ${oilResult.daysElapsed} hari sejak ganti terakhir)`
    )
  }
  if (selectedServices.length > 0) {
    lines.push('• Rencana Layanan / Cek:')
    for (const svc of selectedServices) {
      lines.push(`  - ${svc.name}${svc.optionLabel ? ` (${svc.optionLabel})` : ''}`)
    }
  }
  if (preferredVisitTime) lines.push(`• Rencana Datang: ${preferredVisitTime}`)
  if (extraNote) lines.push(`• Keluhan Tambahan: ${extraNote}`)

  lines.push('')
  lines.push('Mohon info ketersediaan jadwal, stok spare part, dan estimasi biayanya ya. Terima kasih.')
  return lines.join('\n')
}

export function buildWhatsAppUrl(whatsappNumber, message) {
  const cleanNumber = String(whatsappNumber || '').replace(/[^\d]/g, '')
  const encoded = encodeURIComponent(message)
  if (!cleanNumber) return null
  return `https://wa.me/${cleanNumber}?text=${encoded}`
}
