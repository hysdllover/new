// 한능검(한국사능력검정시험 심화 1급) 진도 달력: 오늘 할 일 · 진행선 · 시험 D-day · 주마다 7칸(아이패드 · 인쇄) / 날짜 목록(아이폰 · 지난 날은 접기)
import { useState } from 'react'
import { useChecks, toggleKh } from '../lib/data.js'
import { KH_DAYS, KH_HEAD, KH_SRC, KH_PH, KH_FOOT, KH_EXAM, khTag, khSteps, khId, khStudyDays } from '../lib/khs.js'
import { Card, Check, Line } from '../components/ui.jsx'
import { openSheet } from '../components/toast.js'
import { today, addDays, parseYmd, WD, dday } from '../lib/date.js'

const md = (k) => `${+k.slice(5, 7)}/${+k.slice(8)}`
const byK = Object.fromEntries(KH_DAYS.map((e) => [e.k, e]))
const Tag = ({ e }) => <em className={'jp-bk kh-' + e.t + ' kh-p' + e.ph}>{khTag(e)}</em>
const Steps = ({ e }) => <ol className="pdl-ol jp-ol">{khSteps(e).map((s, i) => <li key={i}>{s}</li>)}</ol>
const Task = ({ e }) => <><div className="jp-task kh-task"><Tag e={e} />{e.rg}</div><div className="small soft">{e.tx}</div></>

function DaySheet({ k }) {
  const checks = useChecks(), e = byK[k], done = !!checks[khId(k)]
  return (
    <div className="jp-sheet">
      <div className="tiny soft">{md(k)} ({WD[parseYmd(k).getDay()]}){e.ph ? ' · ' + KH_PH[e.ph].n : ''}</div>
      <Task e={e} />
      <Steps e={e} />
      {e.t !== 'e' && e.t !== 'x' && <button className={'btn' + (done ? '' : ' primary')} onClick={() => toggleKh(k)}>{done ? '끝냄 취소' : '이 날 끝냄'}</button>}
    </div>
  )
}
const openKh = (k) => openSheet(() => <DaySheet k={k} />, { title: '한능검 ' + md(k) })

export default function History() {
  const checks = useChecks(), t0 = today(), [all, setAll] = useState(false)
  const S = khStudyDays(), n = S.filter((e) => checks[khId(e.k)]).length
  const cur = (byK[t0]?.t === 'x' ? null : byK[t0]) || KH_DAYS.find((e) => e.k > t0 && e.t !== 'x')
  const first = KH_DAYS[0].k, last = KH_DAYS[KH_DAYS.length - 1].k, weeks = []
  for (let w = addDays(first, -parseYmd(first).getDay()); w <= last; w = addDays(w, 7)) weeks.push(Array.from({ length: 7 }, (_, i) => addDays(w, i)))
  return (
    <>
      <header className="cal-h">
        <div className="grow"><h1>한능검 진도 달력</h1><div className="sub">{KH_HEAD}</div></div>
        <div className="cal-stat">
          <div><div className="lab">{KH_EXAM.name} · {md(KH_EXAM.k)}</div><div className="dd">{dday(KH_EXAM.k, t0)}</div></div>
          <div className="prog"><div className="lab">끝낸 날 {n} / {S.length}</div><Line value={S.length ? n / S.length : 0} /></div>
        </div>
      </header>
      {cur && (
        <Card className="jp-today">
          <div className="tiny soft">{cur.k === t0 ? '오늘' : '다음'} {md(cur.k)} ({WD[parseYmd(cur.k).getDay()]}){cur.ph ? ' · ' + KH_PH[cur.ph].n : ''}</div>
          <Task e={cur} />
          <Steps e={cur} />
          {cur.t !== 'e' && cur.t !== 'x' && <button className={'btn sm' + (checks[khId(cur.k)] ? '' : ' primary')} onClick={() => toggleKh(cur.k)}>{checks[khId(cur.k)] ? '끝냄 취소' : '이 날 끝냄'}</button>}
        </Card>
      )}
      <div className="legend jp-legend">
        {KH_PH.slice(1).map((p, i) => p.r && <span key={p.n}><em className={'jp-bk kh-p' + (i + 1)}>{p.n}</em>{p.r}</span>)}
        <span className="grow" />
        {KH_DAYS.some((e) => e.k < t0) && <button className="btn sm only-phone" onClick={() => setAll(!all)}>{all ? '지난 날짜 숨기기' : '지난 날짜 보기'}</button>}
      </div>
      <div className="tiny soft jp-src">{KH_SRC}</div>
      <div className={'cal jp-cal' + (all ? ' showall' : '')}>
        <div className="cal-wk cal-wd" aria-hidden="true">{['일', '월', '화', '수', '목', '금', '토'].map((w) => <div key={w}>{w}</div>)}</div>
        {weeks.map((W) => <div key={W[0]} className="cal-wk">{W.map((k) => byK[k] ? <KDay key={k} e={byK[k]} done={!!checks[khId(k)]} t0={t0} /> : <div key={k} className="cal-pad" />)}</div>)}
      </div>
      <div className="foot tiny soft">{KH_FOOT.map(([a, b]) => <div key={a}><b>{a}</b> {b}</div>)}<div>날짜를 누르면 그날 할 일이 순서대로 나와요. 체크는 아이폰 · 아이패드가 같이 써요.</div></div>
    </>
  )
}

function KDay({ e, done, t0 }) {
  const cls = 'cal-d jp-d kh-d' + (e.t === 'm' ? ' mock' : '') + (e.t === 'e' ? ' exam' : '') + (e.t === 'x' ? ' rest' : '') + (e.k === t0 ? ' today' : '') + (e.k < t0 ? ' past' : '') + (done ? ' done' : '')
  const open = () => openKh(e.k)
  return (
    <div className={cls} role="button" tabIndex={0} onClick={open} onKeyDown={(ev) => ev.key === 'Enter' && open()} aria-label={`한능검 ${md(e.k)} 할 일`}>
      <div className="cal-top">
        <span className="cal-dt num">{md(e.k)}<small>{WD[parseYmd(e.k).getDay()]}{e.k === t0 ? ' · 오늘' : ''}</small></span>
        {e.t !== 'e' && e.t !== 'x' && <Check on={done} onClick={() => toggleKh(e.k)} label={done ? '끝냄 취소' : '이 날 끝냄'} />}
      </div>
      <div className="cal-i jp-i">{e.t !== 'x' && <Tag e={e} />}<span>{e.rg}</span></div>
      <div className="jp-dt">{e.tx}</div>
    </div>
  )
}
