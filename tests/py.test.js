import test from 'node:test'
import assert from 'node:assert/strict'
import { PY_DAYS, PY_PH, PY_EXAM, pySteps, pyStudyDays, pyId, pyTag } from '../src/lib/py.js'

test('파이썬 진도: 12/28부터 토 · 일도 매일 · 토요일 결과물 뺌 · 35일 · 1/30 – 2/14 쉼 · 남는 날은 여유 · 2/26 입학식', () => {
  assert.equal(PY_DAYS[0].k, '2026-12-28'); assert.equal(PY_DAYS.at(-1).k, PY_EXAM.k); assert.equal(PY_EXAM.k, '2027-02-26')
  for (let i = 1; i < PY_DAYS.length; i++) assert.equal((new Date(PY_DAYS[i].k) - new Date(PY_DAYS[i - 1].k)) / 864e5, 1, PY_DAYS[i].k)
  assert.equal(pyStudyDays().length, 35)
  // 쉬는 기간 앞뒤 빼고는 매일 공부 (토 · 일 포함), 남는 날만 여유
  const S = pyStudyDays().map((e) => e.k)
  assert.equal(S[0], '2026-12-28'); assert.equal(S.filter((k) => k < '2027-01-30').at(-1), '2027-01-21'); assert.equal(S.at(-1), '2027-02-24')
  for (let i = 1; i < 25; i++) assert.equal((new Date(S[i]) - new Date(S[i - 1])) / 864e5, 1, S[i])
  assert.ok(PY_DAYS.filter((e) => [0, 6].includes(new Date(e.k).getDay()) && e.k < '2027-01-22').every((e) => e.t !== 'x'), '주말도 진도')
  assert.ok(PY_DAYS.filter((e) => e.k >= '2027-01-30' && e.k <= '2027-02-14').every((e) => e.t === 'x' && pyTag(e) === '쉼'))
  assert.deepEqual(PY_DAYS.filter((e) => e.t === 'x' && e.sun).map((e) => e.k), ['2027-01-22', '2027-01-23', '2027-01-24', '2027-01-25', '2027-01-26', '2027-01-27', '2027-01-28', '2027-01-29', '2027-02-25'])
  // 순서는 처음 계획 그대로 (결과물만 뺌): 12/28 – 1/1은 그대로, 1/2(토)에 03-2
  assert.equal(PY_DAYS.find((e) => e.k === '2026-12-28').rg, '01-1, 01-3 · p.32–39, 68–81'); assert.equal(PY_DAYS.find((e) => e.k === '2026-12-30').sec, '02-3'); assert.equal(PY_DAYS.find((e) => e.k === '2027-01-02').sec, '03-2')
  assert.equal(PY_DAYS.filter((e) => e.sec === '결과물').length, 0)
  // 교재 날은 4교시, 쪽 범위가 있음
  for (const e of PY_DAYS.filter((x) => x.t === 's')) { assert.ok(e.pg, e.k); assert.equal(pySteps(e).filter((s) => /교시/.test(s)).length, 4, e.k) }
  // 파일 다루는 날은 Colab 내려받기 (파일 처리 · 종합 과제 · 가계부)
  assert.equal(PY_DAYS.filter((e) => e.file).length, 5); assert.ok(PY_DAYS.filter((e) => e.file).every((e) => pySteps(e).some((s) => /내려받기/.test(s))))
  assert.ok(PY_DAYS.find((e) => e.tx === '파일 처리').file)
  assert.ok(PY_PH.slice(1).every((p) => p.r)); assert.equal(PY_PH[5].r, '2/15–2/24 · 10일')
  assert.equal(pyId('2026-12-28'), 'py:2026-12-28')
  for (const e of PY_DAYS) assert.ok(pySteps(e).length > 0, e.k)
})
