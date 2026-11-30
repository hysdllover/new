import test from 'node:test'
import assert from 'node:assert/strict'
import { mergeDays, detailOf, detailTotal, itemsOf, examsOf, studyDays, mockTotal, lowNum, noPages } from '../src/lib/plan.js'

test('진도표: 기본 표 · 시험 · 하루 시간 배분', () => {
  const D = mergeDays([])
  assert.equal(D[0].k, '2026-11-23')
  assert.deepEqual(examsOf(D).map((e) => e.k), ['2026-12-13', '2026-12-27'])
  const tot = (k) => detailTotal(detailOf(D.find((d) => d.k === k), D))
  assert.equal(tot('2026-11-30'), 25) // 보카만
  assert.equal(tot('2026-12-01'), 300) // 하루 5시간
  assert.equal(tot('2026-12-02'), 300) // 하루 5시간
  assert.equal(tot('2026-12-04'), 300) // 하루 5시간
  assert.equal(tot('2026-12-03'), 300) // 하루 5시간
  assert.equal(tot('2026-12-12'), 100) // 시험 전날 (토익만)
  assert.equal(tot('2026-12-15'), 300) // 하루 5시간
  assert.equal(tot('2026-12-19'), 300) // 하루 5시간
  assert.equal(tot('2026-12-20'), 300) // 하루 5시간
  assert.equal(tot('2026-12-26'), 120)
  assert.ok(detailOf(D.find((d) => d.k === '2026-12-26'), D).some((r) => r.label === '기출'))
  assert.equal(tot('2026-12-25'), 300) // 하루 5시간
  assert.equal(tot('2026-12-14'), 300) // 하루 5시간
  assert.deepEqual(detailOf(D.find((d) => d.k === '2026-12-14'), D).map((r) => [r.label, r.min]), [['토스', 120], ['기출', 60], ['포켓북', 30], ['녹음', 30], ['기출 복습', 60]])
  assert.equal(tot('2026-12-10'), 300) // 하루 5시간
  assert.equal(tot('2026-12-05'), 300) // 하루 5시간
  assert.ok(D.filter((d) => d.k >= '2026-12-06' && d.k <= '2026-12-12').every((d) => !d.ts))
  assert.ok(D.filter((d) => /기출 TEST/.test(d.ts)).flatMap((d) => d.ts.match(/TEST \d+/g)).length === 12)
  assert.ok(detailOf(D.find((d) => d.k === '2026-12-25'), D)[0].items[0].tip.includes('ETS'))
  assert.equal(examsOf(D)[1].name, '토익스피킹')
  assert.equal(tot('2026-11-23'), 180)
  assert.equal(tot('2026-11-28'), 0) // 쉬는 날
  assert.equal(tot('2026-11-29'), 150) // 12/1 전은 그대로
  assert.deepEqual(detailOf(D.find((d) => d.k === '2026-12-07'), D).map((r) => r.label), ['모의고사', '채점 · 오답', '보카 복습', 'P7 보강', 'LC 보강', '알림'])
  assert.ok(!studyDays(D).some((d) => d.k === '2026-11-28'))
})

test('진도표: 앱에서 고친 날이 덮어씀 · 지운 날 · 새 날', () => {
  const D = mergeDays([{ id: '2026-11-30', lc: 'U9 (p.68–73)', note: '' }, { id: '2026-12-02', gone: true }, { id: '2026-12-28', ts: '복습', ty: '' }])
  const d = D.find((x) => x.k === '2026-11-30')
  assert.equal(d.lc, 'U9 (p.68–73)'); assert.ok(d.edited); assert.equal(d.vo, 'Day 15–18') // 안 고친 칸은 그대로
  assert.ok(!itemsOf(d).some(([l]) => l === '알림'))
  assert.ok(!D.some((x) => x.k === '2026-12-02'))
  assert.equal(D[D.length - 1].k, '2026-12-28')
  assert.equal(noPages('U9 주제 (p.68–73) · U10 (p.74–79)'), 'U9 주제 · U10')
})

test('모의고사: 범위 점수는 낮은 쪽 · 총점 자동', () => {
  assert.equal(lowNum('430~445'), 430)
  assert.equal(mockTotal({ lc: '430', rc: '405' }), '835')
  assert.equal(mockTotal({ lc: '430', rc: '405', tot: '835~850' }), '835~850')
})
