// 일본어(JLPT) 진도 달력: 오늘 할 일 · 진행선 · 주마다 7칸(아이패드 · 인쇄) / 날짜 목록(아이폰 · 지난 날은 접기) · 날짜를 누르면 할 일 순서
import { useState } from 'react'
import { useChecks, toggleJp, toggleKj } from '../lib/data.js'
import { JP_HEAD, JP_SRC, JP_BOOKS, JP_FOOT, JWD, jpBook, jpMeta, jpSteps, jpId, jpStudyDays, jpDate, jpPlan } from '../lib/jlpt.js'
import { KJ_BOOK, kjId, kjPlan } from '../lib/kanji.js'
import { Card, Check, Line } from '../components/ui.jsx'
import { openSheet } from '../components/toast.js'
import { today, addDays, parseYmd } from '../lib/date.js'

const BK = Object.fromEntries(JP_BOOKS.map(([c, l]) => [c, l]))
const md = (k) => jpDate(k), WD = JWD // 날짜는 일본식 (12月13日 · 日)
// 체크 반영 진도 (지난 날에 체크가 없으면 그 분량부터 다음 날로) — 화면 · 시트가 같이 씀
const usePlan = () => {
  const checks = useChecks(), t0 = today(), jp = jpPlan(checks, t0), kj = kjPlan(checks, t0)
  return { checks, t0, days: jp.days, ph: jp.ph, kjOf: kj.of, kjDays: kj.days, byK: jp.byK ||= Object.fromEntries(jp.days.map((e) => [e.k, e])) }
}
const Tag = ({ e }) => { const b = jpBook(e); return b ? <em className={'jp-bk jp-' + b}>{BK[b]}</em> : null }
const Steps = ({ e }) => <ol className="pdl-ol jp-ol">{jpSteps(e).map((s, i) => <li key={i}>{s}</li>)}</ol>
// 상용한자 (하루 30분) — 그날 일본어 끝냄 체크에 같이 들어감
const Kanji = ({ k, done, sm }) => { const j = usePlan().kjOf(k); return j ? <div className="jp-kj"><div className="jp-kt"><em className="jp-bk jp-k">한자</em>{j.rg}</div><ol className="pdl-ol jp-ol">{j.st.map((s, i) => <li key={i}>{s}</li>)}</ol><button className={'btn' + (sm ? ' sm' : '') + (done ? '' : ' primary')} onClick={() => toggleKj(k)}>{done ? '한자 끝냄 취소' : '한자 끝냄'}</button></div> : null }

function DaySheet({ k }) {
  const { checks, byK, ph } = usePlan(), e = byK[k], done = !!checks[jpId(k)]
  return (
    <div className="jp-sheet">
      <div className="tiny soft">{jpDate(k, true)}{e.ph ? ' · ' + ph[e.ph].n : ''}</div>
      <div className="jp-task"><Tag e={e} />{e.tx}</div>
      <div className="small soft">{e.dt}{jpMeta(e) ? ' · ' + jpMeta(e) : ''}</div>
      <Steps e={e} />
      {(e.t !== 'x' || e.auto) && e.t !== 'e' && <button className={'btn' + (done ? '' : ' primary')} onClick={() => toggleJp(k)}>{done ? '한끝 끝냄 취소' : '한끝 끝냄'}</button>}
      <Kanji k={k} done={!!checks[kjId(k)]} />
    </div>
  )
}
const openJp = (k) => openSheet(() => <DaySheet k={k} />, { title: '일본어 ' + md(k) })

