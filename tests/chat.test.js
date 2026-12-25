import test from 'node:test'
import assert from 'node:assert/strict'
import handler from '../api/chat.js'

const keys = {
  GEMINI_API_KEY_10: 'ten', GEMINI_API_KEY_2: 'two', GEMINI_API_KEY: 'one',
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
