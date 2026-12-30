// 위젯용 요약 (widget.json): 위젯은 이것만 읽어서 그림 — 오늘은 위젯이 그날 날짜로 다시 골라 씀
// 일본어(JLPT)가 메인: 목표(N5 마무리) D-day · 끝낸 날 · 구간 · 날마다 할 일 + 한능검(kh) 같은 모양 (토익은 끝나서 뺌)
import { list, settings } from '../store/store.js'
import { today, addDays } from '../lib/date.js'
import { JP_BOOKS, JP_EXAM, jpBook, jpSteps, jpId, jpStudyDays, jpPlan } from '../lib/jlpt.js'
import { kjPlan } from '../lib/kanji.js'
import { KH_DAYS, KH_PH, KH_EXAM, KH_START, khSteps, khTag, khId, khStudyDays } from '../lib/khs.js'

export const WIDGET_VER = 3
const BK = Object.fromEntries(JP_BOOKS.map(([c, l]) => [c, l]))

export function widgetPayload() {
  const st = settings(), t0 = today()
  const done = Object.fromEntries(list('checks').filter((c) => c.done).map((c) => [c.id, true]))
  const { days: JP_DAYS, ph: JP_PH } = jpPlan(done, t0), kjOf = kjPlan(done, t0).of // 체크 반영 진도
  const S = jpStudyDays(JP_DAYS), isDone = (e) => !!done[jpId(e.k)]
  return {
    v: WIDGET_VER, at: Date.now(), theme: st.widgetTheme || 'basic', font: st.widgetFontMode === 'sys' ? '' : st.widgetFont || '',
    goal: { name: JP_EXAM.name, date: JP_EXAM.k },
    prog: { done: S.filter(isDone).length, total: S.length },
    ph: JP_PH.slice(1).map((p, i) => { const P = S.filter((e) => e.ph === i + 1), ds = JP_DAYS.filter((e) => e.ph === i + 1); return { n: p.n, r: p.r, from: ds[0]?.k || '', to: ds.at(-1)?.k || '', done: P.filter(isDone).length, total: P.length } }).filter((p) => p.from), // 빈 구간은 빼기
    days: JP_DAYS.filter((e) => e.k >= addDays(t0, -1) && e.k <= addDays(t0, 14)).map((e) => ({
      k: e.k, x: e.t === 'x' ? 1 : 0, e: e.t === 'e' ? 1 : 0, done: isDone(e), bk: BK[jpBook(e)] || '', tx: e.tx, dt: e.dt, ph: JP_PH[e.ph]?.n || '', st: [...jpSteps(e), ...(kjOf(e.k) && !kjOf(e.k).auto ? ['한자 30분 · ' + kjOf(e.k).rg] : [])], wc: e.wc, kc: e.kc,
    })),
    kh: khPayload(done, t0),
  }
}

// 한능검: 일본어 날과 같은 칸 이름 (bk 구분 · tx 범위 · dt 내용 · st 할 일), e = 시험 날
function khPayload(done, t0) {
  const S = khStudyDays(), isDone = (e) => !!done[khId(e.k)]
  return {
    goal: { name: KH_EXAM.name, date: KH_EXAM.k }, start: KH_START,
    prog: { done: S.filter(isDone).length, total: S.length },
    ph: KH_PH.slice(1).map((p, i) => { const ds = S.filter((e) => e.ph === i + 1); return { n: p.n, r: p.r.replace(/ · \d+일$/, ''), from: ds[0]?.k || '', to: ds.at(-1)?.k || '', done: ds.filter(isDone).length, total: ds.length } }).filter((p) => p.from),
    days: KH_DAYS.filter((e) => e.k >= addDays(t0, -1) && e.k <= addDays(t0, 14)).map((e) => ({ k: e.k, x: e.t === 'x' ? 1 : 0, e: e.t === 'e' ? 1 : 0, done: isDone(e), bk: khTag(e), tx: e.rg, dt: e.tx, st: khSteps(e) })),
  }
}
