// EXAM_CORE — 진도 달력 위젯 본체 (Scriptable). 로더가 앱 주소에서 받아 실행: importModule(path)({ SRC, APP })
// Parameter: 비우면 기본 · 디데이 · 오늘 · 점수 (잠금 화면 · 한 줄 위젯도 같은 이름)
// 토큰 없음: widget.json 의 비공개 gist raw 주소(SRC)만 읽음 · 15분마다 새로 그리기 요청 (너무 잦은 동기화 X)
module.exports = async function ({ SRC, APP }) {
  const fam = config.widgetFamily || 'medium'
  const lock = fam.startsWith('accessory'), inline = fam === 'accessoryInline', circ = fam === 'accessoryCircular'
  const KIND = ({ '': 'base', '디데이': 'dday', '오늘': 'today', '점수': 'score' })[String(args.widgetParameter || '').trim()] || 'base'
  const fm = FileManager.local(), cachePath = fm.joinPath(fm.documentsDirectory(), 'study-cal-widget-cache.json')

  // ── 데이터: 받아 오고, 안 되면 지난번 것 ──
  let D = null
  if (SRC) {
    try { const r = new Request(SRC + (SRC.includes('?') ? '&' : '?') + 't=' + Math.floor(Date.now() / 60000)); r.timeoutInterval = lock ? 5 : 10; D = await r.loadJSON(); if (D && D.v) fm.writeString(cachePath, JSON.stringify(D)) } catch (e) { D = null }
  }
  if (!D || D.v !== 2) {
    t(w, '진도 달력', F(13, 'b')); w.addSpacer(4)
    t(w, !SRC ? '앱 › 설정 › 위젯에서 로더를 다시 복사해 주세요' : D ? '앱을 한 번 열어 동기화해 주세요 (새 진도 달력)' : '아직 받은 데이터가 없어요 · 앱에서 동기화한 뒤 다시 열어 주세요', F(11), SOFT, 4)
    return done()
  }

  // ── 고르기 ──
  const exams = (D.exams || []).filter((e) => e.date >= today), ex0 = exams[0]
  const dayOf = (k) => (D.days || []).find((d) => d.k === k)
  const tmr = (() => { const x = new Date(now); x.setDate(x.getDate() + 1); return ymd(x) })()
  const day = dayOf(today), items = day ? day.items : [], prog = D.prog || { done: 0, total: 0 }
  const M = D.mocks || [], last = M[M.length - 1]
  const toggle = APP + '?done=' + today

  // ── 잠금 화면 ──
  if (lock) {
    if (inline) {
      const s = KIND === 'today' ? (items.length ? (day.done ? '오늘 끝냄 · ' : '오늘 ') + items.map((i) => i[0]).join('·') : '오늘은 쉬는 날') : KIND === 'score' ? (last ? '모의 ' + md(last.d) + ' ' + (last.tot ?? '—') : '모의고사 기록 없음') : ex0 ? ex0.name + ' ' + dday(ex0.date) : '시험 없음'
      w.addText(s.length > 28 ? s.slice(0, 27) + '…' : s)
      return done()
    }
    if (circ) {
      w.addSpacer()
      const big = KIND === 'today' ? String(items.length) : KIND === 'score' ? String(last && last.tot != null ? last.tot : '—') : ex0 ? dday(ex0.date).replace('D-', '') : '—'
      const sub = KIND === 'today' ? (day && day.done ? 'DONE' : 'TODAY') : KIND === 'score' ? 'MOCK' : ex0 ? ex0.name : 'D-DAY'
      const a = t(w, big, F(big.length > 3 ? 14 : 20, 't'), INK); a.centerAlignText(); a.minimumScaleFactor = 0.5
      const b = t(w, sub, LAB(7), SOFT); b.centerAlignText(); b.minimumScaleFactor = 0.6
      w.addSpacer()
      return done()
    }
    const rRow = (l, r) => { const s = w.addStack(); s.centerAlignContent(); t(s, l, F(11), INK).minimumScaleFactor = 0.8; s.addSpacer(); if (r) t(s, r, LAB(9), SOFT); w.addSpacer(1) }
    if (KIND === 'today') { for (const [l, x] of items.slice(0, 3)) rRow(x, l); if (!items.length) t(w, '오늘은 쉬는 날', F(11)); w.url = toggle }
    else if (KIND === 'score') { for (const m of M.slice(-3).reverse()) rRow('모의 ' + md(m.d), m.tot != null ? String(m.tot) : '—'); if (!M.length) t(w, '모의고사 기록 없음', F(11)) }
    else { for (const e of exams.slice(0, 2)) rRow(e.name, dday(e.date)); rRow('끝낸 날', prog.done + ' / ' + prog.total) }
    return done()
  }

  // ── 홈 화면 조각 ──
  const head = (p, l, r) => { const h = p.addStack(); h.centerAlignContent(); cap(h, l); h.addSpacer(); if (r) t(h, r, LAB(8), SOFT); p.addSpacer(8) }
  const ddBlock = (p, e, size) => {
    if (!e) { t(p, '시험 없음', F(12), SOFT); return }
    t(p, dday(e.date), F(size, 't'), ACC).minimumScaleFactor = 0.6
    p.addSpacer(2)
    t(p, e.name + '  ·  ' + md(e.date), F(11, 'b'), INK).minimumScaleFactor = 0.8
  }
  const progBlock = (p, wd) => { const r = p.addStack(); t(r, '끝낸 날', F(10), SOFT); r.addSpacer(); t(r, prog.done + ' / ' + prog.total, F(10), SOFT); p.addSpacer(4); pline(p, prog.total ? prog.done / prog.total : 0, wd) }
  const dayRows = (p, d, n, fs, url) => {
    const L = d ? d.items : []
    for (const [l, x, imp] of L.slice(0, n)) {
      const r = p.addStack(); r.centerAlignContent(); r.spacing = 6; if (url) r.url = url
      const chip = r.addStack(); chip.size = new Size(fs * 2.4, fs + 3); chip.backgroundColor = C(TH.rule, 0.7); chip.cornerRadius = 1; chip.centerAlignContent()
      const c = t(chip, l, LAB(fs - 3.5), SOFT); c.centerAlignText()
      const tx = t(r, x, F(fs), d.done ? SOFT : imp ? ACC : INK); tx.minimumScaleFactor = 0.75
      r.addSpacer(); p.addSpacer(4)
    }
    if (!L.length) t(p, '쉬는 날이에요', F(fs), SOFT)
    else if (L.length > n) t(p, '+ ' + (L.length - n), F(10), SOFT)
  }
  const dayHead = (p, k, d, label) => head(p, label, d ? (d.done ? '끝냄' : d.ty === 'mock' ? '모의고사' : d.ty === 'exam' ? '시험' : md(k)) : md(k))
  const spark = (p, wd, h) => {
    const V = M.map((m) => m.tot).filter((x) => x != null); if (V.length < 2) return
    const lo = Math.min(...V) - 10, hi = Math.max(...V) + 10, c = new DrawContext(); c.size = new Size(wd, h); c.opaque = false; c.respectScreenScale = true
    const X = (i) => (i * (wd - 6)) / (V.length - 1) + 3, Y = (v) => 3 + (1 - (v - lo) / Math.max(1, hi - lo)) * (h - 6)
    const path = new Path(); path.move(new Point(X(0), Y(V[0]))); V.forEach((v, i) => { if (i) path.addLine(new Point(X(i), Y(v))) })
    c.addPath(path); c.setStrokeColor(ACC); c.setLineWidth(1.2); c.strokePath()
    V.forEach((v, i) => { c.setFillColor(ACC); c.fillRect(new Rect(X(i) - 2, Y(v) - 2, 4, 4)) })
    const im = p.addImage(c.getImage()); im.imageSize = new Size(wd, h)
  }
  const col = (p, wd) => { const s = p.addStack(); s.layoutVertically(); if (wd) s.size = new Size(wd, 0); return s }
  const vrule = (p, h) => { const s = p.addStack(); s.size = new Size(0.6, h); s.backgroundColor = RULE }

  if (KIND === 'dday') {
    head(w, 'D-DAY', '')
    ddBlock(w, ex0, fam === 'small' ? 34 : 44)
    if (fam !== 'small') for (const e of exams.slice(1, 4)) { w.addSpacer(6); const r = w.addStack(); t(r, e.name, F(11)); r.addSpacer(); t(r, dday(e.date), F(11), SOFT) }
    w.addSpacer(); progBlock(w, inner)
  } else if (KIND === 'today') {
    dayHead(w, today, day, 'TODAY')
    dayRows(w, day, fam === 'small' ? 4 : fam === 'medium' ? 5 : 6, fam === 'small' ? 11 : 12, toggle)
    if (fam === 'large' || fam === 'extraLarge') { w.addSpacer(12); dayHead(w, tmr, dayOf(tmr), 'TOMORROW'); dayRows(w, dayOf(tmr), 6, 12) }
    w.url = APP + '?go=detail.' + today
  } else if (KIND === 'score') {
    head(w, 'MOCK', last ? md(last.d) : '')
    if (!last) t(w, '모의고사 기록이 없어요', F(11), SOFT)
    else {
      const r = w.addStack(); r.bottomAlignContent(); t(r, last.tot != null ? String(last.tot) : '—', F(fam === 'small' ? 30 : 36, 't'), ACC); r.addSpacer(6); t(r, 'LC ' + (last.lc || '—') + ' · RC ' + (last.rc || '—'), F(10), SOFT)
      if (fam !== 'small') { w.addSpacer(10); spark(w, inner, fam === 'medium' ? 40 : 110) }
    }
    w.url = APP + '?go=mock'
  } else {
    // 기본: 소형 D-day + 끝낸 날 · 중형 이상 왼쪽 D-day · 끝낸 날 / 오른쪽 오늘 진도 (대형은 + 내일)
    if (fam === 'small') { ddBlock(w, ex0, 30); w.addSpacer(); t(w, items.length ? '오늘 ' + items.map((i) => i[0]).join(' · ') : '오늘은 쉬는 날', F(10), day && day.done ? SOFT : INK).minimumScaleFactor = 0.7; w.addSpacer(4); progBlock(w, inner) }
    else {
      const row = w.addStack(); row.topAlignContent()
      const lw = Math.floor(inner * (fam === 'extraLarge' ? 0.32 : 0.38)), L0 = col(row, lw)
      ddBlock(L0, ex0, fam === 'medium' ? 30 : 40)
      for (const e of exams.slice(1, fam === 'medium' ? 2 : 4)) { L0.addSpacer(6); const r = L0.addStack(); t(r, e.name, F(10)); r.addSpacer(); t(r, dday(e.date), F(10), SOFT) }
      L0.addSpacer(); progBlock(L0, lw)
      row.addSpacer(12); vrule(row, fam === 'medium' ? 110 : 300); row.addSpacer(12)
      const R0 = col(row, inner - lw - 25)
      dayHead(R0, today, day, 'TODAY'); dayRows(R0, day, fam === 'medium' ? 4 : 6, fam === 'medium' ? 11 : 12, toggle)
      if (fam !== 'medium') { R0.addSpacer(12); dayHead(R0, tmr, dayOf(tmr), 'TOMORROW'); dayRows(R0, dayOf(tmr), 6, 12) }
      R0.addSpacer()
    }
  }
  return done()

  function done() {
    if (config.runsInWidget) Script.setWidget(w)
    else if (fam === 'small') w.presentSmall(); else if (fam === 'large') w.presentLarge(); else w.presentMedium()
    Script.complete()
  }
}
