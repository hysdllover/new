// 일별 상세 계획: 날마다 영역 · 시간 · 단원 · 순서 · 팁 (지난 날은 접기) · 날 끝냄 · 고치기
import { useEffect, useState } from 'react'
import { useDays, useChecks, useTpl, toggleDay } from '../lib/data.js'
import { detailOf, detailTotal, itemsOf, GUIDE } from '../lib/plan.js'
import { Card, Check, Icon } from '../components/ui.jsx'
import { PlanDetail, PlanGuide } from '../components/bits.jsx'
import { openDay } from '../components/forms.jsx'
import { openTemplates } from '../components/templates.jsx'
import { today, parseYmd, WD, dur } from '../lib/date.js'

export default function Detail({ seg }) {
  const days = useDays(), checks = useChecks(), tpl = useTpl(), t0 = today()
  const [all, setAll] = useState(false), [guide, setGuide] = useState(false)
  const showPast = all || (seg && seg < t0)
  const list = days.filter((d) => showPast || d.k >= t0)
  // 달력에서 누른 날(없으면 오늘)로
  useEffect(() => { const k = seg && list.some((d) => d.k === seg) ? seg : list[0]?.k; if (k && k !== list[0]?.k) setTimeout(() => document.getElementById('p-' + k)?.scrollIntoView({ block: 'start' }), 30) }, [seg]) // eslint-disable-line
  return (
    <>
      <header className="page-h"><h1>일별 상세 계획</h1><span className="grow" /><button className="btn sm" onClick={openTemplates}>템플릿</button>{days.some((d) => d.k < t0) && <button className="btn sm" onClick={() => setAll(!showPast)}>{showPast ? '지난 날짜 숨기기' : '지난 날짜 보기'}</button>}</header>
      <Card className="guide-card">
        <button className="sh-more" aria-expanded={guide} onClick={() => setGuide(!guide)}>{guide ? '알아두기 접기' : '처음이라면 알아두기 · 받아쓰기 · 쉐도잉 · 근거 문장 · 오답노트'}</button>
        {guide && <PlanGuide items={GUIDE} />}
      </Card>
      <div className="plist">{list.map((d) => <DayCard key={d.k} d={d} days={days} tpl={tpl} done={!!checks[d.k]} t0={t0} hit={d.k === seg} />)}</div>
    </>
  )
}

function DayCard({ d, days, tpl, done, t0, hit }) {
  const rows = detailOf(d, days, tpl), tot = detailTotal(rows), canCheck = d.ty !== 'exam' && itemsOf(d).length > 0
  const cls = 'card pd' + (d.ty === 'mock' ? ' mock' : '') + (d.ty === 'exam' ? ' exam' : '') + (d.k === t0 ? ' today' : '') + (hit ? ' hit' : '') + (done ? ' done' : '')
  return (
    <section id={'p-' + d.k} className={cls}>
      <div className="pd-h">
        <b className="num">{+d.k.slice(5, 7)}/{+d.k.slice(8)}<small>{WD[parseYmd(d.k).getDay()]}{d.ty === 'mock' ? ' · 모의고사' : ''}{d.k === t0 ? ' · 오늘' : ''}{d.edited || d.detail ? ' · 고침' : ''}</small></b>
        {tot > 0 && <span className="pd-tot">총 {dur(tot)}</span>}
        <span className="grow" />
        {canCheck && <Check on={done} onClick={() => toggleDay(d.k)} label={done ? '끝냄 취소' : '이 날 끝냄'} />}
        <button className="icon-btn" onClick={() => openDay(d.k)} aria-label="상세 계획 고치기"><Icon name="edit" size={16} /></button>
      </div>
      {rows.length ? <PlanDetail rows={rows} /> : <div className="empty">쉬는 날이에요</div>}
    </section>
  )
}
