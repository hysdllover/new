import test from 'node:test'
import assert from 'node:assert/strict'
import { mergeDays, detailOf, itemsToText, textToItems, tplMap, tplUse, detailTotal, itemsOf, examsOf, studyDays, mockTotal, lowNum, noPages } from '../src/lib/plan.js'

test('진도표: 기본 표 · 시험 · 하루 시간 배분', () => {
  const D = mergeDays([])
  assert.equal(D[0].k, '2026-11-23')
  assert.deepEqual(examsOf(D).map((e) => e.k), ['2026-12-13', '2026-12-27'])
  const tot = (k) => detailTotal(detailOf(D.find((d) => d.k === k), D))
  assert.equal(tot('2026-11-30'), 25) // 보카만
  assert.equal(tot('2026-12-01'), 25) // 보카만 함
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
  assert.equal(tot('2026-11-23'), 175)
  assert.equal(tot('2026-11-28'), 0) // 쉬는 날
  assert.deepEqual(detailOf(D.find((d) => d.k === '2026-12-02'), D).map((r) => [r.label, r.min]).slice(0, 3), [['보카', 25], ['모의고사', 120], ['채점 · 오답', 30]]) // 12/2 기출 · 12/1 교재로 맞바꿈
  assert.ok(D.filter((d) => d.ty === 'mock' && d.k < '2026-12-13').every((d) => !d.ts)) // 토익 모의고사 날은 토스 없음
  assert.equal(detailOf(D.find((d) => d.k === '2026-12-03'), D).find((r) => r.label === '토스').min, 100) // Part 2 실전 · Part 3
  assert.equal(detailOf(D.find((d) => d.k === '2026-12-05'), D).find((r) => r.label === '토스').min, 30) // 포켓북 템플릿
  assert.equal(D.filter((d) => /^기출문제집 \d회 LC$/.test(d.lc) && d.k > '2026-12-01').length, 7) // 2~8회 (9회는 여유분)
  assert.equal(tot('2026-11-29'), 150) // 12/1 전은 그대로
  assert.deepEqual(detailOf(D.find((d) => d.k === '2026-12-08'), D).map((r) => r.label), ['모의고사', '채점 · 오답', '보카 복습', 'P7 보강', 'LC 보강', '알림'])
  assert.ok(!studyDays(D).some((d) => d.k === '2026-11-28'))
})

test('진도표: 앱에서 고친 날이 덮어씀 · 지운 날 · 새 날', () => {
  const D = mergeDays([{ id: '2026-11-30', lc: 'U9 (p.68–73)', note: '' }, { id: '2026-12-02', gone: true }, { id: '2026-12-28', ts: '복습', ty: '' }])
  const d = D.find((x) => x.k === '2026-11-30')
  assert.equal(d.lc, 'U9 (p.68–73)'); assert.ok(d.edited); assert.equal(d.vo, 'Day 15–16') // 안 고친 칸은 그대로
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

test('상세 계획 직접 고치기: 덮어씀 · 글 ↔ 내용', () => {
  const rows = [{ label: 'LC', min: 40, items: [{ h: 'U12 (p.86–92)', steps: ['개념 읽기', '문제 풀기 → 채점'], tip: '앞뒤 흐름' }, { h: '', steps: ['받아쓰기'], tip: '' }] }]
  const D = mergeDays([{ id: '2026-12-02', detail: rows }])
  const d = D.find((x) => x.k === '2026-12-02')
  assert.ok(!d.edited) // 진도 칸은 그대로
  assert.deepEqual(detailOf(d, D), rows)
  assert.deepEqual(textToItems(itemsToText(rows[0].items)), rows[0].items)
  assert.deepEqual(textToItems('1. 하나\n2) 둘\n팁: 조심'), [{ h: '', steps: ['하나', '둘'], tip: '조심' }])
  const R = mergeDays([{ id: '2026-12-02', detail: null }])
  assert.equal(detailTotal(detailOf(R.find((x) => x.k === '2026-12-02'), R)), 300) // 되돌리면 자동 계획
})

test('템플릿: 한 번 고치면 쓰는 날이 모두 바뀜 · 시간 배분', () => {
  const D = mergeDays([]), day = (k) => D.find((d) => d.k === k)
  const U = tplMap([{ id: 'lc.p34', st: ['개념 읽기', '문제 풀기'], tip: '' }, { id: 'tip.lc.U14', tip: '바뀌는 것' }, { id: 'min', v: { lc: 40, goal: 280 } }])
  const r = detailOf(day('2026-12-03'), D, U), lcRow = r.find((x) => x.label === 'LC')
  assert.equal(lcRow.min, 40 + 50) // 옮겨 온 50분은 그대로 더함
  const u14 = lcRow.items.find((o) => o.h.startsWith('U14'))
  assert.deepEqual(u14.steps, ['개념 읽기', '문제 풀기']); assert.equal(u14.tip, '바뀌는 것')
  assert.equal(detailTotal(detailOf(day('2026-12-06'), D, U)), 280) // 하루 목표를 바꾸면 보강이 맞춰짐
  const use = tplUse(D, U)
  assert.ok(use['lc.p34'].includes('2026-12-03')); assert.ok(use['gi'].length >= 10); assert.ok(use['exam.last'].includes('2026-12-27'))
  assert.equal(detailOf(day('2026-12-27'), D)[0].items[0].steps.at(-1), '오후 3시 30분 토익스피킹 시험')
})
