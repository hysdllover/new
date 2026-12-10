import test from 'node:test'
import assert from 'node:assert/strict'
import { JP_DAYS, JP_BOOKS, jpSteps, jpBook, jpStudyDays, jpId } from '../src/lib/jlpt.js'

test('일본어 진도: 한권 N5 한 권 · 날짜 · 할 일', () => {
  assert.equal(JP_DAYS[0].k, '2026-12-01'); assert.equal(JP_DAYS.at(-1).k, '2027-02-23')
  assert.equal(JP_DAYS.length, 85) // 12/1 ~ 2/23 매일
  assert.ok(JP_DAYS.every((e, i) => !i || e.k > JP_DAYS[i - 1].k))
  assert.deepEqual(JP_DAYS.filter((e) => e.t === 'x').map((e) => e.k), ['2026-12-10', '2026-12-11', '2026-12-12', '2026-12-27']) // 토익 시험 주간 · 토스 시험 날은 쉼 (토익 시험 날부터 다시)
  assert.equal(jpStudyDays().length, 81)
  assert.equal(JP_DAYS.find((e) => e.k === '2026-12-13').tx, 'もんだい1 ②')
  assert.equal(JP_DAYS.find((e) => e.k === '2026-12-26').kd, 'hs') // 토스 전날은 가볍게
  for (const e of JP_DAYS) { const st = jpSteps(e); assert.ok(st.length > 0, e.k); assert.ok(!st.some((x) => /착붙/.test(x)), e.k) } // 착붙는 일본어는 안 씀
  assert.deepEqual(JP_BOOKS.map((b) => b[0]), ['h', 'q'])
  assert.ok(JP_DAYS.every((e) => jpBook(e) !== 'c'))
  // 핵심문법 100개: 1/2 ~ 1/24, 하루 5개, 빠짐 없이
  const g = JP_DAYS.filter((e) => e.kd === 'hg').flatMap((e) => { const [a, b] = e.dt.match(/(\d+)~(\d+)/).slice(1).map(Number); return Array.from({ length: b - a + 1 }, (_, i) => a + i) })
  assert.deepEqual(g, Array.from({ length: 100 }, (_, i) => i + 1))
  assert.equal(jpBook(JP_DAYS.find((e) => e.kd === 'm15')), 'q')
  assert.equal(jpId('2026-12-07'), 'jp:2026-12-07')
})
