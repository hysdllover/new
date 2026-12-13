import test from 'node:test'
import assert from 'node:assert/strict'
import { addDays } from '../src/lib/date.js'
import { JP_DAYS, JP_BOOKS, jpSteps, jpBook, jpStudyDays, jpId } from '../src/lib/jlpt.js'

test('일본어 진도: 한권 N5 한 권 · 날짜 · 할 일', () => {
  assert.equal(JP_DAYS[0].k, '2026-12-01'); assert.equal(JP_DAYS.at(-1).k, '2027-05-03')
  assert.equal(JP_DAYS.length, 154) // 12/1 ~ 5/3 매일 (12/13부터 원래 하루 분량을 이틀로)
  assert.ok(JP_DAYS.every((e, i) => !i || e.k === addDays(JP_DAYS[i - 1].k, 1)))
  assert.ok(JP_DAYS.every((e, i) => !i || e.k > JP_DAYS[i - 1].k))
  assert.deepEqual(JP_DAYS.filter((e) => e.t === 'x').map((e) => e.k), ['2026-12-10', '2026-12-11', '2026-12-12']) // 토익 시험 주간만 쉼 (토익 시험 날부터 다시) · 토스는 접수 취소
  assert.equal(jpStudyDays().length, 151)
  assert.equal(JP_DAYS.find((e) => e.k === '2026-12-12').tx, '쉼') // 지난 날은 그대로
  assert.equal(JP_DAYS.find((e) => e.k === '2026-12-13').dt, '한자읽기 p.32–36'); assert.equal(JP_DAYS.find((e) => e.k === '2026-12-14').dt, '한자읽기 p.37–41')
  // 12/13부터 원래 하루(ok)마다 정확히 이틀
  const per = {}; for (const e of JP_DAYS.filter((x) => x.k >= '2026-12-13')) per[e.ok] = (per[e.ok] || 0) + 1
  assert.ok(Object.values(per).every((n) => n === 2)); assert.equal(Object.keys(per).length, 71)
  assert.ok(JP_DAYS.every((e) => e.kj >= 0 && e.w >= 0)); assert.equal(JP_DAYS.at(-1).wc, 330)
  for (const e of JP_DAYS.filter((x) => x.k >= '2026-12-13')) { const st = jpSteps(e); assert.ok(!st.some((x) => /^(10|35|15)분 · /.test(x)), e.k) } // 하루 30분 (5 · 20 · 5분)
  assert.ok(!JP_DAYS.some((e) => /토스|토익스피킹/.test(e.tx + e.dt))) // 토스 일정 없음
  for (const e of JP_DAYS) { const st = jpSteps(e); assert.ok(st.length > 0, e.k); assert.ok(!st.some((x) => /착붙/.test(x)), e.k) } // 착붙는 일본어는 안 씀
  assert.deepEqual(JP_BOOKS.map((b) => b[0]), ['h', 'q'])
  assert.ok(JP_DAYS.every((e) => jpBook(e) !== 'c'))
  // 핵심문법 100개: 1/2 ~ 1/24, 하루 5개, 빠짐 없이
  const g = JP_DAYS.filter((e) => e.kd === 'hg').flatMap((e) => { const [a, b] = e.dt.match(/(\d+)~(\d+)/).slice(1).map(Number); return Array.from({ length: b - a + 1 }, (_, i) => a + i) })
  assert.deepEqual(g, Array.from({ length: 100 }, (_, i) => i + 1))
  assert.equal(jpBook(JP_DAYS.find((e) => e.kd === 'm15')), 'q')
  assert.equal(jpId('2026-12-07'), 'jp:2026-12-07')
})
