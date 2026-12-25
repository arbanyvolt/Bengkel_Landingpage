import { anatomyHotspots } from '../../data/anatomy.js'

export function localAnswer(text, workshop, context) {
  const link = (content, label, sectionId, extra) => ({
    content, label, suggestion: { sectionId, ...extra },
  })
  const sample = workshop.isSampleData || workshop.verificationStatus !== 'TERVERIFIKASI'
  const info = answer => link((sample ? 'Data contoh, perlu konfirmasi bengkel. ' : '') + answer,
    'Info bengkel & WhatsApp', 'info-bengkel')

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

  const id = [
    [/rem|cakram|tromol/i, 'rem'], [/\bban\b|bocor ban/i, 'ban'], [/lampu|sein/i, 'lampu'],
    [/aki\b|starter|kelistrikan/i, 'aki_kelistrikan'], [/getar|gredek|cvt|rantai|kopling|tarikan/i, 'penggerak'],
  ].find(([pattern]) => pattern.test(text))?.[1] || (/ini|tadi/i.test(text) && context.selectedPart?.id)
  const base = anatomyHotspots.find(p => p.id === id)
  if (base) {
    const vehicleType = /ma[tt]?ic|matik|cvt/i.test(text) ? 'matic' : /bebek/i.test(text) ? 'bebek' : /sport/i.test(text) ? 'sport' : context.vehicleType
    const part = base.byVehicleType?.[vehicleType] || base
    return link('Kemungkinan pada ' + part.label + ': ' + part.commonIssues.slice(0, 2).join(' ') +
      ' Jika motor terasa tidak aman, jangan dikendarai. Minta mekanik memeriksanya.',
      'Lihat ' + part.label, 'anatomi', { partId: id, vehicleType })
  }
  return info('Aku bisa bantu soal rem, ban, aki, lampu, tarikan, oli, biaya atau jam buka. Untuk keluhan lain, konsultasikan langsung dengan mekanik.')
}

export async function ask(messages, context) {
  const response = await fetch('/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    signal: AbortSignal.timeout(15000),
    body: JSON.stringify({
      messages: messages.slice(-7).map(({ role, content }) => ({ role, content })),
      vehicle: context.vehicleType, part: context.selectedPart?.id,
      oil: context.oilStatus?.valid ? context.oilStatus.statusLabel : undefined,
    }),
  })
  if (!response.ok) throw new Error('Asisten tidak tersedia')
  const { reply } = await response.json()
  if (!reply?.trim()) throw new Error('Jawaban kosong')
  return reply
}
