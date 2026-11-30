// 상세 계획 템플릿: 여러 날에 같이 쓰는 순서 · 팁 · 시간을 한 곳에서 고침 (고치면 그 템플릿을 쓰는 날이 모두 바뀜)
import { useMemo, useState } from 'react'
import { openSheet, toast } from './toast.js'
import { Field, Icon, confirmSheet } from './ui.jsx'
import { useColl } from '../store/store.js'
import { days, tplNow, saveTpl, resetTpl, saveMin } from '../lib/data.js'
import { TPL, TPL_GROUPS, MIN, MIN_L, tplMap, tplOf, minOf, tplUse } from '../lib/plan.js'
import { dur } from '../lib/date.js'

const UT = ['lc.p2', 'lc.p34', 'lc.only', 'rc.p6', 'rc.p7', 'ts.basic', 'ts.type', 'ts.real', 'ts.pattern'] // 단원 팁이 붙는 템플릿
const md = (k) => `${+k.slice(5, 7)}/${+k.slice(8)}`

export const openTemplates = () => openSheet(() => <TplList />, { title: '상세 계획 템플릿' })
function TplList() {
  const tl = useColl('tpl'), pl = useColl('plan') // 진도 칸 · 템플릿이 바뀌면 다시 셈
  const U = useMemo(() => tplMap(tl), [tl]), use = useMemo(() => tplUse(days(), U), [U, pl])
  const [all, setAll] = useState(false)
  const minEdited = Object.keys(U.min || {}).length > 0
  return (
    <div className="tpl">
      <div className="tiny soft">템플릿을 고치면 그 템플릿을 쓰는 날이 모두 같이 바뀌어요. 하루만 바꾸려면 그날의 연필을 눌러요.</div>
      <button className="tpl-i" onClick={openMin}><span className="grow"><b>시간 배분</b><small>LC · RC · 보카 · 토스 · 모의고사 · 하루 목표 {dur(minOf('goal', U))}</small></span>{minEdited && <em>고침</em>}<Icon name="next" size={14} /></button>
      {TPL_GROUPS.map((g) => {
        const ids = Object.keys(TPL).filter((id) => TPL[id].g === g && (all || use[id] || U[id]))
        if (!ids.length) return null
        return (
          <section key={g}>
            <h3 className="tpl-g">{g}</h3>
            {ids.map((id) => { const t = tplOf(id, U), n = use[id]?.length || 0; return (
              <button key={id} className="tpl-i" onClick={() => openTpl(id)}>
                <span className="grow"><b>{TPL[id].n}</b><small>{t.steps[0] || t.tip}</small></span>
                {U[id] && <em>고침</em>}<span className="tiny soft num">{n ? n + '일' : '안 씀'}</span><Icon name="next" size={14} />
              </button>
            ) })}
          </section>
        )
      })}
      <button className="btn sm" onClick={() => setAll(!all)}>{all ? '쓰는 것만 보기' : '지금 안 쓰는 템플릿도 보기'}</button>
    </div>
  )
}

export const openTpl = (id) => openSheet((close) => <TplForm id={id} close={close} />, { title: TPL[id]?.n || '템플릿' })
function TplForm({ id, close }) {
  const U = tplNow(), b = TPL[id], cur = tplOf(id, U), used = tplUse(days(), U)[id] || []
  const [st, setSt] = useState(cur.steps.join('\n')), [tip, setTip] = useState(cur.tip)
  const onlyTip = !b.s // 단원 팁
  const save = () => { saveTpl(id, onlyTip ? [] : st.split('\n').map((x) => x.trim().replace(/^\d+[.)]\s*/, '')).filter(Boolean), tip.trim()); close(); toast(used.length ? `${used.length}일에 같이 바뀌었어요` : '고쳤어요') }
  return (
    <form className="form" noValidate onSubmit={(e) => { e.preventDefault(); save() }}>
      <div className="tiny soft">{b.g}{used.length ? ` · 쓰는 날 ${used.length}일: ${used.map(md).join(' · ')}` : ' · 지금 쓰는 날 없음'}</div>
      {!onlyTip && <Field label="순서 (한 줄에 한 단계)"><textarea className="input dt-ta" rows={Math.min(12, Math.max(4, st.split('\n').length + 1))} value={st} onChange={(e) => setSt(e.target.value)} /></Field>}
      {/[{]/.test(b.s) && <div className="tiny soft">{'{이름}'} 은 시험 이름, {'{시각}'} 은 시험 시각으로 바뀌어요.</div>}
      <Field label={onlyTip ? '팁' : UT.includes(id) ? '팁 (비우면 단원 · Part 팁이 붙어요)' : '팁'}><textarea className="input sm-ta" rows={2} value={tip} onChange={(e) => setTip(e.target.value)} /></Field>
      <div className="row end">
        {U[id] && <button type="button" className="btn" onClick={() => confirmSheet('기본값으로', '이 템플릿을 처음 내용으로 되돌릴까요?', () => { resetTpl(id); close(); toast('기본값으로 돌렸어요') }, '되돌리기', false)}>기본값으로</button>}
        <span className="grow" />
        <button className="btn primary">저장</button>
      </div>
    </form>
  )
}

export const openMin = () => openSheet((close) => <MinForm close={close} />, { title: '시간 배분 (분)' })
function MinForm({ close }) {
  const U = tplNow()
  const [v, setV] = useState(() => Object.fromEntries(MIN_L.map(([k]) => [k, String(minOf(k, U))])))
  const save = () => { const o = {}; for (const [k] of MIN_L) { const n = Math.max(0, Math.round(+v[k])); if (Number.isFinite(n) && n !== MIN[k]) o[k] = n } saveMin(o); close(); toast('시간을 고쳤어요') }
  return (
    <form className="form" noValidate onSubmit={(e) => { e.preventDefault(); save() }}>
      <div className="tiny soft">여기서 바꾸면 모든 날에 같이 적용돼요. 12/1부터는 하루 목표에 모자란 만큼 보강이 채워져요.</div>
      <div className="min-grid">{MIN_L.map(([k, l]) => (
        <label key={k} className="min-r"><span>{l}</span><input className="input num" type="number" inputMode="numeric" min="0" step="5" value={v[k]} onChange={(e) => setV({ ...v, [k]: e.target.value })} /></label>
      ))}</div>
      <div className="row end">
        {Object.keys(U.min || {}).length > 0 && <button type="button" className="btn" onClick={() => { saveMin({}); close(); toast('기본값으로 돌렸어요') }}>기본값으로</button>}
        <span className="grow" />
        <button className="btn primary">저장</button>
      </div>
    </form>
  )
}
