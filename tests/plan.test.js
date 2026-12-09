import test from 'node:test'
import assert from 'node:assert/strict'
import { shortText, mergeDays, detailOf, itemsToText, textToItems, tplMap, tplUse, detailTotal, itemsOf, examsOf, studyDays, mockTotal, lowNum, noPages } from '../src/lib/plan.js'

test('진도표: 기본 표 · 시험 · 하루 시간 배분', () => {
  const D = mergeDays([])
  assert.equal(D[0].k, '2026-11-23')
  assert.deepEqual(examsOf(D).map((e) => e.k), ['2026-12-13', '2026-12-27'])
  const tot = (k) => detailTotal(detailOf(D.find((d) => d.k === k), D)), rows = (k) => detailOf(D.find((d) => d.k === k), D)
  // 규칙: 12/1부터 하루 4시간 (한 만큼만 적은 날 · 시험 전날 · 시험은 예외), 토익 모의고사 날 · 12/6~12/12 토스 없음
  for (const d of D.filter((x) => x.k >= '2026-12-01' && x.ty !== 'exam')) assert.ok(tot(d.k) <= 240, d.k)
  for (const k of ['2026-12-04', '2026-12-06', '2026-12-08', '2026-12-10', '2026-12-14', '2026-12-15', '2026-12-19', '2026-12-25']) assert.equal(tot(k), 240, k)
  assert.ok(D.filter((d) => d.ty === 'mock' && d.k < '2026-12-13').every((d) => !d.ts))
  assert.ok(D.filter((d) => d.k >= '2026-12-06' && d.k <= '2026-12-12').every((d) => !d.ts))
  // 한 만큼만 적은 날 · 시험 전날 · 쉬는 날
  assert.equal(tot('2026-11-30'), 25); assert.equal(tot('2026-12-01'), 25); assert.equal(tot('2026-12-02'), 85); assert.equal(tot('2026-12-03'), 175) // 한 대로 (해커스 LC DAY 10 포함)
  assert.equal(tot('2026-12-05'), 0) // 못 함
  assert.equal(tot('2026-12-09'), 100) // 단어 복습 · 해커스 RC DAY 10 · 11 한 대로
  assert.equal(tot('2026-12-11'), 190) // 단기공략 LC U9 · U10 · RC U16 · U20 · U23 (정한 단원만)
  assert.equal(tot('2026-12-07'), 180) // 모의고사 2회 920점 · 채점 · 오답만
  assert.equal(tot('2026-12-12'), 180); // 시험 전날 모의고사 · 채점만 assert.equal(tot('2026-12-26'), 120); assert.equal(tot('2026-11-28'), 0); assert.equal(tot('2026-11-29'), 150)
  // 지금 계획
  assert.ok(D.filter((d) => d.k >= '2026-12-03' && d.k <= '2026-12-12').every((d) => !d.ts)) // 토스는 토익 시험 끝나고부터
  assert.deepEqual(rows('2026-12-13').map((r) => [r.label, r.min]), [['시험', 0], ['휴식', 0], ['토스', 60]]) // 시험 끝나고 Part 3 기초
  assert.deepEqual(D.filter((d) => /^기출문제집 \d회 LC$/.test(d.lc) && d.k > '2026-12-02').map((d) => d.k), ['2026-12-07', '2026-12-10', '2026-12-12']) // 2 · 3 · 4회
  assert.deepEqual(rows('2026-12-10').map((r) => [r.label, r.min]), [['모의고사', 120], ['채점 · 오답', 60], ['LC 보강', 60], ['알림', 0]])
  assert.deepEqual(rows('2026-12-14').map((r) => [r.label, r.min]), [['토스', 120], ['기출', 60], ['포켓북', 30], ['녹음', 30]])
  assert.ok(rows('2026-12-26').some((r) => r.label === '기출'))
  assert.ok(D.filter((d) => /기출 TEST/.test(d.ts)).flatMap((d) => d.ts.match(/TEST \d+/g)).length === 12)
  assert.ok(rows('2026-12-25')[0].items[0].tip.includes('ETS'))
  assert.equal(examsOf(D)[1].name, '토익스피킹')
  // 단기공략 꼭 할 단원만 (모의고사 약점: LC P3 · P4, RC P6 · P7 추론 · 다지문), 해커스는 안 씀
  const units = (f) => D.filter((d) => d.k >= '2026-12-03').flatMap((d) => (String(d[f] || '').match(/\bU\d+/g) || []))
  assert.deepEqual(units('lc'), ['U10', 'U14', 'U15', 'U16', 'U11', 'U9', 'U10'])
  assert.deepEqual(units('rc'), ['U13', 'U14', 'U15', 'U18', 'U19', 'U21', 'U22', 'U11', 'U15', 'U16', 'U20', 'U23'])
  assert.ok(!D.some((d) => !['2026-12-03', '2026-12-09'].includes(d.k) && /해커스/.test(d.lc + d.rc))) // 해커스는 보강에만 (12/3 · 12/9는 한 것)
  // 보강 · 다시 풀기는 해커스 800+ 단원으로 (12/3~12/11)
  const bo = D.filter((d) => d.k >= '2026-12-04' && d.k <= '2026-12-11').flatMap((d) => rows(d.k)).filter((r) => /보강|다시 풀기/.test(r.label))
  assert.ok(bo.length >= 7 && bo.every((r) => /보강$/.test(r.label)))
  assert.ok(bo.filter((r) => r.label === 'RC 보강').every((r) => r.items.every((o) => o.t.startsWith('hk.') && o.h.startsWith('해커스')))) // RC 보강은 해커스
  const lcLater = D.filter((d) => d.k >= '2026-12-07' && d.k <= '2026-12-11').flatMap((d) => rows(d.k)).filter((r) => r.label === 'LC 보강')
  assert.ok(lcLater.length >= 2 && lcLater.every((r) => r.items.every((o) => !o.t.startsWith('hk.') && !/해커스/.test(o.h)))) // LC는 원래 교재 (성우)
  assert.ok(!studyDays(D).some((d) => d.k === '2026-11-28'))
})

