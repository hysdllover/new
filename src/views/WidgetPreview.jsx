// 설정 › 위젯 미리보기: 위젯 본체(src/widget/core.js)와 같은 내용을 HTML 로 대략 그림 (일본어 + 한능검)
import { useMemo } from 'react'
import { useColl } from '../store/store.js'
import { widgetPayload } from '../sync/widgetData.js'
import { today, dday, addDays } from '../lib/date.js'
import { jpDate } from '../lib/jlpt.js'

const fmtShort = (k) => jpDate(k), mdw = (k) => jpDate(k, true) // 날짜는 일본식

// 위젯 본체 TH 와 같은 색 [바탕, 글씨, 옅은 글씨, 선, 강조] — 연필은 흰 배경화면에 맞춘 흰 바탕
const TH = { basic: ['#f5f6f8', '#3d4a5e', '#8794a8', '#d9dee6', '#5b6b86'], paper: ['#fbfbf9', '#3a4659', '#8a93a2', '#dedfdb', '#4a5a78'], pencil: ['#ffffff', '#3e4146', '#8d9096', '#e4e4e1', '#55585e'] }

// 형태마다 그리는 함수 (Parameter 이름 → 미리보기) — 새 형태를 넣으면 여기도 (tests/core.test.js)
export const PREVIEW_KINDS = ['', '디데이', '오늘', '구간']

