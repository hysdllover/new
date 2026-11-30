// 고치기 시트: 날(진도 칸) · 모의고사 기록
import { useState } from 'react'
import { openSheet, toast } from './toast.js'
import { Field, Seg, Icon, Toggle, confirmSheet } from './ui.jsx'
import { days, tplNow, saveDay, resetDay, saveDetail, resetDetail, saveMock, deleteMock } from '../lib/data.js'
import { BASE, TPL, clean, isImp, lowNum, detailOf, itemsToText, textToItems } from '../lib/plan.js'
import { openTpl, openTemplates } from './templates.jsx'
import { find } from '../store/store.js'
import { today, dur } from '../lib/date.js'

const md = (k) => `${+k.slice(5, 7)}/${+k.slice(8)}`

/* ── 날 고치기: 상세 계획 · 진도 칸 ── */
export const openDay = (k, tab = 'detail') => openSheet((close) => <EditDay k={k} tab={tab} close={close} />, { title: `${md(k)} 고치기` })
function EditDay({ k, tab, close }) {
  const [t, setT] = useState(tab)
  return (
    <>
      <Seg small value={t} onChange={setT} options={[['detail', '상세 계획'], ['day', '진도 칸']]} />
      <div style={{ height: 12 }} />
      {t === 'detail' ? <DetailForm k={k} close={close} /> : <DayForm k={k} close={close} />}
    </>
  )
}

