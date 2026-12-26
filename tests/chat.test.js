import test from 'node:test'
import assert from 'node:assert/strict'
import handler from '../api/chat.js'

const keys = {
  GEMINI_API_KEY_10: 'ten', GEMINI_API_KEY2: 'two', GEMINI_API_KEY: 'one',
  GEMINI_API_KEY_3: ' two ', GEMINI_API_KEY_4: ' ', GEMINI_API_KEY_OTHER: 'ignored',
}

for (const [name, statuses, expected, code] of [
  ['primary', [200], ['one'], 200],
  ['numeric order and deduplication', [401, 403, 200], ['one', 'two', 'ten'], 200],
  ['invalid key', [400, 200], ['one', 'two'], 200],
  ['all rejected', [401, 401, 401], ['one', 'two', 'ten'], 502],
  ['quota exhausted', [429], ['one'], 502],
  ['short retry', [429, 200], ['one', 'one'], 200],
  ['no credentials', [], [], 503],
]) {
  test(name, async t => {
    const original = process.env
    t.after(() => { process.env = original })
    process.env = code === 503 ? {} : { ...keys }
    const calls = []
    t.mock.method(globalThis, 'fetch', async (_, options) => {
      calls.push(options.headers.Authorization.slice(7))
      assert.equal(JSON.parse(options.body).model, 'gemini-3.5-flash-lite')
      const status = statuses.shift()
      const headers = status === 429 && statuses.length ? { 'Retry-After': '1' } : {}
      return Response.json(status === 400 ? { error: 'API_KEY_INVALID' } :
        { choices: [{ message: { content: 'OK' } }] }, { status, headers })
    })
    const res = {
      setHeader() {}, status(n) { this.code = n; return this }, end() {},
      json(data) { this.data = data },
    }
    await handler({
      method: 'POST', headers: { 'content-type': 'application/json' },
      body: { messages: [{ role: 'user', content: 'Cek oli' }] },
    }, res)
    assert.deepEqual(calls, expected)
    assert.equal(res.code, code)
    assert.deepEqual(res.data, code === 200 ? { reply: 'OK' } : undefined)
  })
}

import { cleanReply, material } from '../src/modules/assistant/knowledge.js'
import { localAnswer } from '../src/modules/assistant/chat.js'

test('remove emoji sequences without changing mileage', () => {
  assert.equal(cleanReply('**2.000 km** \u{1F44D}\u{1F3FD} \u{1F1EE}\u{1F1E9}'), '2.000 km')
})

test('short follow-up retains the oil topic and model reference', () => {
  const data = material([{role:'user',content:'oli NMAX'}, {role:'assistant',content:'Berapa km?'}, {role:'user',content:'2500'}])
  assert.ok(data.oil.some(([model]) => model.includes('NMAX')))
  assert.ok(!material([{role:'user',content:'rem bunyi'}]).oil)
})

test('local follow-up adds signs instead of repeating the first response', () => {
  const first = localAnswer('matic getar', {}, {})
  const next = localAnswer('cuma pas awal', {}, {}, [first])
  assert.equal(next.suggestion.partId, 'penggerak')
  assert.notEqual(next.content, first.content)
  assert.equal(localAnswer('makasih', {}, {}).content, 'Sama-sama.')
})

test('encyclopedia material and localAnswer handle diagnostic codes and model-specific issues', () => {
  const nmaxMat = material([{ role: 'user', content: 'NMAX muncul kode 12' }])
  assert.equal(nmaxMat.motor.name, 'Yamaha NMAX 155 & Aerox 155 VVA')
  assert.equal(nmaxMat.code.label, 'Yamaha Kode 12')

  const codeReply = localAnswer('NMAX muncul kode 12', {}, {})
  assert.ok(codeReply.content.includes('soket 3-fase spul SMG'))

  const oilMilk = localAnswer('oli mesin jadi kopi susu', {}, {})
  assert.ok(oilMilk.content.includes('water pump'))

  const cbReply = localAnswer('CB150R bunyi klotok di mesin', {}, {})
  assert.ok(cbReply.content.includes('CB150R'))
  assert.ok(cbReply.content.includes('tensioner'))
})
