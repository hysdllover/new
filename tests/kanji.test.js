import test from 'node:test'
import assert from 'node:assert/strict'
import { addDays } from '../src/lib/date.js'
import { KJ_DAYS, KJ_START, KJ_FIRST_END, kjOf } from '../src/lib/kanji.js'

test('상용한자: 12/17부터 매일 · N4 · N5 한자만 하루 한 과 (51과 빠짐 없이) · 7/3까지', () => {
  assert.equal(KJ_START, '2026-12-17'); assert.equal(KJ_DAYS[0].k, KJ_START); assert.equal(KJ_DAYS.at(-1).k, '2027-07-03')
  assert.ok(KJ_DAYS.every((d, i) => !i || d.k === addDays(KJ_DAYS[i - 1].k, 1)))
  assert.deepEqual(KJ_DAYS.filter((d) => d.t === 'x').map((d) => d.k), ['2026-12-22', '2026-12-25', '2026-12-26']); assert.equal(kjOf('2026-12-25'), null) // 못 한 날
  // 1회독: p.13 ~ p.488 쪽이 이어짐 (특별 보너스는 뺌), 과는 하루 한 과, 과 진도는 N4 · N5 한자만
  const S = KJ_DAYS.filter((d) => d.t === 's'), pg = S.map((d) => d.rg.match(/p\.(\d+)–(\d+)/).slice(1).map(Number))
  assert.equal(pg[0][0], 13); assert.equal(pg.at(-1)[1], 488)
  for (let i = 1; i < pg.length; i++) assert.equal(pg[i][0], pg[i - 1][1] + 1, S[i].k)
  const L = S.filter((d) => /^한자 \d{2}$/.test(d.tx)); assert.deepEqual(L.map((d) => +d.tx.slice(3)), Array.from({ length: 51 }, (_, i) => i + 1))
  assert.ok(L.every((d) => d.rg.endsWith('N4 · N5 한자만') && d.st.some((x) => /N4 표시 한자만/.test(x))))
  assert.ok(!KJ_DAYS.some((d) => /24법칙|특별 보너스/.test(d.rg)))
  assert.equal(KJ_FIRST_END, '2027-02-18')
  // 7일마다 순환 복습, 그 뒤 2 · 3회독 → 퀴즈
  assert.ok(KJ_DAYS.filter((d) => d.t === 'r').length >= 20)
  assert.equal(KJ_DAYS.filter((d) => d.t === 'v').length, 28); assert.ok(KJ_DAYS.some((d) => d.t === 'n'))
  assert.ok(KJ_DAYS.filter((d) => d.t !== 'x').every((d) => d.st.reduce((n, x) => n + (+(x.match(/^(\d+)분/) || [0, 0])[1]), 0) === 30), '하루 30분')
  assert.ok(KJ_DAYS.every((d) => d.sh && d.sh.length <= 12), '달력 칸용 짧은 이름'); assert.equal(kjOf('2026-12-19').sh, '01 숫자')
  assert.equal(kjOf('2026-12-16'), null); assert.ok(kjOf('2026-12-17').rg.includes('학습법'))
})
