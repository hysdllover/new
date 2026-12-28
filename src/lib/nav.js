// 화면 이동: 탭 + 탭 안 세그먼트 (이 기기에 기억) — 위젯 링크 ?go=탭.세그먼트
import { useSyncExternalStore } from 'react'

// 일본어 · 한능검 · 파이썬 · 설정. 토익(달력 · 상세 · 모의고사)은 시험이 끝나 숨김 — 화면 코드와 데이터는 그대로 둠
export const TABS = [
  ['jp', '일본어', 'book'],
  ['kh', '한능검', 'flag'],
  ['py', '파이썬', 'code'],
  ['settings', '설정', 'settings'],
]
const HOME = TABS[0][0]
const KEY = 'x_nav'
const L = new Set()
let nav = (() => { try { return { tab: HOME, seg: {}, ...JSON.parse(localStorage.getItem(KEY) || '{}') } } catch { return { tab: HOME, seg: {} } } })()
if (!TABS.some((t) => t[0] === nav.tab)) nav = { tab: HOME, seg: {} }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(nav)) } catch {} L.forEach((f) => f()) }
export function go(tab, seg) { if (!TABS.some((t) => t[0] === tab)) { tab = HOME; seg = undefined } nav = { ...nav, tab, seg: seg ? { ...nav.seg, [tab]: seg } : nav.seg }; save(); window.scrollTo?.({ top: 0 }) }
export function setSeg(tab, seg) { nav = { ...nav, seg: { ...nav.seg, [tab]: seg } }; save() }
export const useNav = () => useSyncExternalStore((f) => { L.add(f); return () => L.delete(f) }, () => nav)
