// 진도 달력 데이터: 기본 표(plan.js) + 앱에서 고친 날('plan') · 날마다 끝냄('checks') · 모의고사 기록('mocks')
import { useMemo } from 'react'
import { useColl, list, put, find, remove, batch, recordChanges, undoChanges, getState, replaceColl, deviceId } from '../store/store.js'
import { mergeDays, MOCKS, YEAR, tplMap } from './plan.js'
import { toast } from '../components/toast.js'

export const days = () => mergeDays(list('plan')) // 지운 날은 plan 레코드(gone: true)로 남음
export function useDays() { const over = useColl('plan'); return useMemo(() => mergeDays(over), [over]) }
// 상세 계획 템플릿 (고친 것만 저장 · 여러 기기 동기화)
export const tplNow = () => tplMap(list('tpl'))
export function useTpl() { const t = useColl('tpl'); return useMemo(() => tplMap(t), [t]) }
export const saveTpl = (id, st, tip) => put('tpl', { id, st, tip })
export const resetTpl = (id) => { if (find('tpl', id)) remove('tpl', id) }
export const saveMin = (v) => put('tpl', { id: 'min', v })
export function useChecks() { const c = useColl('checks'); return useMemo(() => Object.fromEntries(c.filter((x) => x.done).map((x) => [x.id, true])), [c]) }
export const isDone = (k) => !!find('checks', k)?.done

// 하루 끝냄 / 되돌리기 (되돌리기 알림)
// 일본어 진도: 같은 'checks' 컬렉션에 'jp:날짜' 로
export function toggleJp(k, { quiet } = {}) {
  const id = 'jp:' + k, on = !find('checks', id)?.done
  const ch = recordChanges(() => put('checks', { id, done: on, at: Date.now() }))
  if (!quiet) toast(on ? `일본어 ${+k.slice(5, 7)}月${+k.slice(8)}日 끝냄` : '끝냄 취소', { label: '되돌리기', fn: () => undoChanges(ch) })
  return on
}
// 상용한자: 'kj:날짜' (한끝 · 일본어 체크와 따로)
export function toggleKj(k) {
  const id = 'kj:' + k, on = !find('checks', id)?.done
  const ch = recordChanges(() => put('checks', { id, done: on, at: Date.now() }))
  toast(on ? `한자 ${+k.slice(5, 7)}月${+k.slice(8)}日 끝냄` : '끝냄 취소', { label: '되돌리기', fn: () => undoChanges(ch) })
  return on
}
// 한능검 진도: 'kh:날짜'
export function toggleKh(k) {
  const id = 'kh:' + k, on = !find('checks', id)?.done
  const ch = recordChanges(() => put('checks', { id, done: on, at: Date.now() }))
  toast(on ? `한능검 ${+k.slice(5, 7)}/${+k.slice(8)} 끝냄` : '끝냄 취소', { label: '되돌리기', fn: () => undoChanges(ch) })
  return on
}
// 파이썬 진도: 'py:날짜'
export function togglePy(k) {
  const id = 'py:' + k, on = !find('checks', id)?.done
  const ch = recordChanges(() => put('checks', { id, done: on, at: Date.now() }))
  toast(on ? `파이썬 ${+k.slice(5, 7)}/${+k.slice(8)} 끝냄` : '끝냄 취소', { label: '되돌리기', fn: () => undoChanges(ch) })
  return on
}
export function toggleDay(k, { quiet } = {}) {
  const on = !isDone(k)
  const ch = recordChanges(() => put('checks', { id: k, done: on, at: Date.now() }))
  if (!quiet) toast(on ? `${+k.slice(5, 7)}/${+k.slice(8)} 끝냄` : '끝냄 취소', { label: '되돌리기', fn: () => undoChanges(ch) })
  return on
}

// 날 고치기: 바뀐 칸만 저장 · '원래대로'는 고친 기록을 지움
export function saveDay(k, fields) { put('plan', { id: k, ...fields, gone: false }) }
export function resetDay(k) { const r = find('plan', k); if (!r) return; if (Array.isArray(r.detail)) put('plan', { id: k, lc: null, rc: null, vo: null, ts: null, et: null, ty: null, note: null }); else remove('plan', k) } // 고친 상세 계획은 남김
export function removeDay(k) { put('plan', { id: k, gone: true }) }
// 상세 계획 직접 고치기: [{ label, min, items: [{ h, steps[], tip }] }] — 진도 칸과 따로 저장 · '자동으로'는 규칙대로 다시
export function saveDetail(k, rows) { put('plan', { id: k, detail: rows, gone: false }) }
export function resetDetail(k) { const r = find('plan', k); if (r) put('plan', { id: k, detail: null }) }

// 모의고사 기록
export function useMocks() { const m = useColl('mocks'); return useMemo(() => [...m].sort((a, b) => a.d.localeCompare(b.d)), [m]) }
export const saveMock = (m) => put('mocks', m)
export const deleteMock = (id) => { const ch = recordChanges(() => remove('mocks', id)); toast('모의고사 기록을 지웠어요', { label: '되돌리기', fn: () => undoChanges(ch) }) }

// 처음 여는 기기: 기본 모의고사 기록을 시각 0 으로 넣음 (동기화된 수정이 이김 · 지운 건 다시 넣지 않음)
export function seedMocks() {
  const cur = getState().mocks || {}, add = {}
  for (const m of MOCKS) { const id = 'm-' + YEAR + '-' + m.d.replace('/', '-'); if (!cur[id]) add[id] = { id, d: YEAR + '-' + m.d.replace('/', '-'), b: m.b, lc: m.lc, rc: m.rc, tot: m.tot, lw: m.lw, rw: m.rw, lwn: m.lwn, rwn: m.rwn, time: m.time === '-' ? '' : m.time, p: m.p, a: m.a, createdAt: 0, updatedAt: 0, deviceId } }
  if (Object.keys(add).length) replaceColl('mocks', { ...cur, ...add })
}

// 예전 앱(할 일)에서 넘어올 때 한 번: 진도표 할 일을 다 끝낸 날은 '끝냄'으로
export function migrateChecks() {
  try { if (localStorage.getItem('x_mig_checks')) return; localStorage.setItem('x_mig_checks', '1') } catch { return }
  const by = {}
  for (const t of list('tasks')) if (t.plan && t.due) (by[t.due] = by[t.due] || []).push(t)
  batch(() => { for (const [k, T] of Object.entries(by)) if (T.length && T.every((t) => t.done) && !find('checks', k)) put('checks', { id: k, done: true, at: Date.now() }) })
}
