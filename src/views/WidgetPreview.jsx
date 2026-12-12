// 설정 › 위젯 미리보기: 위젯 본체(src/widget/core.js)와 같은 내용을 HTML 로 대략 그림 (일본어)
import { useMemo } from 'react'
import { useColl } from '../store/store.js'
import { widgetPayload } from '../sync/widgetData.js'
import { today, dday, addDays } from '../lib/date.js'
import { jpDate } from '../lib/jlpt.js'

const fmtShort = (k) => jpDate(k), mdw = (k) => jpDate(k, true) // 날짜는 일본식

const TH = { basic: ['#f5f6f8', '#3d4a5e', '#8794a8', '#d9dee6', '#5b6b86'], paper: ['#fbfbf9', '#3a4659', '#8a93a2', '#dedfdb', '#4a5a78'], pencil: ['#fcfcfa', '#45484e', '#8d9096', '#d8d8d4', '#5d6066'] }

// 형태마다 그리는 함수 (Parameter 이름 → 미리보기) — 새 형태를 넣으면 여기도 (tests/core.test.js)
export const PREVIEW_KINDS = ['', '디데이', '오늘', '구간']

export function WidgetPreview({ kind, size, theme, font }) {
  const checks = useColl('checks')
  const D = useMemo(() => widgetPayload(), [kind, size, theme, checks]) // eslint-disable-line
  const [bg, ink, soft, rule, acc] = TH[theme] || TH.basic, t0 = today(), t1 = addDays(t0, 1)
  const lock = size === 'lock'
  const dayOf = (k) => D.days.find((d) => d.k === k), day = dayOf(t0), goal = D.goal, prog = D.prog
  const cur = D.ph.find((p) => p.from <= t0 && t0 <= p.to) || D.ph.find((p) => p.from > t0)
  const cnt = day ? `단어 ${day.wc} · 한자 ${day.kc}` : ''
  const nextD = D.days.find((d) => d.k > t0 && !d.x)
  const second = (big) => { const d = !day || day.x ? nextD : big ? dayOf(t1) : null; return d ? [d, d.k === t1 ? 'TOMORROW' : 'NEXT'] : null }
  const Second = ({ big, n }) => { const s2 = second(big); return s2 ? <><div style={{ height: 8 }} />{dh(s2[0].k, s2[0], s2[1])}<Body d={s2[0]} n={n} /></> : null }
  const title = (d) => (!d ? '일정 없음' : d.x ? '쉬는 날' : d.tx)
  const st = { ...(font ? { fontFamily: 'var(--font)' } : { fontFamily: '-apple-system, BlinkMacSystemFont, "Apple SD Gothic Neo", "Hiragino Sans", sans-serif' }), '--wbg': lock ? '#4a5160' : bg, '--wink': lock ? '#fff' : ink, '--wsoft': lock ? 'rgba(255,255,255,.7)' : soft, '--wrule': lock ? 'rgba(255,255,255,.35)' : rule, '--wacc': lock ? '#fff' : acc }
  const Line = ({ r }) => <i className="wp-line"><b style={{ width: Math.min(1, r || 0) * 100 + '%' }} /></i>
  const Head = ({ l, r }) => <div className="wp-head"><span>{l}</span><span>{r}</span></div>
  const DD = ({ big }) => goal ? <div><div className="wp-dd" style={{ fontSize: big, color: acc }}>{dday(goal.date)}</div><div className="wp-b">{goal.name} · {fmtShort(goal.date)}</div></div> : <div className="wp-s">목표 없음</div>
  const Prog = () => <div><div className="wp-row wp-s"><span>끝낸 날</span><span>{prog.done} / {prog.total}</span></div><Line r={prog.total ? prog.done / prog.total : 0} /></div>
  const dh = (k, d, l) => <Head l={l} r={d ? (d.done ? mdw(k) + ' 끝냄' : d.x ? mdw(k) + ' 쉼' : mdw(k)) : mdw(k)} />
  const Body = ({ d, n }) => !d || d.x ? <div className="wp-s">{d ? '쉬는 날이에요' : '일정이 없어요'}</div> : (
    <div>
      <div className={'wp-task' + (d.done ? ' done' : '')}>{d.bk && <em>{d.bk}</em>}<span className="wp-b">{d.tx}</span></div>
      <div className="wp-s">{d.dt}</div>
      <ol className="wp-steps">{d.st.slice(0, n).map((s, i) => <li key={i} className={d.done ? 'done' : ''}>{s}</li>)}</ol>
    </div>
  )
  let body
  if (lock) {
    body = kind === '오늘' ? <><div className="wp-row"><span>{title(day)}</span><span>{day?.done ? '끝냄' : day?.bk}</span></div>{day && !day.x && <div className="wp-row wp-s"><span>{day.dt}</span></div>}</>
      : kind === '구간' ? <>{cur && <div className="wp-row"><span>{cur.n}</span><span>{cur.done} / {cur.total}</span></div>}{cur && <div className="wp-row wp-s"><span>{cur.r}</span></div>}<div className="wp-row wp-s"><span>{cnt}</span></div></>
      : <><div className="wp-row"><span>{goal?.name}</span><span>{goal && dday(goal.date)}</span></div><div className="wp-row"><span>{title(day)}</span><span>{day?.done ? '끝냄' : day?.bk}</span></div>{day && !day.x && <div className="wp-row wp-s"><span>{day.dt}</span></div>}</>
  } else if (kind === '디데이') body = <><Head l="D-DAY" r={cur?.n} /><DD big={size === 'small' ? 34 : 44} />{size !== 'small' && cnt && <div className="wp-s">누적 {cnt}</div>}<div style={{ flex: 1 }} /><Prog /></>
  else if (kind === '오늘') body = <>{dh(t0, day, 'TODAY')}<Body d={day} n={size === 'small' ? 2 : size === 'medium' ? 3 : 5} />{size !== 'small' && <Second big={size === 'large'} n={size === 'medium' ? 1 : 4} />}</>
  else if (kind === '구간') {
    const n = size === 'small' ? 3 : size === 'medium' ? 4 : D.ph.length, i0 = n < D.ph.length ? Math.max(0, Math.min(D.ph.length - n, D.ph.indexOf(cur) - 1)) : 0
    body = <><Head l="JLPT N5" r={`${prog.done} / ${prog.total}`} />{D.ph.slice(i0, i0 + n).map((p) => <div key={p.n}><div className="wp-row"><span style={p === cur ? { color: acc, fontWeight: 500 } : p.to < t0 ? { color: soft } : null}>{p.n}</span><span className="wp-s">{size === 'small' ? `${p.done}/${p.total}` : `${p.r}  ${p.done} / ${p.total}`}</span></div><Line r={p.total ? p.done / p.total : 0} /></div>)}{size === 'large' && <div className="wp-s">누적 {cnt}</div>}</>
  } else body = size === 'small' ? <><DD big={30} /><div style={{ flex: 1 }} /><div className="wp-s">{(day?.done ? '끝냄 · ' : '오늘 ') + title(day)}</div><Prog /></>
    : <div className="wp-split"><div><DD big={size === 'medium' ? 30 : 40} />{cur && <div className="wp-s">{cur.n}</div>}{size === 'large' && cnt && <div className="wp-s">누적 {cnt}</div>}<div style={{ height: 12 }} /><Prog /></div><i className="wp-vr" /><div>{dh(t0, day, 'TODAY')}<Body d={day} n={size === 'medium' ? 3 : 5} /><Second big={size === 'large'} n={size === 'medium' ? 1 : 4} /></div></div>
  return <div className={'wprev wp-' + size} style={st}>{body}</div>
}
