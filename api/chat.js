import { workshop } from '../src/data/workshop.js'
import { services } from '../src/data/services.js'
import { motorcycleTypes, anatomyHotspots } from '../src/data/anatomy.js'

const { brandName, hoursSummary, faqs, area, isSampleData, verificationStatus, address } = workshop
const info = {
  brandName, hoursSummary, faqs, area, services: services.map(s => s.name),
  address: !isSampleData && verificationStatus === 'TERVERIFIKASI' ? address : undefined,
  sementara: isSampleData || verificationStatus !== 'TERVERIFIKASI',
}

function configuredKeys() {
  const keyNumber = name => Number(name.match(/\d+$/)?.[0] || 0)
  const names = Object.keys(process.env)
    .filter(name => /^GEMINI_API_KEY(?:_?[1-9]\d*)?$/.test(name))
    .sort((a, b) => keyNumber(a) - keyNumber(b))
  return [...new Set(names.map(name => process.env[name].trim()).filter(Boolean))]
}

async function requestGemini(keys, body) {
  const signal = AbortSignal.timeout(12000)
  const send = key => fetch('https://generativelanguage.googleapis.com/v1beta/openai/chat/completions', {
    method: 'POST',
    signal,
    headers: { Authorization: 'Bearer ' + key, 'Content-Type': 'application/json' },
    body,
  })
  for (const key of keys) {
    let response = await send(key)
    // Rate limits are shared across keys in a project. Retry only a short delay.
    if (response.status === 429) {
      const delay = Number(response.headers.get('retry-after'))
      if (delay > 0 && delay <= 2) {
        await new Promise(resolve => setTimeout(resolve, delay * 1000))
        response = await send(key)
      }
    }
    if ([401, 403].includes(response.status)) continue
    if (response.status === 400) {
      const error = await response.text()
      if (/API_KEY_(INVALID|EXPIRED)|api key (not valid|expired|is invalid)/i.test(error)) continue
    }
    return response
  }
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store')
  if (req.method !== 'POST') return res.status(405).end()
  if (!req.headers['content-type']?.startsWith('application/json')) return res.status(415).end()
  const { messages, vehicle, part, oil } = req.body ?? {}
  if (!Array.isArray(messages) || !messages.length || messages.length > 7 ||
      messages.length % 2 === 0 || messages.some((m, i) =>
        m?.role !== (i % 2 ? 'assistant' : 'user') || typeof m.content !== 'string' ||
        !m.content.trim() || m.content.length > (i % 2 ? 2000 : 600))) {
    return res.status(400).end()
  }
  const keys = configuredKeys()
  if (!keys.length) return res.status(503).end()
  const context = {
    vehicle: motorcycleTypes.find(t => t.id === vehicle)?.label,
    part: anatomyHotspots.find(p => p.id === part)?.label,
    oil: typeof oil === 'string' ? oil.slice(0, 60) : undefined,
  }
  try {
    const body = JSON.stringify({
      model: process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite',
      max_tokens: 450,
      messages: [
        { role: 'system', content: `Kamu asisten bengkel motor. Jawab hanya tentang motor dan layanan bengkel dalam bahasa Indonesia ramah, maksimal 90 kata, teks biasa. Berikan kemungkinan awal, bukan diagnosis pasti. Tanyakan gejala bila kurang jelas. Bila berbahaya sarankan jangan berkendara dan hubungi mekanik. Jangan beri instruksi berisiko. Jangan minta data pribadi, membuat janji, mengarang harga, kontak, stok, atau tautan. Gunakan hanya data bengkel berikut untuk fakta usaha. Jika sementara, tandai info usaha sebagai contoh dan arahkan konfirmasi ke bengkel. ${JSON.stringify(info)}` },

        ...messages.map(({ role, content }, i) => ({
          role,
          content: i === messages.length - 1
            ? 'Pilihan halaman: ' + JSON.stringify(context) + '\nPertanyaan: ' + content
            : content,
        })),
      ],
    })
    const response = await requestGemini(keys, body)
    if (!response?.ok) return res.status(502).end()
    const reply = (await response.json()).choices?.[0]?.message?.content
    if (typeof reply !== 'string' || !reply.trim()) return res.status(502).end()
    return res.status(200).json({ reply: reply.trim().slice(0, 2000) })
  } catch {
    return res.status(502).end()
  }
}
