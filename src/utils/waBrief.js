function sanitizeBriefText(text, maxLen) {
  return String(text || '')
    .replace(/[\u0000-\u001F\u007F\u200B-\u200F\u202A-\u202E\u2066-\u2069\uFEFF]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLen)
}

/**
 * Menyusun pesan WhatsApp terstruktur dari seluruh modul interaktif
 * (Anatomi Motor 2D + Kalkulator Ganti Oli + Estimasi Servis/Spare Part).
 */
export function buildWhatsAppMessage({
  workshop,
  vehicleLabel,
  selectedPart,
  oilResult,
  selectedMaintenance = [],
  selectedServices = [],
  preferredVisitTime = '',
  extraNote = '',
}) {
  const safeVehicle = sanitizeBriefText(vehicleLabel, 80)
  const safePartLabel = sanitizeBriefText(selectedPart?.label, 80)
  const safeVisitTime = sanitizeBriefText(preferredVisitTime, 80)
  const safeExtraNote = sanitizeBriefText(extraNote, 250)

  const lines = [`Halo ${workshop.brandName}, saya ingin konsultasi servis motor:`]

  if (safeVehicle) lines.push(`• Tipe/Model Motor: ${safeVehicle}`)
  if (safePartLabel) {
    lines.push(`• Area yang Diperiksa (Anatomi 2D): ${safePartLabel}`)
  }
  if (oilResult?.valid) {
    lines.push(
      `• Hasil Cek Oli: ${oilResult.statusLabel} (~${oilResult.estimatedKm} km / ${oilResult.daysElapsed} hari sejak ganti terakhir)`
    )
  }
  if (selectedMaintenance.length > 0) {
    lines.push('• Cek Perawatan Berkala:')
    for (const item of selectedMaintenance) {
      const cleanItem = sanitizeBriefText(item, 80)
      if (cleanItem) lines.push(`  - ${cleanItem}`)
    }
  }
  if (selectedServices.length > 0) {
    lines.push('• Rencana Layanan / Cek:')
    for (const svc of selectedServices) {
      lines.push(`  - ${svc.name}${svc.optionLabel ? ` (${svc.optionLabel})` : ''}`)
    }
  }
  if (safeVisitTime) lines.push(`• Rencana Datang: ${safeVisitTime}`)
  if (safeExtraNote) lines.push(`• Keluhan Tambahan: ${safeExtraNote}`)

  lines.push('')
  lines.push('Mohon info jadwal, stok part, dan konfirmasi biaya (estimasi web bersifat perkiraan awal). Terima kasih.')
  return lines.join('\n')
}

export function buildWhatsAppUrl(whatsappNumber, message) {
  const cleanNumber = String(whatsappNumber || '').replace(/[^\d]/g, '')
  const encoded = encodeURIComponent(message)
  if (!cleanNumber) return null
  return `https://wa.me/${cleanNumber}?text=${encoded}`
}
