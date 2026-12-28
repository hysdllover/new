import test from 'node:test'
import assert from 'node:assert/strict'
import { PY_DAYS, PY_PH, PY_EXAM, pySteps, pyStudyDays, pyId, pyTag } from '../src/lib/py.js'

test('파이썬 진도: 12/28 – 2/25 · 39일 · 일요일 쉼 · 보충 · 1/30 – 2/14 쉼 · 2/26 입학식', () => {
  assert.equal(PY_DAYS[0].k, '2026-12-28'); assert.equal(PY_DAYS.at(-1).k, PY_EXAM.k); assert.equal(PY_EXAM.k, '2027-02-26')
  for (let i = 1; i < PY_DAYS.length; i++) assert.equal((new Date(PY_DAYS[i].k) - new Date(PY_DAYS[i - 1].k)) / 864e5, 1, PY_DAYS[i].k)
  assert.equal(pyStudyDays().length, 39)
  // 공부하는 날은 월 – 토, 일요일은 늘 쉼 · 보충
  for (const e of PY_DAYS) { const wd = new Date(e.k).getDay(); if (e.t !== 'e') assert.equal(e.t === 'x', wd === 0 || (e.k >= '2027-01-30' && e.k <= '2027-02-14'), e.k) }
  assert.ok(PY_DAYS.filter((e) => e.k >= '2027-01-30' && e.k <= '2027-02-14').every((e) => e.t === 'x' && pyTag(e) === '쉼'))
  // 토요일(1/2 · 1/9 · 1/16 · 1/23)은 결과물
  assert.deepEqual(PY_DAYS.filter((e) => e.sec === '결과물').map((e) => e.k), ['2027-01-02', '2027-01-09', '2027-01-16', '2027-01-23'])
  // 교재 날은 4교시, 쪽 범위가 있음
  for (const e of PY_DAYS.filter((x) => x.t === 's')) { assert.ok(e.pg, e.k); assert.equal(pySteps(e).filter((s) => /교시/.test(s)).length, 4, e.k) }
  assert.equal(PY_DAYS.find((e) => e.k === '2026-12-28').rg, '01-1, 01-3 · p.32–39, 68–81')
  // 파일 다루는 날은 Colab 내려받기
  for (const k of ['2027-01-20', '2027-01-23', '2027-02-19', '2027-02-23']) assert.ok(pySteps(PY_DAYS.find((e) => e.k === k)).some((s) => /내려받기/.test(s)), k)
  assert.ok(PY_PH.slice(1).every((p) => p.r)); assert.equal(PY_PH[5].r, '2/15–2/25 · 10일')
  assert.equal(pyId('2026-12-28'), 'py:2026-12-28')
  for (const e of PY_DAYS) assert.ok(pySteps(e).length > 0, e.k)
})
