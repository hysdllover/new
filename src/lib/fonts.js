// 내 글꼴: 사용자가 고른 글꼴 파일을 이 기기(IndexedDB)에만 저장해 씀 — 저장소 · 사이트에 올리지 않음 (유료 · 상용 글꼴 재배포 방지)
// 아이폰 · 아이패드에서 각각 한 번 넣어 주면 됨. 일본어(가나 · 한자)처럼 글꼴에 없는 글자는 기본 글꼴로
import { get, set, del } from 'idb-keyval'

const KEY = 'x:font', FAMILY = 'MyFontX'
const L = new Set()
let cur = null // { name, size }
export const fontInfo = () => cur
export const onFont = (f) => { L.add(f); return () => L.delete(f) }
const emit = () => L.forEach((f) => f())

// 글꼴 파일의 PostScript 이름 (name 표 6번) — 위젯(Scriptable)은 iOS 에 설치된 글꼴을 이 이름으로 찾음. woff 는 못 읽음('')
export function psName(buf) {
  try {
    const v = new DataView(buf), u16 = (o) => v.getUint16(o), u32 = (o) => v.getUint32(o)
    const off = u32(0) === 0x74746366 ? u32(12) : 0 // ttc 는 첫 글꼴
    for (let i = 0, n = u16(off + 4); i < n; i++) {
      const r = off + 12 + i * 16
      if (u32(r) !== 0x6e616d65) continue // 'name'
      const t = u32(r + 8), so = t + u16(t + 4); let best = ''
      for (let j = 0, cnt = u16(t + 2); j < cnt; j++) {
        const e = t + 6 + j * 12, pid = u16(e), len = u16(e + 8), o = so + u16(e + 10)
        if (u16(e + 6) !== 6) continue
        const b = new Uint8Array(buf, o, len)
        const s = pid === 1 ? String.fromCharCode(...b) : String.fromCharCode(...Array.from({ length: len >> 1 }, (_, k) => (b[2 * k] << 8) | b[2 * k + 1]))
        if (s) { best = s; if (pid === 3) break }
      }
      return best.replace(/[^\x21-\x7e]/g, '')
    }
  } catch {}
  return ''
}

function apply(on) {
  const r = document.documentElement
  if (on) r.style.setProperty('--font', `"${FAMILY}", -apple-system, BlinkMacSystemFont, "Apple SD Gothic Neo", "Hiragino Sans", sans-serif`)
  else r.style.removeProperty('--font')
}
async function register(buf) {
  const ff = new FontFace(FAMILY, buf, { weight: '100 900', style: 'normal', display: 'swap' })
  await ff.load()
  for (const f of [...document.fonts]) if (f.family.replace(/"/g, '') === FAMILY) document.fonts.delete(f)
  document.fonts.add(ff)
}
// 앱을 열 때: 저장해 둔 글꼴이 있으면 적용 (실패해도 기본 글꼴로)
export async function loadFont() {
  try {
    const rec = await get(KEY)
    if (!rec?.buf) return
    await register(rec.buf); apply(true)
    cur = { name: rec.name, size: rec.buf.byteLength, ps: rec.ps || psName(rec.buf) }; emit()
  } catch (e) { console.error(e); apply(false) }
}
export async function addFont(file) {
  if (!/\.(ttf|otf|woff2?)$/i.test(file.name)) throw new Error('ttf · otf · woff 글꼴 파일을 골라 주세요')
  if (file.size > 30 * 1048576) throw new Error('30MB 보다 큰 글꼴은 넣을 수 없어요')
  const buf = await file.arrayBuffer()
  try { await register(buf) } catch { throw new Error('이 파일을 글꼴로 읽지 못했어요') }
  const name = file.name.replace(/\.(ttf|otf|woff2?)$/i, '').replace(/^[0-9a-f]{8}-/, '').replace(/_\d+$/, '')
  const ps = psName(buf)
  await set(KEY, { name, buf, ps })
  apply(true); cur = { name, size: buf.byteLength, ps }; emit()
}
export async function removeFont() { await del(KEY); apply(false); cur = null; emit() }

// 글자 크기 (이 기기만 · 아이폰과 아이패드를 따로 정할 수 있게): 0.85 ~ 1.4 배
const TS = 'x_ts'
export const textScale = () => { try { const v = +localStorage.getItem(TS); return v >= 0.85 && v <= 1.4 ? v : 1 } catch { return 1 } }
export function applyTextScale(v = textScale()) { document.documentElement.style.setProperty('--ts', String(v)) }
export function setTextScale(v) { v = Math.max(0.85, Math.min(1.4, Math.round(v * 100) / 100)); try { localStorage.setItem(TS, String(v)) } catch {} applyTextScale(v); emit() }
