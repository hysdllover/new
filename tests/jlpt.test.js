import test from 'node:test'
import assert from 'node:assert/strict'
import { addDays } from '../src/lib/date.js'
import { JP_DAYS, JP_BOOKS, JP_EXAM, jpSteps, jpBook, jpStudyDays, jpId } from '../src/lib/jlpt.js'

const at = (k) => JP_DAYS.find((e) => e.k === k)
const nums = (L, re) => L.flatMap((e) => { const [a, b] = e.dt.match(re).slice(1).map(Number); return Array.from({ length: b - a + 1 }, (_, i) => a + i) })

test('일본어 진도: 12/14까지 그대로 · 12/15 하루 2시간 → 12/18부터 1시간 30분 · 2027.7.4 JLPT N4', () => {
  assert.equal(JP_DAYS[0].k, '2026-12-01'); assert.equal(JP_DAYS.at(-1).k, JP_EXAM.k); assert.equal(JP_EXAM.k, '2027-07-04')
  assert.ok(JP_DAYS.every((e, i) => !i || e.k === addDays(JP_DAYS[i - 1].k, 1))) // 매일 하루씩, 빠짐 · 겹침 없음
  assert.deepEqual(JP_DAYS.filter((e) => e.t === 'x').map((e) => e.k), ['2026-12-10', '2026-12-11', '2026-12-12', '2026-12-17', '2026-12-19', '2026-12-22', '2026-12-25', '2026-12-26', '2026-12-27']) // 토익 시험 주간 쉼 · 12/17 · 12/19 · 12/22 · 12/25~12/27 못 함
  assert.equal(at('2027-07-04').t, 'e'); assert.equal(jpStudyDays().length, JP_DAYS.length - 10)
  assert.equal(at('2026-12-17').kd, 'miss'); assert.equal(at('2026-12-18').tx, 'もんだい2 ③'); assert.equal(at('2026-12-20').tx, 'もんだい3 ①'); assert.equal(at('2026-12-21').tx, 'もんだい3 ② 前半'); assert.equal(at('2026-12-23').kd, 'note'); assert.equal(at('2026-12-24').kd, 'part'); assert.equal(at('2026-12-25').kd, 'miss'); assert.equal(at('2026-12-27').kd, 'miss'); assert.equal(at('2026-12-28').tx, 'もんだい3 ② 後半'); assert.equal(at('2026-12-30').dt, '문맥구성 p.107–111 · 확인문제') // 12/23은 오답노트, 진도는 하루씩 // 12/21부터 もんだい3 ② · ③ 하루 반씩
  // 지난 날은 그대로 (12/13 분량은 12/13 · 12/14 이틀에 나눠 함)
  assert.equal(at('2026-12-13').dt, '한자읽기 p.32–36'); assert.equal(at('2026-12-14').dt, '한자읽기 p.37–41')
  // 12/15부터 N5 남은 것: 원래 하루(1시간) 분량을 두 개씩 → 하루 2시간
  assert.deepEqual(at('2026-12-15').parts.map((p) => p.tx), ['もんだい1 ③', 'もんだい1 복습'])
  const n5 = JP_DAYS.filter((e) => e.k >= '2026-12-15' && !e.b)
  assert.ok(n5.filter((e) => e.k < '2026-12-18').every((e) => (e.parts?.length || 1) <= 2))
  // 12/18부터: 반 나눈 것 셋 (= 원래 하루 분량 1개 반) 이하
  const units = (e) => (e.parts || [e]).reduce((n, p) => n + (p.hi !== undefined || p.sp || p.half ? 0.5 : 1), 0)
  assert.ok(n5.filter((e) => e.k >= '2026-12-18' && !e.parts?.some((p) => p.kd === 'hm1')).every((e) => units(e) <= (e.k < '2026-12-19' ? 1.5 : 1)), '12/18 하루 1개 반 · 12/19부터 1개')
  assert.ok(n5.filter((e) => e.parts?.some((p) => p.kd === 'hm1')).every((e) => e.parts.map((p) => p.kd).join() === 'hm1,hm2')) // 모의 1 · 2부는 같은 날
  const flat = JP_DAYS.flatMap((e) => e.parts || [e]).filter((e) => !e.b)
  assert.deepEqual(nums(flat.filter((e) => e.kd === 'hg'), /(\d+)~(\d+)번/), Array.from({ length: 100 }, (_, i) => i + 1)) // N5 핵심문법 100개 빠짐 없이
  assert.ok(n5.at(-1).k < '2027-03-01') // N5는 2월 중순까지
  // N4: 문자·어휘 → 문법(하루 6개, 120번까지) → 독해 → 청해 → 2 · 3회독 → 실전 → 시험
  const N4 = JP_DAYS.filter((e) => e.b === 'n')
  assert.equal(N4[0].k, addDays(n5.at(-1).k, 1))
  assert.deepEqual(nums(N4.filter((e) => e.kd === 'n4g'), /(\d+)~(\d+)번/), Array.from({ length: 120 }, (_, i) => i + 1))
  const ph = N4.map((e) => e.ph); assert.ok(ph.every((p, i) => !i || p >= ph[i - 1])) // 구간 순서대로
  const mocks = N4.filter((e) => e.kd === 'n4m'); assert.ok(mocks.length >= 4 && mocks.every((e) => e.k >= '2027-05-01'))
  assert.ok(mocks.every((e) => ![0, 6].includes(new Date(e.k).getDay())), '주말엔 모의고사 없음')
  // 주말이라고 분량을 늘리지 않음: 주말 날의 쪽수 · 할 일 시간이 그 주 평일 최대보다 많지 않음
  const pages = (e) => (e.parts || [e]).reduce((n, p) => { const m = p.dt.match(/p\.(\d+)–(\d+)/); return n + (m ? +m[2] - +m[1] + 1 : 0) }, 0)
  for (const e of JP_DAYS.filter((x) => x.k >= '2026-12-19' && [0, 6].includes(new Date(x.k).getDay()))) { const wk = JP_DAYS.filter((x) => Math.abs(new Date(x.k) - new Date(e.k)) <= 3 * 864e5 && ![0, 6].includes(new Date(x.k).getDay())); assert.ok(pages(e) <= Math.max(10, ...wk.map(pages)), e.k + ' 쪽수') }
  assert.equal(at('2027-07-03').kd, 'n4eve')
  assert.ok(jpSteps(at('2027-03-15')).some((x) => /접수/.test(x)))
  for (const e of N4.filter((x) => ['n4v', 'n4g', 'n4r', 'n4l', 'n4w', 'n4gt'].includes(x.kd))) assert.equal(jpSteps(e).reduce((n, x) => n + (+(x.match(/^(\d+)분/) || [0, 0])[1]), 0), 75, e.k) // N4 하루 75분
  assert.ok(!JP_DAYS.some((e) => e.k >= '2026-12-23' && (e.parts || [e]).some((p) => p.tx === '주간 복습')), '일본어 주간 복습 없음')
  assert.ok(JP_DAYS.every((e) => e.kj >= 0 && e.w >= 0))
  assert.ok(!JP_DAYS.some((e) => /토스|토익스피킹/.test(e.tx + e.dt)))
  for (const e of JP_DAYS) { const st = jpSteps(e); assert.ok(st.length > 0, e.k); assert.ok(!st.some((x) => /착붙/.test(x)), e.k) }
  assert.deepEqual(JP_BOOKS.map((b) => b[0]), ['h', 'n', 'q'])
  assert.equal(jpBook(at('2026-12-15')), 'h'); assert.equal(jpBook(N4[0]), 'n')
  assert.equal(jpId('2026-12-07'), 'jp:2026-12-07')
})