// 상세 계획: 줄마다 이름 · 분 · 내용(한 줄에 한 단계, '# 제목' · '팁 …')
function DetailForm({ k, close }) {
  const all = days(), cur = all.find((d) => d.k === k) || { k }, custom = Array.isArray(cur.detail)
  const [rows, setRows] = useState(() => detailOf(cur, all, tplNow()).map((r) => ({ label: r.label, min: r.min ? String(r.min) : '', text: itemsToText(r.items), t: [...new Set(r.items.flatMap((o) => [o.t, o.tt]).filter(Boolean))] })))
  const upd = (i, f) => (e) => setRows(rows.map((r, j) => (j === i ? { ...r, [f]: e.target.value } : r)))
  const move = (i, d) => { const n = [...rows], j = i + d; if (j < 0 || j >= n.length) return; [n[i], n[j]] = [n[j], n[i]]; setRows(n) }
  const total = rows.reduce((a, r) => a + (Math.max(0, Math.round(+r.min) || 0)), 0)
  const save = () => {
    const out = rows.map((r) => ({ label: r.label.trim(), min: Math.max(0, Math.round(+r.min) || 0), items: textToItems(r.text) })).filter((r) => r.label || r.items.length)
    saveDetail(k, out); close(); toast('상세 계획을 고쳤어요')
  }
  return (
    <form className="form" noValidate onSubmit={(e) => { e.preventDefault(); save() }}>
      {rows.map((r, i) => (
        <div key={i} className="dt-row">
          <div className="dt-top">
            <input className="input" value={r.label} onChange={upd(i, 'label')} placeholder="이름 (예: LC)" aria-label="이름" />
            <input className="input num dt-min" type="number" inputMode="numeric" min="0" step="5" value={r.min} onChange={upd(i, 'min')} placeholder="분" aria-label="분" />
            <button type="button" className="icon-btn" onClick={() => move(i, -1)} aria-label="위로" disabled={!i}><Icon name="up" size={15} /></button>
            <button type="button" className="icon-btn" onClick={() => move(i, 1)} aria-label="아래로" disabled={i === rows.length - 1}><Icon name="down" size={15} /></button>
            <button type="button" className="icon-btn" onClick={() => setRows(rows.filter((_, j) => j !== i))} aria-label="이 줄 지우기"><Icon name="trash" size={15} /></button>
          </div>
          {!custom && r.t?.length > 0 && <div className="dt-tpl">{r.t.map((id) => <button key={id} type="button" className="btn sm" onClick={() => openTpl(id)}>템플릿 · {TPL[id]?.n}</button>)}</div>}
          <textarea className="input dt-ta" rows={Math.min(10, Math.max(3, r.text.split('\n').length + 1))} value={r.text} onChange={upd(i, 'text')} placeholder={'한 줄에 한 단계\n# 단원 이름 (새 묶음)\n팁 기억할 것'} />
        </div>
      ))}
      <button type="button" className="btn" onClick={() => setRows([...rows, { label: '', min: '', text: '' }])}><Icon name="plus" size={15} /> 줄 추가</button>
      <div className="tiny soft">여기서 고치면 이날만 바뀌어요. 여러 날에 같이 쓰는 순서는 <button type="button" className="link" onClick={openTemplates}>템플릿</button>에서 고치면 한 번에 바뀌어요. 한 줄에 한 단계, '# '로 시작하면 단원 이름, '팁 '으로 시작하면 팁, 빈 줄은 묶음을 나눠요. 합계 {total ? dur(total) : '0분'}</div>
      <div className="row end">
        {custom && <button type="button" className="btn" onClick={() => confirmSheet('자동으로', `${md(k)} 상세 계획을 진도 칸에 맞춘 자동 계획으로 되돌릴까요?`, () => { resetDetail(k); close(); toast('자동 계획으로 돌렸어요') }, '되돌리기', false)}>자동으로</button>}
        <span className="grow" />
        <button className="btn primary">저장</button>
      </div>
    </form>
  )
}
function DayForm({ k, close }) {
  const cur = days().find((d) => d.k === k) || { k }, base = BASE.find((d) => d.k === k)
  const [v, setV] = useState({ ty: cur.ty || '', lc: cur.lc || '', rc: cur.rc || '', vo: cur.vo || '', ts: cur.ts || '', et: clean(cur.et), imp: isImp(cur.et), note: cur.note || '' })
  const set = (f) => (e) => setV({ ...v, [f]: e.target.value })
  const save = () => {
    const t = (s) => String(s || '').trim()
    saveDay(k, { ty: v.ty, lc: t(v.lc), rc: v.ty === 'exam' ? '' : t(v.rc), vo: v.ty === 'exam' ? '' : t(v.vo), ts: v.ty === 'exam' ? '' : t(v.ts), et: v.ty === 'exam' ? '' : (v.imp && t(v.et) ? '!' : '') + t(v.et), note: v.ty === 'exam' ? '' : t(v.note) })
    close(); toast('고쳤어요')
  }
  const ta = (f, label, ph) => <Field label={label}><textarea className="input sm-ta" rows={2} value={v[f]} onChange={set(f)} placeholder={ph} /></Field>
  return (
    <form className="form" noValidate onSubmit={(e) => { e.preventDefault(); save() }}>
      <Field label="종류"><Seg small value={v.ty} onChange={(ty) => setV({ ...v, ty })} options={[['', '공부'], ['mock', '모의고사'], ['exam', '시험']]} /></Field>
      {v.ty === 'exam' ? ta('lc', '시험 이름', '예: 토익 시험') : (
        <>
          {ta('lc', 'LC', '단원 · 쪽수 (여러 개는 · 로 나눠요)')}
          {ta('rc', 'RC', '예: U13 어휘 문제 (p.228–233) · U14 접속부사 문제 (p.234–239)')}
          <Field label="보카"><input className="input" value={v.vo} onChange={set('vo')} placeholder="예: Day 07–10" /></Field>
          {ta('ts', '토스', '예: Part 3 유형 익히기 (p.85–96)')}
          <Field label="기타"><input className="input" value={v.et} onChange={set('et')} placeholder="예: 단어 정리 및 오답" /></Field>
          <Toggle label="기타를 알림으로" hint="색을 넣어 눈에 띄게 · 상세 계획에 알림 줄" checked={v.imp} onChange={(imp) => setV({ ...v, imp })} />
          <Field label="따로 붙는 알림"><input className="input" value={v.note} onChange={set('note')} placeholder="예: 수험표 챙기기" /></Field>
        </>
      )}
      <div className="tiny soft">비운 칸은 그날 없어요. 상세 계획은 적은 단원에 맞춰 자동으로 바뀌어요 (상세 계획을 직접 고친 날은 그대로 둬요).</div>
      <div className="row end">
        {cur.edited && base && <button type="button" className="btn" onClick={() => confirmSheet('원래대로', `${md(k)}을 처음 진도표대로 되돌릴까요?`, () => { resetDay(k); close(); toast('원래대로 돌렸어요') }, '되돌리기', false)}>원래대로</button>}
        <span className="grow" />
        <button className="btn primary">저장</button>
      </div>
    </form>
  )
}