test('진도표: 앱에서 고친 날이 덮어씀 · 지운 날 · 새 날', () => {
  const D = mergeDays([{ id: '2026-11-30', lc: 'U9 (p.68–73)', note: '' }, { id: '2026-12-02', gone: true }, { id: '2026-12-28', ts: '복습', ty: '' }])
  const d = D.find((x) => x.k === '2026-11-30')
  assert.equal(d.lc, 'U9 (p.68–73)'); assert.ok(d.edited); assert.equal(d.vo, 'Day 15–16') // 안 고친 칸은 그대로
  assert.ok(!itemsOf(d).some(([l]) => l === '알림'))
  assert.ok(!D.some((x) => x.k === '2026-12-02'))
  assert.equal(D[D.length - 1].k, '2026-12-28')
  assert.equal(shortText('해커스 DAY 19 방송 및 보도 (p.124) · 해커스 DAY 20 광고 · 기출 2회 LC 오답 정리'), '해커스 DAY 19 · 20 · 기출 2회 LC 오답 정리')
  assert.equal(noPages('U9 주제 (p.68–73) · U10 (p.74–79)'), 'U9 주제 · U10')
})

test('모의고사: 범위 점수는 낮은 쪽 · 총점 자동', () => {
  assert.equal(lowNum('430~445'), 430)
  assert.equal(mockTotal({ lc: '430', rc: '405' }), '835')
  assert.equal(mockTotal({ lc: '430', rc: '405', tot: '835~850' }), '835~850')
})

test('상세 계획 직접 고치기: 덮어씀 · 글 ↔ 내용', () => {
  const rows = [{ label: 'LC', min: 40, items: [{ h: 'U12 (p.86–92)', steps: ['개념 읽기', '문제 풀기 → 채점'], tip: '앞뒤 흐름' }, { h: '', steps: ['받아쓰기'], tip: '' }] }]
  const D = mergeDays([{ id: '2026-12-04', detail: rows }])
  const d = D.find((x) => x.k === '2026-12-04')
  assert.ok(!d.edited) // 진도 칸은 그대로
  assert.deepEqual(detailOf(d, D), rows)
  assert.deepEqual(textToItems(itemsToText(rows[0].items)), rows[0].items)
  assert.deepEqual(textToItems('1. 하나\n2) 둘\n팁: 조심'), [{ h: '', steps: ['하나', '둘'], tip: '조심' }])
  const R = mergeDays([{ id: '2026-12-04', detail: null }])
  assert.equal(detailTotal(detailOf(R.find((x) => x.k === '2026-12-04'), R)), 240) // 되돌리면 자동 계획
})

test('템플릿: 한 번 고치면 쓰는 날이 모두 바뀜 · 시간 배분', () => {
  const D = mergeDays([]), day = (k) => D.find((d) => d.k === k)
  const U = tplMap([{ id: 'lc.p34', st: ['개념 읽기', '문제 풀기'], tip: '' }, { id: 'tip.lc.U13', tip: '바뀌는 것' }, { id: 'min', v: { lc: 40, goal: 280 } }])
  const r = detailOf(day('2026-12-06'), D, U), lcRow = r.find((x) => x.label === 'LC')
  assert.equal(lcRow.min, 40) // 시간 배분의 LC 분
  const r3 = detailOf(day('2026-12-02'), D, U)
  const u14 = r3.find((x) => x.label === 'LC').items.find((o) => o.h.startsWith('U13'))
  assert.deepEqual(u14.steps, ['개념 읽기', '문제 풀기']); assert.equal(u14.tip, '바뀌는 것')
  assert.equal(detailTotal(detailOf(day('2026-12-06'), D, U)), 280) // 하루 목표를 바꾸면 보강이 맞춰짐
  const use = tplUse(D, U)
  assert.ok(use['lc.p34'].includes('2026-12-02')); assert.ok(use['lc.p34'].includes('2026-12-04')); assert.ok(use['gi'].length >= 10); assert.ok(use['exam.last'].includes('2026-12-27'))
  assert.equal(detailOf(day('2026-12-27'), D)[0].items[0].steps.at(-1), '오후 3시 30분 토익스피킹 시험')
})
