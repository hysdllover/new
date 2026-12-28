// 진도 달력 (한능검 · 파이썬 같이 씀): 오늘 할 일 · 진행선 · D-day · 주마다 7칸(아이패드 · 인쇄) / 날짜 목록(아이폰 · 지난 날은 접기)
// c = { pre(css · 이름 앞), name, title, days, head, src, ph, foot, exam, tag, steps, id, studyDays, toggle, hi(실전 · 만들기 날 강조) }
import { useState } from 'react'
import { useChecks } from '../lib/data.js'
import { Card, Check, Line } from '../components/ui.jsx'
import { openSheet } from '../components/toast.js'
import { today, addDays, parseYmd, WD, dday } from '../lib/date.js'

const md = (k) => `${+k.slice(5, 7)}/${+k.slice(8)}`
const Tag = ({ c, e }) => <em className={`jp-bk ${c.pre}-${e.t} ${c.pre}-p${e.ph}`}>{c.tag(e)}</em>
const Steps = ({ c, e }) => <ol className="pdl-ol jp-ol">{c.steps(e).map((s, i) => <li key={i}>{s}</li>)}</ol>
const Task = ({ c, e }) => <><div className="jp-task kh-task"><Tag c={c} e={e} />{e.rg}</div><div className="small soft">{e.tx}</div></>
const canDo = (e) => e.t !== 'e' && e.t !== 'x'

function DaySheet({ c, k }) {
  const checks = useChecks(), e = c.byK[k], done = !!checks[c.id(k)]
  return (
    <div className="jp-sheet">
      <div className="tiny soft">{md(k)} ({WD[parseYmd(k).getDay()]}){e.ph ? ' · ' + c.ph[e.ph].n : ''}</div>
      <Task c={c} e={e} />
      <Steps c={c} e={e} />
      {canDo(e) && <button className={'btn' + (done ? '' : ' primary')} onClick={() => c.toggle(k)}>{done ? '끝냄 취소' : '이 날 끝냄'}</button>}
    </div>
  )
}

export default function PlanCal({ c }) {
  c.byK ||= Object.fromEntries(c.days.map((e) => [e.k, e]))
  const checks = useChecks(), t0 = today(), [all, setAll] = useState(false), byK = c.byK
  const S = c.studyDays(), n = S.filter((e) => checks[c.id(e.k)]).length
  const cur = (byK[t0]?.t === 'x' ? null : byK[t0]) || c.days.find((e) => e.k > t0 && e.t !== 'x')
  const first = c.days[0].k, last = c.days[c.days.length - 1].k, weeks = []
  for (let w = addDays(first, -parseYmd(first).getDay()); w <= last; w = addDays(w, 7)) weeks.push(Array.from({ length: 7 }, (_, i) => addDays(w, i)))
  const open = (k) => openSheet(() => <DaySheet c={c} k={k} />, { title: c.name + ' ' + md(k) })
  return (
    <>
      <header className="cal-h">
        <div className="grow"><h1>{c.title}</h1><div className="sub">{c.head}</div></div>
        <div className="cal-stat">
          <div><div className="lab">{c.exam.name} · {md(c.exam.k)}</div><div className="dd">{dday(c.exam.k, t0)}</div></div>
          <div className="prog"><div className="lab">끝낸 날 {n} / {S.length}</div><Line value={S.length ? n / S.length : 0} /></div>
        </div>
      </header>
      {cur && (
        <Card className="jp-today">
          <div className="tiny soft">{cur.k === t0 ? '오늘' : '다음'} {md(cur.k)} ({WD[parseYmd(cur.k).getDay()]}){cur.ph ? ' · ' + c.ph[cur.ph].n : ''}</div>
          <Task c={c} e={cur} />
          <Steps c={c} e={cur} />
          {canDo(cur) && <button className={'btn sm' + (checks[c.id(cur.k)] ? '' : ' primary')} onClick={() => c.toggle(cur.k)}>{checks[c.id(cur.k)] ? '끝냄 취소' : '이 날 끝냄'}</button>}
        </Card>
      )}
      <div className="legend jp-legend">
        {c.ph.slice(1).map((p, i) => p.r && <span key={p.n}><em className={`jp-bk ${c.pre}-p${i + 1}`}>{p.n}</em>{p.r}</span>)}
        <span className="grow" />
        {c.days.some((e) => e.k < t0) && <button className="btn sm only-phone" onClick={() => setAll(!all)}>{all ? '지난 날짜 숨기기' : '지난 날짜 보기'}</button>}
      </div>
      <div className="tiny soft jp-src">{c.src}</div>
      <div className={'cal jp-cal' + (all ? ' showall' : '')}>
        <div className="cal-wk cal-wd" aria-hidden="true">{['일', '월', '화', '수', '목', '금', '토'].map((w) => <div key={w}>{w}</div>)}</div>
        {weeks.map((W) => <div key={W[0]} className="cal-wk">{W.map((k) => byK[k] ? <KDay key={k} c={c} e={byK[k]} done={!!checks[c.id(k)]} t0={t0} open={open} /> : <div key={k} className="cal-pad" />)}</div>)}
      </div>
      <div className="foot tiny soft">{c.foot.map(([a, b]) => <div key={a}><b>{a}</b> {b}</div>)}<div>날짜를 누르면 그날 할 일이 순서대로 나와요. 체크는 아이폰 · 아이패드가 같이 써요.</div></div>
    </>
  )
}

function KDay({ c, e, done, t0, open }) {
  const cls = 'cal-d jp-d kh-d' + (c.hi(e) ? ' mock' : '') + (e.t === 'e' ? ' exam' : '') + (e.t === 'x' ? ' rest' : '') + (e.k === t0 ? ' today' : '') + (e.k < t0 ? ' past' : '') + (done ? ' done' : '')
  const go = () => open(e.k)
  return (
    <div className={cls} role="button" tabIndex={0} onClick={go} onKeyDown={(ev) => ev.key === 'Enter' && go()} aria-label={`${c.name} ${md(e.k)} 할 일`}>
      <div className="cal-top">
        <span className="cal-dt num">{md(e.k)}<small>{WD[parseYmd(e.k).getDay()]}{e.k === t0 ? ' · 오늘' : ''}</small></span>
        {canDo(e) && <Check on={done} onClick={() => c.toggle(e.k)} label={done ? '끝냄 취소' : '이 날 끝냄'} />}
      </div>
      <div className="cal-i jp-i">{e.t !== 'x' && <Tag c={c} e={e} />}<span>{e.rg}</span></div>
      <div className="jp-dt">{e.tx}</div>
    </div>
  )
}
