import test from 'node:test'
import assert from 'node:assert/strict'
import { KH_DAYS, KH_PH, KH_EXAM, khSteps, khStudyDays, khId, khTag } from '../src/lib/khs.js'

test('한능검 진도: 1/1–1/15 개념 · 1/16–1/29 2회독 · 기출 · 1/30–2/4 쉼 · 2/5–2/12 실전 · 2/13 시험', () => {
  assert.equal(KH_DAYS[0].k, '2027-01-01'); assert.equal(KH_DAYS.at(-1).k, KH_EXAM.k); assert.equal(KH_EXAM.k, '2027-02-13')
  for (let i = 1; i < KH_DAYS.length; i++) assert.equal((new Date(KH_DAYS[i].k) - new Date(KH_DAYS[i - 1].k)) / 864e5, 1, KH_DAYS[i].k)
  assert.deepEqual(KH_DAYS.filter((e) => e.t === 'x').map((e) => e.k), ['2027-01-30', '2027-01-31', '2027-02-01', '2027-02-02', '2027-02-03', '2027-02-04'])
  assert.equal(khStudyDays().length, 37)
  assert.deepEqual([1, 2, 3].map((p) => KH_DAYS.filter((e) => e.ph === p).length), [15, 14, 8])
  assert.equal(KH_PH[1].r, '1/1–1/15 · 15일'); assert.equal(KH_PH[2].r, '1/16–1/29 · 14일'); assert.equal(KH_PH[3].r, '2/5–2/12 · 8일')
  // 개념: 교재 P1~P7 단원 하루 한 단원 + 특강
  const units = KH_DAYS.filter((e) => e.ph === 1).flatMap((e) => e.rg.split(' · ')).filter((r) => /^P\d/.test(r))
  assert.deepEqual(units, ['P1. 1~2', 'P2. 1~3', 'P2. 4~6', 'P3. 1~3', 'P3. 4~6', 'P4. 1~2', 'P4. 3~5', 'P4. 6~8', 'P5. 1~2', 'P5. 3~4', 'P5. 5~6', 'P6. 1~2', 'P6. 3~4', 'P7. 1~3'])
  // 2회독: P1~P7 다시 (패턴북) → 교재 모의고사 · 기출 1–3
  assert.ok(KH_DAYS.filter((e) => e.ph === 2 && e.t === 's').every((e) => khTag(e) === '2회독' && khSteps(e).some((x) => /패턴북|연표/.test(x))))
  assert.equal(KH_DAYS.find((e) => e.k === '2027-01-25').rg, '교재 모의고사')
  // 실전: 2/5 개념 다시 깨우기 → 기출 4–8
  assert.equal(KH_DAYS.find((e) => e.k === '2027-02-05').rg, '개념 다시 깨우기')
  assert.deepEqual(KH_DAYS.filter((e) => /^기출 \d+/.test(e.rg)).map((e) => +e.rg.match(/\d+/)[0]), [1, 2, 3, 4, 5, 6, 7, 8])
  assert.equal(KH_DAYS.filter((e) => e.t === 'm').length, 9)
  for (const e of KH_DAYS) assert.ok(khSteps(e).length > 0 && khTag(e), e.k)
  assert.equal(KH_DAYS.find((e) => e.k === '2027-02-12').t, 'f'); assert.equal(khSteps(KH_DAYS.find((e) => e.k === '2027-02-12')).length, 8)
  assert.equal(khId('2027-01-01'), 'kh:2027-01-01')
})





