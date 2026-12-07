import test from 'node:test'
import assert from 'node:assert/strict'
import { JP_DAYS, jpSteps, jpBook, jpStudyDays, jpId } from '../src/lib/jlpt.js'

test('일본어 진도: 날짜 · 할 일 · 교재', () => {
  assert.equal(JP_DAYS[0].k, '2026-12-01'); assert.equal(JP_DAYS.at(-1).k, '2027-03-07')
  assert.equal(JP_DAYS.length, 97) // 12/1 ~ 3/7 매일
  assert.ok(JP_DAYS.every((e, i) => !i || e.k > JP_DAYS[i - 1].k))
  assert.deepEqual(JP_DAYS.filter((e) => e.t === 'x').map((e) => e.k), ['2026-12-13', '2026-12-27']) // 토익 · 토스 시험 날은 쉼
  for (const e of JP_DAYS) assert.ok(jpSteps(e).length > 0, e.k)
  assert.equal(jpStudyDays().length, 95)
  assert.equal(jpBook(JP_DAYS.find((e) => e.k === '2026-12-09')), 'h'); assert.equal(jpBook(JP_DAYS.find((e) => e.k === '2027-01-05')), 'c'); assert.equal(jpBook(JP_DAYS.find((e) => e.k === '2027-01-10')), 'q')
  const u6 = JP_DAYS.find((e) => e.k === '2027-01-05') // 착붙 U6 첫날: 지난 과 복습부터
  assert.match(jpSteps(u6)[0], /U6 「확인해 볼까요\?」.*p\.96/)
  assert.equal(JP_DAYS.find((e) => e.k === '2027-01-31').wc, 260)
  assert.equal(jpId('2026-12-07'), 'jp:2026-12-07')
})
