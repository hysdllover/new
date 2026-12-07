// 화면 이동: 탭 + 탭 안 세그먼트 (이 기기에 기억) — 위젯 링크 ?go=탭.세그먼트
import { useSyncExternalStore } from 'react'

export const TABS = [
  ['cal', '달력', 'calendar'],
  ['detail', '상세', 'plan'],
  ['jp', '일본어', 'book'],
  ['mock', '모의고사', 'chart'],
  ['settings', '설정', 'settings'],
]
const KEY = 'x_nav'
const L = new Set()
let nav = (() => { try { return { tab: 'cal', seg: {}, ...JSON.parse(localStorage.getItem(KEY) || '{}') } } catch { return { tab: 'cal', seg: {} } } })()
if (!TABS.some((t) => t[0] === nav.tab)) nav = { tab: 'cal', seg: {} }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(nav)) } catch {} L.forEach((f) => f()) }
export function go(tab, seg) { nav = { ...nav, tab, seg: seg ? { ...nav.seg, [tab]: seg } : nav.seg }; save(); window.scrollTo?.({ top: 0 }) }
export function setSeg(tab, seg) { nav = { ...nav, seg: { ...nav.seg, [tab]: seg } }; save() }
export const useNav = () => useSyncExternalStore((f) => { L.add(f); return () => L.delete(f) }, () => nav)
