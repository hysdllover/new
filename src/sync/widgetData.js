// 위젯용 요약 (widget.json): 위젯은 이것만 읽어서 그림 — 오늘은 위젯이 그날 날짜로 다시 골라 씀
import { list, settings } from '../store/store.js'
import { today, addDays } from '../lib/date.js'
import { days as allDays } from '../lib/data.js'
import { itemsOf, examsOf, studyDays, shortText, mockTotal, lowNum } from '../lib/plan.js'

export const WIDGET_VER = 2

export function widgetPayload() {
  const st = settings(), t0 = today(), D = allDays()
  const done = Object.fromEntries(list('checks').filter((c) => c.done).map((c) => [c.id, true]))
  const S = studyDays(D)
  return {
    v: WIDGET_VER, at: Date.now(), theme: st.widgetTheme || 'basic',
    exams: examsOf(D).map((e) => ({ name: e.name, date: e.k })),
    prog: { done: S.filter((d) => done[d.k]).length, total: S.length },
    days: D.filter((d) => d.k >= addDays(t0, -1) && d.k <= addDays(t0, 14)).map((d) => ({ k: d.k, ty: d.ty, done: !!done[d.k], items: itemsOf(d).map(([l, t, imp]) => [l, shortText(t), imp ? 1 : 0]) })),
    mocks: list('mocks').sort((a, b) => a.d.localeCompare(b.d)).slice(-6).map((m) => ({ d: m.d, tot: lowNum(mockTotal(m)), lc: m.lc || '', rc: m.rc || '' })),
  }
}
