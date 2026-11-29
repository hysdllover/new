// 작은 조각: 긴 제목 줄 나눔 · 일별 상세 계획 · 알아두기
import { dur } from '../lib/date.js'

// ' · ' 로 이어진 단원은 줄마다, 쪽수(p.~)는 옅게
const PG = /\s*\((p\.[^)]*)\)\s*$/
export function TitleLines({ text }) {
  const parts = String(text || '').split(' · ')
  if (parts.length < 2 && !PG.test(text)) return text
  return <span className="tl">{parts.map((x, i) => { const m = x.match(PG); return <span key={i} className="tl-l">{m ? x.slice(0, m.index) : x}{m && <span className="pg">{m[1]}</span>}</span> })}</span>
}

// 일별 상세 계획: 영역 · 시간 · 단원 · 순서(번호) · 팁
export function PlanDetail({ rows }) {
  return (
    <div className="pdl">{rows.map((r, i) => (
      <div key={i} className={'pdl-r' + (r.label === '알림' ? ' note' : '')}>
        <span className="pdl-l">{r.label}{r.min ? <small className="num">{dur(r.min)}</small> : null}</span>
        <div className="pdl-b">{r.items.map((it, x) => (
          <div key={x} className="pdl-it">
            {it.h && <div className="pdl-h"><TitleLines text={it.h} /></div>}
            <ol className="pdl-ol">{it.steps.map((s, j) => <li key={j}>{s}</li>)}</ol>
            {it.tip && <div className="pdl-tip"><span className="tip-k">팁</span>{it.tip}</div>}
          </div>
        ))}</div>
      </div>
    ))}</div>
  )
}

export const PlanGuide = ({ items }) => <dl className="pdl-guide">{items.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
