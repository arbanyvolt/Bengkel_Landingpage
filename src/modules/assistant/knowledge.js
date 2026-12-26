import { anatomyHotspots } from '../../data/anatomy.js'
import { oilSchedules } from '../../data/oilSchedule.js'

const topics = [
  [/\brem|ngerem|cakram|tromol|kampas rem/i, 'rem'],
  [/\bban\b|kemp[ei]s|botak/i, 'ban'],
  [/lampu|sein/i, 'lampu'],
  [/\baki\b|starter|stater|kelistrikan|susah (hidup|nyala)/i, 'aki_kelistrikan'],
  [/getar|gredek|cvt|rantai|kopling|tarikan|v-?belt|roller/i, 'penggerak'],
  [/\boli\b/i, 'oli_mesin'],
]

export function topic(text) {
  return topics.find(([pattern]) => pattern.test(text))?.[1]
}

export function material(messages, selectedPart) {
  const users = messages.filter(m => m.role === 'user').map(m => m.content)
  const last = users.at(-1)
  const ids = new Set(topics.filter(([re]) => re.test(last)).map(([, id]) => id))
  if (!ids.size) ids.add(users.slice(0, -1).reverse().map(topic).find(Boolean) || selectedPart)
  const parts = anatomyHotspots.filter(p => ids.has(p.id)).flatMap(p =>
    Object.values(p.byVehicleType || [p]).map(({ label, commonIssues, replacementSigns, careTips }) =>
      ({ label, commonIssues, replacementSigns, careTips })))
  const oil = ids.has('oli_mesin') ? Object.values(oilSchedules).flatMap(s =>
    s.models.filter(m => !m.isOther).map(m => [m.name, m.intervalKm, m.intervalDays])) : undefined
  return { parts, oil }
}

export function cleanReply(text) {
  return text.replace(/[#*0-9]\uFE0F?\u20E3|\p{Extended_Pictographic}|\p{Regional_Indicator}|\p{Emoji_Modifier}|[\u200D\uFE0F\u{E0020}-\u{E007F}]/gu, '')
    .replace(/\*\*([^*]+)\*\*/g, '$1').replace(/[ \t]+([,.!?])/g, '$1').trim()
}