/* ── 모의고사 기록 ── */
export const openMock = (id) => openSheet((close) => <MockForm id={id} close={close} />, { title: id ? '모의고사 기록' : '모의고사 기록 추가' })
function MockForm({ id, close }) {
  const m0 = id ? find('mocks', id) : null
  const [v, setV] = useState(() => ({ d: today(), b: '', lc: '', rc: '', tot: '', lw: '', rw: '', lwn: '', rwn: '', time: '', a: '', ...m0, p: [...(m0?.p || Array(7).fill(''))], a: (m0?.a || []).join('\n') }))
  const set = (f) => (e) => setV({ ...v, [f]: e.target.value })
  const auto = lowNum(v.lc) != null && lowNum(v.rc) != null ? lowNum(v.lc) + lowNum(v.rc) : ''
  const save = () => {
    if (!v.d) return toast('날짜를 골라 주세요')
    const n = (x) => (x === '' || x == null ? '' : Math.max(0, Math.min(100, Math.round(+x) || 0)))
    saveMock({ ...(m0 || {}), id: id || undefined, d: v.d, b: v.b.trim(), lc: String(v.lc).trim(), rc: String(v.rc).trim(), tot: String(v.tot).trim(), lw: v.lw === '' ? '' : +v.lw, rw: v.rw === '' ? '' : +v.rw, lwn: v.lwn.trim(), rwn: v.rwn.trim(), time: v.time.trim(), p: v.p.map(n), a: v.a.split('\n').map((x) => x.trim()).filter(Boolean) })
    close(); toast(id ? '고쳤어요' : '기록했어요')
  }
  return (
    <form className="form" noValidate onSubmit={(e) => { e.preventDefault(); save() }}>
      <div className="fields">
        <Field label="날짜"><input className="input" type="date" value={v.d} onChange={set('d')} /></Field>
        <Field label="교재 · 회차"><input className="input" value={v.b} onChange={set('b')} placeholder="예: ETS 기출 Vol. 5 TEST 2" /></Field>
      </div>
      <div className="fields three">
        <Field label="LC"><input className="input num" inputMode="numeric" value={v.lc} onChange={set('lc')} placeholder="435 또는 430~445" /></Field>
        <Field label="RC"><input className="input num" inputMode="numeric" value={v.rc} onChange={set('rc')} placeholder="405" /></Field>
        <Field label="총점"><input className="input num" inputMode="numeric" value={v.tot} onChange={set('tot')} placeholder={auto ? `비우면 ${auto}` : '비우면 자동'} /></Field>
      </div>
      <div className="fields">
        <Field label="LC 오답 수"><input className="input num" type="number" inputMode="numeric" min="0" value={v.lw} onChange={set('lw')} /></Field>
        <Field label="RC 오답 수"><input className="input num" type="number" inputMode="numeric" min="0" value={v.rw} onChange={set('rw')} /></Field>
      </div>
      <Field label="LC 오답 번호"><input className="input" value={v.lwn} onChange={set('lwn')} placeholder="예: P2 13·21 / P3 63·66" /></Field>
      <Field label="RC 오답 번호"><input className="input" value={v.rwn} onChange={set('rwn')} placeholder="예: P6 134 / P7 149·177" /></Field>
      <Field label="시간"><input className="input" value={v.time} onChange={set('time')} placeholder="예: P5 10분 · RC 11분 남김" /></Field>
      <Field label="파트별 정답률 (%)">
        <div className="pgrid">{v.p.map((x, i) => <label key={i}><span>P{i + 1}</span><input className="input num" type="number" inputMode="numeric" min="0" max="100" value={x} onChange={(e) => { const p = [...v.p]; p[i] = e.target.value; setV({ ...v, p }) }} /></label>)}</div>
      </Field>
      <Field label="분석 (한 줄에 하나)"><textarea className="input" rows={4} value={v.a} onChange={set('a')} placeholder="예: P7 오답 13개 중 10개가 이중 · 삼중 지문" /></Field>
      <div className="row end">
        {id && <button type="button" className="btn danger" onClick={() => { close(); deleteMock(id) }}><Icon name="trash" size={15} />지우기</button>}
        <span className="grow" />
        <button className="btn primary">{id ? '저장' : '기록'}</button>
      </div>
    </form>
  )
}
