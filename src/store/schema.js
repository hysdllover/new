// 데이터 모음 (컬렉션) — 레코드마다 id · updatedAt · deviceId (동기화 병합 기준)
// plan: 앱에서 고친 날 { id: 'YYYY-MM-DD', lc, rc, vo, ts, et, ty, note, gone } — 기본 표(src/lib/plan.js) 위에 덮어씀
// checks: 날마다 끝냄 { id: 'YYYY-MM-DD', done }
// mocks: 모의고사 기록 { d, b, lc, rc, tot, lw, rw, lwn, rwn, time, p: [P1..P7 정답률], a: [분석] }
// tpl: 상세 계획 템플릿 고침 { id: 템플릿 id, st: [단계], tip } · { id: 'min', v: { 시간 키: 분 } }
// settings: { id: 'main', ... } · live: 동기화 · 백업 표시 (기기별)
// exams · scores · tasks · materials · sessions · days: 예전 앱 데이터 (쓰지 않지만 동기화 · 백업에서 지우지 않게 남김)
export const COLL_NAMES = ['plan', 'checks', 'mocks', 'tpl', 'settings', 'live', 'exams', 'scores', 'tasks', 'materials', 'sessions', 'days']
export const emptyState = () => Object.fromEntries(COLL_NAMES.map((c) => [c, {}]))

export const PALETTE = ['#4a5a78', '#7a8660', '#a99bc4', '#c9a0a8', '#8a9bb5', '#b5a47a', '#7fa3a0', '#8c8c86']

export const DEFAULT_SETTINGS = {
  id: 'main',
  theme: 'basic', // basic · pencil
  handFx: true, // 필기 느낌 (연필 선 · 손으로 그은 체크)
  accent: '#4a5a78',
  widgetTheme: 'basic', // 위젯: basic(블루그레이) · paper · pencil
  widgetFontMode: 'app', // 위젯 글꼴: app(앱과 같게) · sys(시스템)
  widgetFont: '', // 앱 글꼴(내 글꼴)의 PostScript 이름 — 글꼴을 넣으면 채워짐. iOS 에 설치된 글꼴만 Scriptable 이 씀
}
