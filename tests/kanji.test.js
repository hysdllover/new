import test from 'node:test'
import assert from 'node:assert/strict'
import { addDays } from '../src/lib/date.js'
import { KJ_DAYS, KJ_START, KJ_FIRST_END, kjOf } from '../src/lib/kanji.js'

test('상용한자: 12/17부터 매일 · 1회독 51과 + 보너스 빠짐 없이 · 7/3까지', () => {
  assert.equal(KJ_START, '2026-12-17'); assert.equal(KJ_DAYS[0].k, KJ_START); assert.equal(KJ_DAYS.at(-1).k, '2027-07-03')
  assert.ok(KJ_DAYS.every((d, i) => !i || d.k === addDays(KJ_DAYS[i - 1].k, 1)))
  // 1회독: p.13 ~ p.505 쪽이 이어지고 하루 4쪽 안팎 (읽기 날 빼고)
  const S = KJ_DAYS.filter((d) => d.t === 's'), pg = S.map((d) => d.rg.match(/p\.(\d+)–(\d+)$/).slice(1).map(Number))
  assert.equal(pg[0][0], 13); assert.equal(pg.at(-1)[1], 505)
  for (let i = 1; i < pg.length; i++) assert.equal(pg[i][0], pg[i - 1][1] + 1, S[i].k)
  assert.ok(S.filter((d) => /마당 \d|II \d/.test(d.rg) && !/준비/.test(d.rg)).every((d, i) => { const [a, b] = d.rg.match(/p\.(\d+)–(\d+)$/).slice(1).map(Number); return b - a + 1 <= 5 }))
  const lessons = new Set(S.map((d) => (d.rg.match(/ (\d{2}) /) || [])[1]).filter(Boolean)); for (let n = 1; n <= 51; n++) assert.ok(lessons.has(String(n).padStart(2, '0')), 'lesson ' + n)
  assert.ok(KJ_FIRST_END < '2027-06-01')
  // 7일마다 순환 복습, 그 뒤 2회독 · N4 한자
  assert.ok(KJ_DAYS.filter((d) => d.t === 'r').length >= 20)
  assert.ok(KJ_DAYS.some((d) => d.t === 'v') && KJ_DAYS.some((d) => d.t === 'n'))
  assert.ok(KJ_DAYS.every((d) => d.st.length > 0 && d.st.reduce((n, x) => n + (+(x.match(/^(\d+)분/) || [0, 0])[1]), 0) === 30), '하루 30분')
  assert.equal(kjOf('2026-12-16'), null); assert.ok(kjOf('2026-12-17').rg.includes('학습법'))
})
