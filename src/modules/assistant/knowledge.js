import { anatomyHotspots } from '../../data/anatomy.js'
import { oilSchedules } from '../../data/oilSchedule.js'
import {
  findDiagnosticCode,
  findMotorcycleProfile,
  maintenanceChecklist,
} from '../../data/motorcycleEncyclopedia.js'

const topics = [
  [/\brem|ngerem|cakram|tromol|kampas rem/i, 'rem'],
  [/\bban\b|kemp[ei]s|botak/i, 'ban'],
  [/lampu|sein/i, 'lampu'],
  [/\baki\b|starter|stater|kelistrikan|susah (hidup|nyala)|smart\s*key|keyless|spul|kode\s*(12|46)/i, 'aki_kelistrikan'],
  [/getar|gredek|cvt|rantai|kopling|tarikan|v-?belt|roller|slide\s*piece/i, 'penggerak'],
  [/\boli\b|kopi\s*susu|radiator|coolant|water\s*pump|overheat|panas/i, 'oli_mesin'],
]

export function topic(text) {
  return topics.find(([pattern]) => pattern.test(text))?.[1]
}

export function material(messages, selectedPart, selectedModel) {
  const users = messages.filter(m => m.role === 'user').map(m => m.content)
  const last = users.at(-1) || ''
  const combined = users.join(' ')
  const ids = new Set(topics.filter(([re]) => re.test(last)).map(([, id]) => id))
  if (!ids.size) ids.add(users.slice(0, -1).reverse().map(topic).find(Boolean) || selectedPart)
  const parts = anatomyHotspots.filter(p => ids.has(p.id)).flatMap(p =>
    Object.values(p.byVehicleType || [p]).map(({ label, commonIssues, replacementSigns, careTips }) =>
      ({ label, commonIssues, replacementSigns, careTips })))
  const oil = ids.has('oli_mesin') ? Object.values(oilSchedules).flatMap(s =>
    s.models.filter(m => !m.isOther).map(m => [m.name, m.intervalKm, m.intervalDays])) : undefined
  const profile = findMotorcycleProfile(last) || findMotorcycleProfile(combined, selectedModel)
  const motor = profile ? { name: profile.name, spec: profile.spec, issues: profile.issues } : undefined
  const diagnostic = findDiagnosticCode(last) || findDiagnosticCode(combined)
  const code = diagnostic ? { label: diagnostic.label, meaning: diagnostic.meaning, action: diagnostic.action } : undefined
  const checklist = /jadwal servis|servis berkala|perawatan berkala|checklist/i.test(last)
    ? maintenanceChecklist
    : undefined
  return { parts, oil, ...(motor && { motor }), ...(code && { code }), ...(checklist && { checklist }) }
}

export function cleanReply(text) {
  return text.replace(/[#*0-9]\uFE0F?\u20E3|\p{Extended_Pictographic}|\p{Regional_Indicator}|\p{Emoji_Modifier}|[\u200D\uFE0F\u{E0020}-\u{E007F}]/gu, '')
    .replace(/\*\*([^*]+)\*\*/g, '$1').replace(/[ \t]+([,.!?])/g, '$1').trim()
}