export default function Japanese() {
  const P = usePlan(), { checks, t0, days: JP_DAYS, ph: JP_PH, kjOf, byK } = P, [all, setAll] = useState(false)
  const KJ = P.kjDays.filter((d) => d.t !== 'x'), KJ_N = KJ.length
  const S = jpStudyDays(JP_DAYS), n = S.filter((e) => checks[jpId(e.k)]).length, kn = KJ.filter((d) => checks[kjId(d.k)]).length
  const cur = byK[t0] || JP_DAYS.find((e) => e.k > t0), upto = [...JP_DAYS].reverse().find((e) => e.k <= t0)
  const first = JP_DAYS[0].k, last = JP_DAYS[JP_DAYS.length - 1].k, weeks = []
  for (let w = addDays(first, -parseYmd(first).getDay()); w <= last; w = addDays(w, 7)) weeks.push(Array.from({ length: 7 }, (_, i) => addDays(w, i)))
  return (
    <>
      <header className="cal-h">
        <div className="grow"><h1>일본어 진도 달력</h1><div className="sub">{JP_HEAD}</div></div>
        <div className="cal-stat">
          <div className="prog"><div className="lab">한끝 끝낸 날 {n} / {S.length}</div><Line value={S.length ? n / S.length : 0} /></div>
          <div className="prog"><div className="lab">한자 끝낸 날 {kn} / {KJ_N}</div><Line value={kn / KJ_N} /></div>
          <div><div className="lab">누적 단어 · 한자</div><div className="num jp-cnt">{upto ? upto.wc : 0} · {upto ? upto.kc : 0}</div></div>
        </div>
      </header>
      {cur && (
        <Card className="jp-today">
          <div className="tiny soft">{cur.k === t0 ? '오늘' : '다음'} {jpDate(cur.k, true)}{cur.ph ? ' · ' + JP_PH[cur.ph].n : ''}</div>
          <div className="jp-task"><Tag e={cur} />{cur.tx}</div>
          <div className="small soft">{cur.dt}{jpMeta(cur) ? ' · ' + jpMeta(cur) : ''}</div>
          <Steps e={cur} />
          {cur.t !== 'x' && cur.t !== 'e' && <button className={'btn sm' + (checks[jpId(cur.k)] ? '' : ' primary')} onClick={() => toggleJp(cur.k)}>{checks[jpId(cur.k)] ? '한끝 끝냄 취소' : '한끝 끝냄'}</button>}
          <Kanji k={kjOf(t0) ? t0 : cur.k} done={!!checks[kjId(kjOf(t0) ? t0 : cur.k)]} sm />
        </Card>
      )}
      <div className="legend jp-legend">
        {JP_BOOKS.map(([c, l, name]) => <span key={c}><em className={'jp-bk jp-' + c}>{l}</em>{name}</span>)}<span><em className="jp-bk jp-k">한자</em>{KJ_BOOK} · N4 · N5 한자만 · 하루 한 과 30분</span>
        <span className="grow" />
        {JP_DAYS.some((e) => e.k < t0) && <button className="btn sm only-phone" onClick={() => setAll(!all)}>{all ? '지난 날짜 숨기기' : '지난 날짜 보기'}</button>}
      </div>
      <div className="legend jp-ph">{JP_PH.slice(1).filter((p) => p.r).map((p) => <span key={p.n}><b className="jp-phn">{p.n}</b>{p.r}</span>)}</div>
      <div className="tiny soft jp-src">{JP_SRC}</div>
      <div className={'cal jp-cal' + (all ? ' showall' : '')}>
        <div className="cal-wk cal-wd" aria-hidden="true">{['日', '月', '火', '水', '木', '金', '土'].map((w) => <div key={w}>{w}</div>)}</div>
        {weeks.map((W) => <div key={W[0]} className="cal-wk">{W.map((k) => byK[k] ? <JDay key={k} e={byK[k]} done={!!checks[jpId(k)]} kdone={!!checks[kjId(k)]} t0={t0} kj={kjOf(k)} first={first} /> : <div key={k} className="cal-pad" />)}</div>)}
      </div>
      <div className="foot tiny soft">{JP_FOOT.map(([a, b]) => <div key={a}><b>{a}</b> {b}</div>)}<div>날짜를 누르면 그날 할 일이 순서대로 나와요. 체크는 아이폰 · 아이패드가 같이 써요.</div></div>
    </>
  )
}

function JDay({ e, done, kdone, t0, kj, first }) {
  const cls = 'cal-d jp-d' + (e.t === 'm' ? ' mock' : '') + (e.t === 'x' ? ' rest' : '') + (e.t === 'e' ? ' exam' : '') + (e.k === t0 ? ' today' : '') + (e.k < t0 ? ' past' : '') + (done && (kdone || !kj) ? ' done' : '') // 한끝 · 한자 둘 다 끝내면 흐리게
  const open = () => openJp(e.k)
  return (
    <div className={cls} id={'jd-' + e.k} role="button" tabIndex={0} onClick={open} onKeyDown={(ev) => ev.key === 'Enter' && open()} aria-label={`일본어 ${md(e.k)} 할 일`}>
      <div className="cal-top">
        <span className="cal-dt num"><span className={'jp-m' + (e.k.endsWith('-01') || e.k === first ? ' on' : '')}>{+e.k.slice(5, 7)}月</span>{+e.k.slice(8)}日<small>{WD[parseYmd(e.k).getDay()]}{e.k === t0 ? ' · 오늘' : ''}</small></span>
        {e.t === 'r' && <span className="cal-tag">복습</span>}{e.t === 'm' && <span className="cal-tag">모의</span>}{e.t === 'e' && <span className="cal-tag">시험</span>}
        {(e.t !== 'x' || e.auto) && e.t !== 'e' && <Check on={done} onClick={() => toggleJp(e.k)} label={done ? '한끝 끝냄 취소' : '한끝 끝냄'} />}
      </div>
      <div className="cal-i jp-i"><Tag e={e} /><span>{e.tx}</span></div>
      <div className="jp-dt">{e.dt}{jpMeta(e) ? ' · ' + jpMeta(e) : ''}</div>
      {kj && <div className={'cal-i jp-i jp-kx' + (kdone ? ' done' : '')}><em className="jp-bk jp-k">한자</em><span>{kj.sh}</span><Check on={kdone} onClick={() => toggleKj(e.k)} label={kdone ? '한자 끝냄 취소' : '한자 끝냄'} /></div>}
    </div>
  )
}
