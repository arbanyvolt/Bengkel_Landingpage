import { topic } from './knowledge.js'
import { anatomyHotspots } from '../../data/anatomy.js'
import {
  findDiagnosticCode,
  findMotorcycleProfile,
  maintenanceChecklist,
} from '../../data/motorcycleEncyclopedia.js'

export function localAnswer(text, workshop, context, history = []) {
  const previous = history.at(-1)
  const plain = content => ({ content })
  if (/^(makasih|terima kasih|thanks|oke|sip)\b/i.test(text.trim()) && text.trim().split(/\s+/).length <= 2)
    return plain(previous?.content === 'Sama-sama.' ? 'Semoga membantu.' : 'Sama-sama.')
  if (/^(hai|halo|hi|pagi|siang|malam)[!. ]*$/i.test(text.trim()))
    return plain(previous ? 'Ada yang mau kamu tanyakan lagi?' : 'Hai, motornya lagi kenapa?')
  const link = (content, label, sectionId, extra) => ({
    content, label, suggestion: { sectionId, ...extra },
  })
  const sample = workshop.isSampleData || workshop.verificationStatus !== 'TERVERIFIKASI'
  const info = answer => link((sample ? 'Data contoh, perlu konfirmasi bengkel. ' : '') + answer,
    'Info bengkel & WhatsApp', 'info-bengkel')

  const diag = findDiagnosticCode(text)
  if (diag) {
    return link(
      `${diag.label}: ${diag.meaning} ${diag.action}`,
      'Info bengkel & WhatsApp',
      'info-bengkel'
    )
  }

  if (/jadwal servis|servis berkala|perawatan berkala/i.test(text)) {
    const isManual = /bebek|sport|manual|kopling/i.test(text) || (context.vehicleType && context.vehicleType !== 'matic')
    return link(
      (isManual ? 'Panduan servis berkala motor manual: ' + maintenanceChecklist.manual : 'Panduan servis berkala motor matic: ' + maintenanceChecklist.matic),
      'Cek estimasi',
      'estimasi'
    )
  }

  if (/jam|buka|tutup|jadwal bengkel/i.test(text))
    return info(workshop.hoursSummary.map(h => h.days + ' ' + h.time).join('\n'))
  if (/alamat|lokasi|kontak|whatsapp|\bwa\b/i.test(text))
    return info(sample ? workshop.area + '. Alamat dan kontak resmi belum tersedia.' : workshop.address + ' · ' + workshop.phoneDisplay)
  if (/harga|biaya|ongkos|tarif/i.test(text))
    return link(workshop.faqs.find(f => f.question.includes('estimasi biaya'))?.answer || 'Konfirmasi biaya ke bengkel.', 'Cek estimasi', 'estimasi')
  if (/booking|bayar|servis apa/i.test(text))
    return info(workshop.faqs[/bayar/i.test(text) ? 3 : /booking/i.test(text) ? 0 : 2].answer)
  if (/\boli\b/i.test(text))
    return link((context.oilStatus?.valid ? 'Hasil kalkulator: ' + context.oilStatus.statusLabel + '. ' : '') +
      'Cek jadwal berdasarkan model, kilometer dan waktu sejak ganti oli terakhir. Ikuti buku manual motor untuk interval resminya.', 'Cek jadwal oli', 'cek-oli')

  const profile = findMotorcycleProfile(text)
  if (profile) {
    const words = text.toLowerCase().split(/\W+/).filter(w => w.length >= 3)
    const matchedIssue = profile.issues.find(issue => words.some(w => issue.toLowerCase().includes(w)))
    const summary = matchedIssue || profile.issues[0]
    return link(
      `Pada ${profile.name}: ${summary} Jika motor terasa tidak aman, jangan dikendarai dan minta mekanik memeriksanya.`,
      'Cek estimasi',
      'estimasi',
      { vehicleType: profile.category }
    )
  }

  const id = topic(text) || (/ini|tadi|cuma|pas |waktu|kadang|kalau/i.test(text) &&
    (previous?.suggestion?.partId || context.selectedPart?.id))
  const base = anatomyHotspots.find(p => p.id === id)
  if (base) {
    const vehicleType = /ma[tt]?ic|matik|cvt/i.test(text) ? 'matic' : /bebek/i.test(text) ? 'bebek' : /sport/i.test(text) ? 'sport' : previous?.suggestion?.vehicleType || context.vehicleType || 'matic'
    const part = base.byVehicleType?.[vehicleType] || base
    const followUp = previous?.suggestion?.partId === id && !previous.ai
    const detail = followUp
      ? 'Yang juga perlu diperhatikan pada ' + part.label + ': ' + part.replacementSigns.slice(0, 2).join(' ')
      : part.commonIssues.slice(0, 2).join(' ')
    return link(detail +
      ' Jika motor terasa tidak aman, jangan dikendarai. Minta mekanik memeriksanya.',
      'Lihat ' + part.label, 'anatomi', { partId: id, vehicleType })
  }
  if (previous) return plain('Aku belum bisa memastikan dari panduan lokal. Coba sebut bagian yang bermasalah, misalnya rem, aki, atau tarikan motor.')
  return plain('Aku bisa bantu soal rem, ban, aki, lampu, tarikan, oli, kode error, biaya atau jam buka. Untuk keluhan lain, konsultasikan langsung dengan mekanik.')
}

export async function ask(messages, context) {
  const response = await fetch('/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    signal: AbortSignal.timeout(15000),
    body: JSON.stringify({
      messages: messages.slice(-7).map(({ role, content }) => ({ role, content })),
      vehicle: context.vehicleType,
      model: context.modelId,
      part: context.selectedPart?.id,
      oil: context.oilStatus?.valid ? context.oilStatus.statusLabel : undefined,
    }),
  })
  if (!response.ok) throw new Error('Asisten tidak tersedia')
  const { reply } = await response.json()
  if (!reply?.trim()) throw new Error('Jawaban kosong')
  return reply
}
