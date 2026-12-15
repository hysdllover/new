import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { mergeColl } from '../src/sync/merge.js'
import { dday, weekStart, addDays, hm, rel } from '../src/lib/date.js'
import { WIDGET_KINDS, buildLoader } from '../src/lib/scriptable.js'

test('병합: 나중에 고친 쪽이 남음 · 지운 표식도 전파', () => {
  const l = { a: { id: 'a', t: 1, updatedAt: 10 }, b: { id: 'b', updatedAt: 5 } }
  const r = { a: { id: 'a', t: 2, updatedAt: 20 }, b: { id: 'b', deleted: true, updatedAt: 6 }, c: { id: 'c', updatedAt: 1 } }
  const { merged, received } = mergeColl(l, r)
  assert.equal(merged.a.t, 2); assert.equal(merged.b.deleted, true); assert.ok(merged.c); assert.equal(received, 3)
  assert.equal(mergeColl(r, l).merged.a.t, 2)
})

test('날짜', () => {
  assert.equal(dday('2026-12-06', '2026-11-20'), 'D-16')
  assert.equal(dday('2026-11-20', '2026-11-20'), 'D-DAY')
  assert.equal(weekStart('2026-11-20', 1), '2026-11-16')
  assert.equal(weekStart('2026-11-20', 0), '2026-11-15')
  assert.equal(addDays('2026-12-31', 1), '2027-01-01')
  assert.equal(hm(125), '2:05')
  assert.equal(rel('2026-11-21', '2026-11-20'), '내일')
})