test('일본어 체크 반영: 지난 날 체크가 없으면 그 분량부터 다음 날로, 체크하면 원래대로 (시험 날은 그대로)', async () => {
  const { jpPlan, JP_DAYS, JP_EXAM } = await import('../src/lib/jlpt.js')
  const { kjPlan, kjOf } = await import('../src/lib/kanji.js')
  const at = (days, k) => days.find((e) => e.k === k)
  const none = jpPlan({}, '2026-12-31')
  assert.deepEqual(none.miss, ['2026-12-28', '2026-12-29', '2026-12-30'])
  assert.ok(none.miss.every((k) => at(none.days, k).t === 'x' && at(none.days, k).auto))
  assert.equal(at(none.days, '2026-12-31').tx, at(JP_DAYS, '2026-12-28').tx) // 안 한 것부터
  assert.equal(none.days.at(-1).k, JP_EXAM.k)
  const one = jpPlan({ 'jp:2026-12-28': true }, '2026-12-31')
  assert.deepEqual(one.miss, ['2026-12-29', '2026-12-30']); assert.equal(at(one.days, '2026-12-28').tx, at(JP_DAYS, '2026-12-28').tx); assert.equal(at(one.days, '2026-12-31').tx, at(JP_DAYS, '2026-12-29').tx)
  const all = jpPlan({ 'jp:2026-12-28': true, 'jp:2026-12-29': true, 'jp:2026-12-30': true }, '2026-12-31')
  assert.deepEqual(all.miss, []); assert.equal(all.days, JP_DAYS)
  assert.deepEqual(jpPlan({}, '2026-12-28').miss, []) // 오늘은 아직 못 한 날이 아님
  const kj = kjPlan({}, '2026-12-30')
  assert.deepEqual(kj.miss, ['2026-12-28', '2026-12-29']); assert.equal(kj.of('2026-12-30').sh, kjOf('2026-12-28').sh); assert.ok(kj.of('2026-12-28').auto)
  assert.deepEqual(kjPlan({ 'kj:2026-12-28': true, 'kj:2026-12-29': true }, '2026-12-30').miss, [])
})