export function WidgetPreview({ kind, size, theme, font }) {
  const checks = useColl('checks')
  const D = useMemo(() => widgetPayload(), [kind, size, theme, checks]) // eslint-disable-line
  const [bg, ink, soft, rule, acc] = TH[theme] || TH.basic, t0 = today(), t1 = addDays(t0, 1)
  const lock = size === 'lock', big = size === 'large'
  const curOf = (L) => L.find((p) => p.from <= t0 && t0 <= p.to) || L.find((p) => p.from > t0)
  const dayOf = (k) => D.days.find((d) => d.k === k), day = dayOf(t0), goal = D.goal, prog = D.prog, cur = curOf(D.ph)
  const K = D.kh, kdOf = (k) => K?.days.find((d) => d.k === k), kday = kdOf(t0), kgoal = K?.goal, kprog = K?.prog, kcur = K ? curOf(K.ph) : null
  const goals = [goal, kgoal].filter(Boolean)
  const cnt = day ? `단어 ${day.wc} · 한자 ${day.kc}` : ''
  const nextD = D.days.find((d) => d.k > t0 && !d.x)
  const kwait = K && !kday && K.start && t0 < K.start ? '한능검 ' + fmtShort(K.start) + ' 시작' : ''
  const title = (d) => (!d ? '일정 없음' : d.x ? '쉬는 날' : d.tx)
  const st = { ...(font ? { fontFamily: 'var(--font)' } : { fontFamily: '-apple-system, BlinkMacSystemFont, "Apple SD Gothic Neo", "Hiragino Sans", sans-serif' }), '--wbg': lock ? '#4a5160' : bg, '--wink': lock ? '#fff' : ink, '--wsoft': lock ? 'rgba(255,255,255,.7)' : soft, '--wrule': lock ? 'rgba(255,255,255,.35)' : rule, '--wacc': lock ? '#fff' : acc }
  const Line = ({ r }) => <i className="wp-line"><b style={{ width: Math.min(1, r || 0) * 100 + '%' }} /></i>
  const Head = ({ l, r }) => <div className="wp-head"><span>{l}</span><span>{r}</span></div>
  const DD = ({ g, big: fs }) => g ? <div style={{ marginBottom: fs < 24 ? 3 : 6 }}><div className="wp-dd" style={{ fontSize: fs, color: acc }}>{dday(g.date)}</div><div className="wp-b" style={{ fontSize: 10 }}>{g.name} · {fmtShort(g.date)}</div></div> : <div className="wp-s">목표 없음</div>
  const Prog = ({ l, p }) => <div><div className="wp-row wp-s" style={{ marginBottom: 0 }}><span>{l}</span><span>{p.done} / {p.total}</span></div><Line r={p.total ? p.done / p.total : 0} /></div>
  const Progs = () => <><Prog l={K ? '일본어' : '끝낸 날'} p={prog} />{K && <Prog l="한능검" p={kprog} />}</>
  const dh = (k, d, l) => <Head l={l} r={d ? (d.done ? mdw(k) + ' 끝냄' : d.x ? mdw(k) + ' 쉼' : mdw(k)) : mdw(k)} />
  const Body = ({ d, n }) => !d || d.x ? <div className="wp-s">{d ? '쉬는 날이에요' : '일정이 없어요'}</div> : (
    <div style={{ marginBottom: 6 }}>
      <div className={'wp-task' + (d.done ? ' done' : '')}>{d.bk && <em>{d.bk}</em>}<span className="wp-b">{d.tx}</span></div>
      <div className="wp-s">{d.dt}</div>
      {n > 0 && <ol className="wp-steps">{d.st.slice(0, n).map((s, i) => <li key={i} className={d.done ? 'done' : ''}>{s}</li>)}</ol>}
    </div>
  )
  const Both = ({ n }) => <><Body d={day} n={n} />{K && (kwait ? <div className="wp-s">{kwait}</div> : <Body d={kday} n={n} />)}</>
  const Ph = ({ L, c, n }) => { const i0 = n < L.length ? Math.max(0, Math.min(L.length - n, L.indexOf(c) - (n > 2 ? 1 : 0))) : 0; return L.slice(i0, i0 + n).map((p) => <div key={p.n}><div className="wp-row"><span style={p === c ? { color: acc, fontWeight: 500 } : p.to < t0 ? { color: soft } : null}>{p.n}</span><span className="wp-s">{size === 'small' ? `${p.done}/${p.total}` : `${p.r}  ${p.done} / ${p.total}`}</span></div><Line r={p.total ? p.done / p.total : 0} /></div>) }
  let body
  if (lock) {
    const Row = ({ l, r }) => <div className="wp-row"><span>{l}</span><span>{r}</span></div>
    const TRow = ({ d }) => <Row l={title(d)} r={d?.done ? '끝냄' : d?.bk} />
    body = kind === '오늘' ? <><TRow d={day} />{K && (kwait ? <Row l={kwait} /> : <TRow d={kday} />)}</>
      : kind === '구간' ? <>{cur && <Row l={cur.n} r={`${cur.done} / ${cur.total}`} />}{kcur && <Row l={'한능검 ' + kcur.n} r={`${kcur.done} / ${kcur.total}`} />}<div className="wp-row wp-s"><span>{cnt}</span></div></>
      : <>{goals.map((g) => <Row key={g.name} l={g.name} r={dday(g.date)} />)}<TRow d={day} /></>
  } else if (kind === '디데이') {
    body = <><Head l="D-DAY" r={cur?.n} />{size === 'small' ? goals.map((g) => <DD key={g.name} g={g} big={goals.length > 1 ? 24 : 34} />)
      : <div className="wp-split wp-even">{goals.map((g) => <div key={g.name}><DD g={g} big={big ? 44 : 34} /><Prog l={g === kgoal ? '한능검' : '일본어'} p={g === kgoal ? kprog : prog} /></div>)}</div>}{big && cnt && <div className="wp-s">일본어 누적 {cnt}</div>}</>
  } else if (kind === '오늘') {
    const s2 = !day || day.x ? nextD : dayOf(t1)
    body = <>{dh(t0, day, 'TODAY')}<Both n={size === 'small' ? 0 : size === 'medium' ? (K ? 0 : 3) : 3} />{big && s2 && <><div style={{ height: 8 }} />{dh(s2.k, s2, s2.k === t1 ? 'TOMORROW' : 'NEXT')}<Body d={s2} n={0} />{K && kdOf(s2.k) && <Body d={kdOf(s2.k)} n={0} />}</>}</>
  } else if (kind === '구간') {
    body = size === 'small' ? <><Head l="PHASE" />{cur && <Ph L={D.ph} c={cur} n={1} />}{kcur && <Ph L={K.ph} c={kcur} n={1} />}</>
      : <><Head l="JLPT" r={`${prog.done} / ${prog.total}`} /><Ph L={D.ph} c={cur} n={big ? Math.min(D.ph.length, 6) : K ? 2 : 4} />{K && <><div style={{ height: 4 }} /><Head l="한능검" r={`${kprog.done} / ${kprog.total}`} /><Ph L={K.ph} c={kcur} n={big ? K.ph.length : 1} /></>}{big && !K && <div className="wp-s">누적 {cnt}</div>}</>
  } else body = size === 'small'
    ? <>{goals.map((g) => <div key={g.name} className="wp-row" style={{ justifyContent: 'flex-start', alignItems: 'baseline' }}><span className="wp-dd" style={{ fontSize: goals.length > 1 ? 22 : 30, color: acc }}>{dday(g.date)}</span><span className="wp-s">{g === kgoal ? '한능검' : 'N4'}</span></div>)}<div style={{ flex: 1 }} /><div className="wp-s" style={{ color: ink }}>{title(day)}</div>{K && <div className="wp-s" style={{ color: ink }}>{kwait || title(kday)}</div>}</>
    : <div className="wp-split"><div style={{ display: 'flex', flexDirection: 'column' }}>{goals.map((g) => <DD key={g.name} g={g} big={big ? 36 : goals.length > 1 ? 20 : 30} />)}{big && cur && <div className="wp-s">{cur.n}{kcur ? ' · ' + kcur.n : ''}</div>}<div style={{ flex: 1 }} /><Progs /></div><i className="wp-vr" /><div>{dh(t0, day, 'TODAY')}<Both n={big ? 3 : K ? 0 : 3} /></div></div>
  return <div className={'wprev wp-' + size} style={st}>{body}</div>
}
