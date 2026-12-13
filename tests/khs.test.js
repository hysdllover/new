import test from 'node:test'
import assert from 'node:assert/strict'
import { KH_DAYS, KH_PH, KH_EXAM, khSteps, khStudyDays, khId, khTag } from '../src/lib/khs.js'

test('한능검 진도: 12/14 ~ 2/12 매일 61일 · 2/13 시험', () => {
  assert.equal(KH_DAYS[0].k, '2026-12-14'); assert.equal(KH_DAYS.at(-1).k, KH_EXAM.k)
  assert.equal(khStudyDays().length, 61)
  for (let i = 1; i < KH_DAYS.length; i++) assert.equal((new Date(KH_DAYS[i].k) - new Date(KH_DAYS[i - 1].k)) / 864e5, 1, KH_DAYS[i].k)
  assert.deepEqual([1, 2, 3, 4].map((p) => KH_DAYS.filter((e) => e.ph === p).length), [14, 14, 7, 26])
  assert.equal(KH_PH[1].r, '12/14–12/27 · 14일')
  // 실전: 교재 모의 2 + 기출 19
  assert.equal(KH_DAYS.filter((e) => e.t === 'm').length, 21)
  assert.deepEqual(KH_DAYS.filter((e) => /^기출 \d+$/.test(e.rg)).map((e) => +e.rg.slice(3)), Array.from({ length: 19 }, (_, i) => i + 1))
  for (const e of KH_DAYS) assert.ok(khSteps(e).length > 0 && khTag(e), e.k)
  assert.equal(KH_DAYS.find((e) => e.k === '2027-02-12').t, 'f'); assert.equal(khSteps(KH_DAYS.find((e) => e.k === '2027-02-12')).length, 8)
  assert.equal(khId('2026-12-14'), 'kh:2026-12-14')
})
