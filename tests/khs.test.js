import test from 'node:test'
import assert from 'node:assert/strict'
import { KH_DAYS, KH_PH, KH_EXAM, khSteps, khStudyDays, khId, khTag } from '../src/lib/khs.js'

test('한능검 진도: 1/24 ~ 2/12 매일 20일 (약 3주) · 2/13 시험', () => {
  assert.equal(KH_DAYS[0].k, '2027-01-24'); assert.equal(KH_DAYS.at(-1).k, KH_EXAM.k); assert.equal(KH_EXAM.k, '2027-02-13')
  assert.equal(khStudyDays().length, 20)
  for (let i = 1; i < KH_DAYS.length; i++) assert.equal((new Date(KH_DAYS[i].k) - new Date(KH_DAYS[i - 1].k)) / 864e5, 1, KH_DAYS[i].k)
  assert.deepEqual([1, 2].map((p) => KH_DAYS.filter((e) => e.ph === p).length), [8, 12])
  assert.equal(KH_PH[1].r, '1/24–1/31 · 8일')
  // 개념: 교재 P1~P7 단원 빠짐 없이 (하루 두 단원) + 특강
  const units = KH_DAYS.filter((e) => e.ph === 1).flatMap((e) => e.rg.split(' · ')).filter((r) => /^P\d/.test(r))
  assert.deepEqual(units, ['P1. 1~2', 'P2. 1~3', 'P2. 4~6', 'P3. 1~3', 'P3. 4~6', 'P4. 1~2', 'P4. 3~5', 'P4. 6~8', 'P5. 1~2', 'P5. 3~4', 'P5. 5~6', 'P6. 1~2', 'P6. 3~4', 'P7. 1~3'])
  // 실전: 교재 모의 1 + 기출 8
  assert.equal(KH_DAYS.filter((e) => e.t === 'm').length, 9)
  assert.deepEqual(KH_DAYS.filter((e) => /^기출 \d+/.test(e.rg)).map((e) => +e.rg.match(/\d+/)[0]), [1, 2, 3, 4, 5, 6, 7, 8])
  for (const e of KH_DAYS) assert.ok(khSteps(e).length > 0 && khTag(e), e.k)
  assert.equal(KH_DAYS.find((e) => e.k === '2027-02-12').t, 'f'); assert.equal(khSteps(KH_DAYS.find((e) => e.k === '2027-02-12')).length, 8)
  assert.equal(khSteps(KH_DAYS[0]).filter((x) => x.startsWith('빈출개념 정독')).length, 2)
  assert.equal(khId('2027-01-24'), 'kh:2027-01-24')
})

