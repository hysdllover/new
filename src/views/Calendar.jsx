// 달력: 머리(시험 D-day · 끝낸 날) + 주마다 7칸(아이패드 · 인쇄) / 날짜 목록(아이폰 · 지난 날은 접기)
import { useEffect, useState } from 'react'
import { useDays, useChecks, toggleDay } from '../lib/data.js'
import { itemsOf, examsOf, examParts, studyDays, noPages, shortText, HEAD, BOOKS } from '../lib/plan.js'
import { Check, Line } from '../components/ui.jsx'
import { today, addDays, parseYmd, WD, dday, fmtShort } from '../lib/date.js'
import { go } from '../lib/nav.js'

export const AREA_C = { LC: 'lc', RC: 'rc', 보카: 'vo', 토스: 'ts', 기타: 'et', 알림: 'et', 시험: 'et' }

function ExamBig({ lc }) { const [name, tm] = examParts(noPages(lc)); return <div className="cal-big">{name}{tm && <small>{tm}</small>}</div> }

export function CalHead({ days, checks }) {
  const ex = examsOf(days), S = studyDays(days), n = S.filter((d) => checks[d.k]).length
  return (
    <header className="cal-h">
      <div className="grow"><h1>토익 · 토스 진도 달력</h1><div className="sub">{HEAD}</div></div>
      <div className="cal-stat">
        {ex.map((e) => <div key={e.k}><div className="lab">{e.name} {fmtShort(e.k)}</div><div className="dd num">{dday(e.k)}</div></div>)}
        <div className="prog"><div className="lab">끝낸 날 {n} / {S.length}</div><Line value={S.length ? n / S.length : 0} /></div>
      </div>
    </header>
  )
}

export default function Calendar() {
  const days = useDays(), checks = useChecks(), t0 = today()
  const [all, setAll] = useState(false)
  const first = days[0]?.k, last = days[days.length - 1]?.k
  const byK = Object.fromEntries(days.map((d) => [d.k, d]))
  const weeks = []
  if (first) for (let w = addDays(first, -((parseYmd(first).getDay() + 6) % 7)); w <= last; w = addDays(w, 7)) weeks.push(Array.from({ length: 7 }, (_, i) => addDays(w, i)))
  const hasPast = days.some((d) => d.k < t0)
  // 아이폰: 오늘 칸으로
  useEffect(() => { if (window.innerWidth < 760) document.getElementById('d-' + t0)?.scrollIntoView({ block: 'start' }) }, []) // eslint-disable-line
  return (
    <>
      <CalHead days={days} checks={checks} />
      <div className="legend">
        <span><b className="lg-mock" />모의고사</span><span><b className="lg-exam" />시험</span>
        <span className="grow" />
        {hasPast && <button className="btn sm only-phone" onClick={() => setAll(!all)}>{all ? '지난 날짜 숨기기' : '지난 날짜 보기'}</button>}
      </div>
      <div className={'cal' + (all ? ' showall' : '')}>
        <div className="cal-wk cal-wd" aria-hidden="true">{['월', '화', '수', '목', '금', '토', '일'].map((w) => <div key={w}>{w}</div>)}</div>
        {weeks.map((W) => <div key={W[0]} className="cal-wk">{W.map((k) => byK[k] ? <Day key={k} d={byK[k]} done={!!checks[k]} t0={t0} /> : <div key={k} className="cal-pad" />)}</div>)}
      </div>
      <div className="foot tiny soft">날짜를 누르면 그날 상세 계획으로 가요. 체크는 아이폰 · 아이패드가 같이 써요. {BOOKS}이에요. 인쇄하면 A4 가로에 맞춰져요.</div>
    </>
  )
}

function Day({ d, done, t0 }) {
  const it = itemsOf(d), tag = d.ty === 'mock' ? '모의고사' : !it.length ? '쉬는 날' : ''
  const cls = 'cal-d' + (d.ty === 'mock' ? ' mock' : '') + (d.ty === 'exam' ? ' exam' : '') + (d.k === t0 ? ' today' : '') + (d.k < t0 ? ' past' : '') + (done ? ' done' : '')
  const open = () => go('detail', d.k)
  return (
    <div className={cls} id={'d-' + d.k} role="button" tabIndex={0} onClick={open} onKeyDown={(e) => e.key === 'Enter' && open()} aria-label={`${+d.k.slice(5, 7)}월 ${+d.k.slice(8)}일 상세 계획`}>
      <div className="cal-top">
        <span className="cal-dt num">{+d.k.slice(5, 7)}/{+d.k.slice(8)}<small>{WD[parseYmd(d.k).getDay()]}{d.k === t0 ? ' · 오늘' : ''}</small></span>
        {tag && <span className="cal-tag">{tag}</span>}
        {d.ty !== 'exam' && it.length > 0 && <Check on={done} onClick={() => toggleDay(d.k)} label={done ? '끝냄 취소' : '이 날 끝냄'} />}
      </div>
      {d.ty === 'exam' && <ExamBig lc={d.lc} />}
      {(d.ty === 'exam' ? it.slice(1) : it).map(([l, t, imp], i) => <div key={i} className={'cal-i' + (imp ? ' imp' : '')}><em className={'a-' + AREA_C[l]}>{l}</em><span>{shortText(t)}</span></div>)}
    </div>
  )
}
