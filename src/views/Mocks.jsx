// 모의고사 기록: 점수 추이 · 회차별 점수 · 오답 · 분석 · 파트별 정답률 (앱에서 더하고 고침)
import { useMocks } from '../lib/data.js'
import { mockTotal, lowNum } from '../lib/plan.js'
import { Card, Icon, Empty } from '../components/ui.jsx'
import { ScoreChart } from '../components/charts.jsx'
import { openMock } from '../components/forms.jsx'

const md = (k) => `${+k.slice(5, 7)}/${+k.slice(8)}`

export default function Mocks() {
  const M = useMocks()
  const pts = M.map((m) => ({ date: m.d, total: lowNum(mockTotal(m)), real: false })).filter((p) => p.total != null)
  const recent = M.slice(-6)
  return (
    <>
      <header className="page-h"><h1>모의고사 기록</h1><span className="grow" /><button className="btn sm" onClick={() => openMock()}><Icon name="plus" size={14} />기록 추가</button></header>
      {!M.length && <Card><Empty>모의고사를 보고 점수 · 오답 · 분석을 적어 두세요</Empty></Card>}
      {pts.length > 1 && <Card title="총점 추이" className="mk-chart"><ScoreChart points={pts.slice(-10)} max={990} /></Card>}
      <div className="mkg">{[...M].reverse().map((m) => <MockCard key={m.id} m={m} />)}</div>
      {recent.length > 0 && (
        <Card title="파트별 정답률" className="mk-pt">
          <div className="tbl-wrap">
            <table className="pt num">
              <thead><tr><th /> {recent.map((m) => <th key={m.id}>{md(m.d)}</th>)}</tr></thead>
              <tbody>{[0, 1, 2, 3, 4, 5, 6].map((i) => (
                <tr key={i}><th>Part {i + 1}</th>{recent.map((m) => { const v = m.p?.[i]; return <td key={m.id} className={v !== '' && v != null && v < 80 ? 'low' : ''}>{v === '' || v == null ? '—' : v + '%'}{v !== '' && v != null && <i className="pbar"><b style={{ width: v + '%' }} /></i>}</td> })}</tr>
              ))}</tbody>
            </table>
          </div>
          <div className="tiny soft" style={{ marginTop: 6 }}>80% 아래는 색으로 표시해요.</div>
        </Card>
      )}
    </>
  )
}

function MockCard({ m }) {
  return (
    <section className="card mc">
      <div className="mc-t"><b className="num">{md(m.d)}</b><small className="grow">{m.b}</small><button className="icon-btn" onClick={() => openMock(m.id)} aria-label="고치기"><Icon name="edit" size={16} /></button></div>
      <div className="sc">
        <div><i>LC</i><span className="num">{m.lc || '—'}</span></div>
        <div><i>RC</i><span className="num">{m.rc || '—'}</span></div>
        <div className="tot"><i>총점</i><span className="num">{mockTotal(m) || '—'}</span></div>
      </div>
      <dl className="mc-dl">
        {(m.lw !== '' && m.lw != null || m.lwn) && <><dt>LC 오답</dt><dd>{m.lw !== '' && m.lw != null ? `${m.lw}개` : ''}{m.lwn ? ` · ${m.lwn}` : ''}</dd></>}
        {(m.rw !== '' && m.rw != null || m.rwn) && <><dt>RC 오답</dt><dd>{m.rw !== '' && m.rw != null ? `${m.rw}개` : ''}{m.rwn ? ` · ${m.rwn}` : ''}</dd></>}
        {m.time && <><dt>시간</dt><dd>{m.time}</dd></>}
      </dl>
      {m.a?.length > 0 && <ul className="mc-a">{m.a.map((x, i) => <li key={i}>{x}</li>)}</ul>}
    </section>
  )
}
