// 설정 › 위젯 미리보기: 위젯 본체(src/widget/core.js)와 같은 내용을 HTML 로 대략 그림
import { useMemo } from 'react'
import { useColl } from '../store/store.js'
import { widgetPayload } from '../sync/widgetData.js'
import { today, dday, fmtShort, addDays } from '../lib/date.js'

const TH = { basic: ['#f5f6f8', '#3d4a5e', '#8794a8', '#d9dee6', '#5b6b86'], paper: ['#fbfbf9', '#3a4659', '#8a93a2', '#dedfdb', '#4a5a78'], pencil: ['#fcfcfa', '#45484e', '#8d9096', '#d8d8d4', '#5d6066'] }

// 형태마다 그리는 함수 (Parameter 이름 → 미리보기) — 새 형태를 넣으면 여기도 (tests/core.test.js)
export const PREVIEW_KINDS = ['', '디데이', '오늘', '점수']

export function WidgetPreview({ kind, size, theme }) {
  useColl('checks'); useColl('plan'); useColl('mocks')
  const D = useMemo(() => widgetPayload(), [kind, size, theme]) // eslint-disable-line
  const [bg, ink, soft, rule, acc] = TH[theme] || TH.basic, t0 = today(), t1 = addDays(t0, 1)
  const lock = size === 'lock'
  const exams = D.exams.filter((e) => e.date >= t0), ex0 = exams[0]
  const dayOf = (k) => D.days.find((d) => d.k === k), day = dayOf(t0), M = D.mocks, last = M[M.length - 1]
  const st = { '--wbg': lock ? '#4a5160' : bg, '--wink': lock ? '#fff' : ink, '--wsoft': lock ? 'rgba(255,255,255,.7)' : soft, '--wrule': lock ? 'rgba(255,255,255,.35)' : rule, '--wacc': lock ? '#fff' : acc }
  const Line = ({ r }) => <i className="wp-line"><b style={{ width: Math.min(1, r || 0) * 100 + '%' }} /></i>
  const Head = ({ l, r }) => <div className="wp-head"><span>{l}</span><span>{r}</span></div>
  const DD = ({ e, big }) => e ? <div><div className="wp-dd" style={{ fontSize: big, color: acc }}>{dday(e.date)}</div><div className="wp-b">{e.name} · {fmtShort(e.date)}</div></div> : <div className="wp-s">시험 없음</div>
  const Prog = () => <div><div className="wp-row wp-s"><span>끝낸 날</span><span>{D.prog.done} / {D.prog.total}</span></div><Line r={D.prog.total ? D.prog.done / D.prog.total : 0} /></div>
  const dh = (k, d, l) => <Head l={l} r={d ? (d.done ? '끝냄' : d.ty === 'mock' ? '모의고사' : d.ty === 'exam' ? '시험' : fmtShort(k)) : fmtShort(k)} />
  const Rows = ({ d, n }) => <div>{(d?.items || []).slice(0, n).map(([l, x, imp], i) => <div key={i} className={'wp-task' + (d.done ? ' done' : '')}><em>{l}</em><span style={imp ? { color: acc } : null}>{x}</span></div>)}{!d?.items?.length && <div className="wp-s">쉬는 날이에요</div>}</div>
  let body
  if (lock) {
    body = kind === '오늘' ? <Rows d={day} n={3} />
      : kind === '점수' ? M.slice(-3).reverse().map((m) => <div key={m.d} className="wp-row"><span>모의 {fmtShort(m.d)}</span><span>{m.tot ?? '—'}</span></div>)
      : <>{exams.slice(0, 2).map((e) => <div key={e.date} className="wp-row"><span>{e.name}</span><span>{dday(e.date)}</span></div>)}<div className="wp-row"><span>끝낸 날</span><span>{D.prog.done} / {D.prog.total}</span></div></>
  } else if (kind === '디데이') body = <><Head l="D-DAY" /><DD e={ex0} big={size === 'small' ? 34 : 44} />{size !== 'small' && exams.slice(1, 4).map((e) => <div key={e.date} className="wp-row"><span>{e.name}</span><span>{dday(e.date)}</span></div>)}<div style={{ flex: 1 }} /><Prog /></>
  else if (kind === '오늘') body = <>{dh(t0, day, 'TODAY')}<Rows d={day} n={size === 'small' ? 4 : 5} />{size === 'large' && <>{dh(t1, dayOf(t1), 'TOMORROW')}<Rows d={dayOf(t1)} n={6} /></>}</>
  else if (kind === '점수') body = <><Head l="MOCK" r={last ? fmtShort(last.d) : ''} />{last ? <div><span className="wp-dd" style={{ fontSize: 34, color: acc }}>{last.tot ?? '—'}</span> <span className="wp-s">LC {last.lc || '—'} · RC {last.rc || '—'}</span></div> : <div className="wp-s">모의고사 기록이 없어요</div>}{size !== 'small' && M.length > 1 && <div className="wp-s">{M.map((m) => m.tot ?? '—').join(' › ')}</div>}</>
  else body = size === 'small' ? <><DD e={ex0} big={30} /><div style={{ flex: 1 }} /><div className="wp-s">{day?.items?.length ? '오늘 ' + day.items.map((i) => i[0]).join(' · ') : '오늘은 쉬는 날'}</div><Prog /></>
    : <div className="wp-split"><div><DD e={ex0} big={size === 'medium' ? 30 : 40} />{exams.slice(1, size === 'medium' ? 2 : 4).map((e) => <div key={e.date} className="wp-row wp-s"><span>{e.name}</span><span>{dday(e.date)}</span></div>)}<div style={{ height: 12 }} /><Prog /></div><i className="wp-vr" /><div>{dh(t0, day, 'TODAY')}<Rows d={day} n={size === 'medium' ? 4 : 6} />{size === 'large' && <>{dh(t1, dayOf(t1), 'TOMORROW')}<Rows d={dayOf(t1)} n={6} /></>}</div></div>
  return <div className={'wprev wp-' + size} style={st}>{body}</div>
}
