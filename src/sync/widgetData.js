// 위젯용 요약 (widget.json): 위젯은 이것만 읽어서 그림 — 오늘은 위젯이 그날 날짜로 다시 골라 씀
// 일본어(JLPT)가 메인: 목표(N5 마무리) D-day · 끝낸 날 · 구간 · 날마다 할 일 (토익은 끝나서 뺌)
import { list, settings } from '../store/store.js'
import { today, addDays } from '../lib/date.js'
import { JP_DAYS, JP_PH, JP_BOOKS, jpBook, jpSteps, jpId, jpStudyDays } from '../lib/jlpt.js'

export const WIDGET_VER = 3
const BK = Object.fromEntries(JP_BOOKS.map(([c, l]) => [c, l]))

export function widgetPayload() {
  const st = settings(), t0 = today()
  const done = Object.fromEntries(list('checks').filter((c) => c.done).map((c) => [c.id, true]))
  const S = jpStudyDays(), isDone = (e) => !!done[jpId(e.k)], last = JP_DAYS[JP_DAYS.length - 1]
  return {
    v: WIDGET_VER, at: Date.now(), theme: st.widgetTheme || 'basic', font: st.widgetFontMode === 'sys' ? '' : st.widgetFont || '',
    goal: { name: JP_PH[last.ph].n, date: last.k },
    prog: { done: S.filter(isDone).length, total: S.length },
    ph: JP_PH.slice(1).map((p, i) => { const P = S.filter((e) => e.ph === i + 1), ds = JP_DAYS.filter((e) => e.ph === i + 1); return { n: p.n, r: p.r, from: ds[0]?.k || '', to: ds.at(-1)?.k || '', done: P.filter(isDone).length, total: P.length } }),
    days: JP_DAYS.filter((e) => e.k >= addDays(t0, -1) && e.k <= addDays(t0, 14)).map((e) => ({
      k: e.k, x: e.t === 'x' ? 1 : 0, done: isDone(e), bk: BK[jpBook(e)] || '', tx: e.tx, dt: e.dt, ph: JP_PH[e.ph]?.n || '', st: jpSteps(e), wc: e.wc, kc: e.kc,
    })),
  }
}