test('위젯: 모든 형태가 본체 · 미리보기에 있음', () => {
  const core = readFileSync(new URL('../src/widget/core.js', import.meta.url), 'utf8')
  const prev = readFileSync(new URL('../src/views/WidgetPreview.jsx', import.meta.url), 'utf8')
  const P = JSON.parse(prev.match(/export const PREVIEW_KINDS = (\[[^\]]*\])/)[1].replace(/'/g, '"'))
  for (const [k] of WIDGET_KINDS) {
    assert.ok(P.includes(k), '미리보기에 없음: ' + k)
    assert.ok(core.includes(`'${k}':`), '본체에 없음: ' + k)
  }
  assert.ok(core.includes('EXAM_CORE'))
  assert.doesNotThrow(() => new Function('module', 'config', core))
})

test('위젯 로더: 토큰을 넣지 않음', () => {
  const s = buildLoader({ widgetRaw: 'https://gist.githubusercontent.com/u/x/raw/widget.json', appUrl: 'https://a/' })
  assert.ok(!/ghp_|Bearer|Authorization|Keychain/.test(s))
  assert.ok(s.includes('EXAM_CORE') && s.includes('importModule'))
})

test('위젯 본체: 가짜 Scriptable 에서 모든 형태 · 크기가 오류 없이 그려짐 (일본어)', async () => {
  const core = readFileSync(new URL('../src/widget/core.js', import.meta.url), 'utf8')
  const pad = (n) => String(n).padStart(2, '0'), ymd = (d) => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate())
  const k0 = ymd(new Date()), k1 = ymd(new Date(Date.now() + 86400000))
  const D = { v: 3, theme: 'basic', goal: { name: 'N5 마무리', date: '2027-02-21' }, prog: { done: 3, total: 80 },
    ph: [{ n: '한권 N5 어휘', r: '12/7–12/31', from: '2000-01-01', to: '2999-01-01', done: 3, total: 20 }, { n: '청해', r: '2/4–2/11', from: '2999-01-02', to: '2999-02-01', done: 0, total: 8 }],
    days: [{ k: k0, x: 0, done: false, bk: '한권', tx: 'もんだい1 ②', dt: '한자읽기 p.32–41', ph: '한권 N5 어휘', st: ['a', 'b', 'c'], wc: 10, kc: 3 }, { k: k1, x: 1, done: false, bk: '', tx: '쉼', dt: '', ph: '', st: [], wc: 10, kc: 3 }],
    kh: { goal: { name: '한능검 심화', date: '2027-02-13' }, prog: { done: 1, total: 61 }, ph: [{ n: '1회독', r: '12/14–12/27', from: '2000-01-01', to: '2999-01-01', done: 1, total: 14 }],
      days: [{ k: k0, e: 0, done: false, bk: '1회독', tx: 'P1. 1~2', dt: '선사 시대, 고조선과 여러 나라', st: ['x', 'y', 'z'] }] } }
  const run = async (param, fam) => {
    const texts = [], urls = []
    const mk = (name) => new Proxy(function () {}, {
      get: (t, p) => (p === 'then' ? undefined : p in t ? t[p] : (t[p] = mk(p))),
      set: (t, p, v) => { if (p === 'url') urls.push(v); t[p] = v; return true },
      apply: (t, _, a) => { if (name === 'addText') texts.push(String(a[0])); return mk() },
      construct: () => mk(),
    })
    class Request { constructor(u) { this.u = u } async loadJSON() { return D } }
    const G = { config: { widgetFamily: fam, runsInWidget: true }, args: { widgetParameter: param }, Request, FileManager: mk(), Color: mk(), Font: mk(), ListWidget: mk(), DrawContext: mk(), Size: mk(), Rect: mk(), Point: mk(), Path: mk(), Device: { screenSize: () => ({ width: 440, height: 956 }), isPad: () => false }, Script: mk() }
    const module = {}
    new Function('module', ...Object.keys(G), core)(module, ...Object.values(G))
    await module.exports({ SRC: 'https://gist/x/widget.json', APP: 'https://a/' })
    return { texts, urls }
  }
  for (const [k] of WIDGET_KINDS) for (const fam of ['small', 'medium', 'large', 'extraLarge', 'accessoryInline', 'accessoryCircular', 'accessoryRectangular']) {
    const { texts } = await run(k, fam)
    assert.ok(texts.length > 0, k + ' ' + fam)
    assert.ok(!texts.some((s) => /동기화해 주세요|로더를/.test(s)), k + ' ' + fam)
  }
  const { texts, urls } = await run('오늘', 'medium')
  assert.ok(texts.includes('もんだい1 ②') && texts.includes('한권')); assert.ok(urls.includes('https://a/?done=' + k0))
  assert.ok((await run('', 'medium')).texts.some((s) => /^D-\d+$/.test(s)))
  assert.ok((await run('구간', 'large')).texts.includes('청해'))
  // 한능검도 같이
  { const r = await run('오늘', 'medium'); assert.ok(r.texts.includes('P1. 1~2') && r.texts.includes('1회독')); assert.ok(r.urls.includes('https://a/?khdone=' + k0)) }
  assert.ok((await run('', 'medium')).texts.filter((x) => /^D-\d+$/.test(x)).length === 2)
  assert.ok((await run('구간', 'medium')).texts.includes('1회독'))
  for (const fam of ['accessoryInline', 'accessoryRectangular']) assert.ok((await run('', fam)).texts.some((x) => /한능검/.test(x)), fam)
  { const kd = D.kh.days; D.kh.days = []; D.kh.start = '2999-01-24'; for (const fam of ['medium', 'small', 'accessoryRectangular']) assert.ok((await run('오늘', fam)).texts.some((x) => x.includes('한능검 1月24日 시작')), fam); D.kh.days = kd; delete D.kh.start } // 한능검 시작 전
  { const kh = D.kh; delete D.kh; for (const k of ['', '디데이', '오늘', '구간']) assert.ok((await run(k, 'large')).texts.length > 0); D.kh = kh } // 한능검 없는 예전 요약도
  for (const k of ['', '디데이', '구간']) for (const fam of ['accessoryInline', 'accessoryCircular', 'accessoryRectangular']) assert.ok(!(await run(k, fam)).texts.some((x) => /끝낸 날|\/ 80/.test(x)), '잠금 화면엔 끝낸 날 없음 ' + k + fam)
  D.font = 'MyHand-Regular' // 설치된 글꼴 이름으로 그려도 오류 없음
  for (const fam of ['small', 'medium', 'accessoryInline']) assert.ok((await run('', fam)).texts.length > 0)
})

test('글꼴 PostScript 이름 읽기 (위젯 글꼴)', async () => {
  const { psName } = await import('../src/lib/fonts.js')
  // 표 하나(name)짜리 가짜 sfnt: Windows(3) 이름 6번 = 'MyHand-Regular' (UTF-16BE)
  const nm = 'MyHand-Regular', str = new Uint8Array(nm.length * 2); for (let i = 0; i < nm.length; i++) str[2 * i + 1] = nm.charCodeAt(i)
  const t = 12 + 16, buf = new ArrayBuffer(t + 6 + 12 + str.length), v = new DataView(buf)
  v.setUint32(0, 0x00010000); v.setUint16(4, 1); v.setUint32(12, 0x6e616d65); v.setUint32(20, t)
  v.setUint16(t + 2, 1); v.setUint16(t + 4, 6 + 12)
  v.setUint16(t + 6, 3); v.setUint16(t + 8, 1); v.setUint16(t + 12, 6); v.setUint16(t + 14, str.length); v.setUint16(t + 16, 0)
  new Uint8Array(buf, t + 18).set(str)
  assert.equal(psName(buf), 'MyHand-Regular')
  assert.equal(psName(new ArrayBuffer(8)), '')
})
