// EXAM_CORE — 일본어 진도 달력 위젯 본체 (Scriptable). 로더가 앱 주소에서 받아 실행: importModule(path)({ SRC, APP })
// Parameter: 비우면 기본 · 디데이 · 오늘 · 구간 (잠금 화면 · 한 줄 위젯도 같은 이름)
// 토큰 없음: widget.json 의 비공개 gist raw 주소(SRC)만 읽음 · 15분마다 새로 그리기 요청 (너무 잦은 동기화 X)
module.exports = async function ({ SRC, APP }) {
  const fam = config.widgetFamily || 'medium'
  const lock = fam.startsWith('accessory'), inline = fam === 'accessoryInline', circ = fam === 'accessoryCircular'
  const KIND = ({ '': 'base', '디데이': 'dday', '오늘': 'today', '구간': 'phase' })[String(args.widgetParameter || '').trim()] || 'base'
  const fm = FileManager.local(), cachePath = fm.joinPath(fm.documentsDirectory(), 'study-cal-widget-cache.json')

  // ── 데이터: 받아 오고, 안 되면 지난번 것 ──
  let D = null
  if (SRC) {
    try { const r = new Request(SRC + (SRC.includes('?') ? '&' : '?') + 't=' + Math.floor(Date.now() / 60000)); r.timeoutInterval = lock ? 5 : 10; D = await r.loadJSON(); if (D && D.v) fm.writeString(cachePath, JSON.stringify(D)) } catch (e) { D = null }
  }
  if (!D || !D.v) { try { if (fm.fileExists(cachePath)) D = JSON.parse(fm.readString(cachePath)) } catch (e) { D = null } }

  // ── 색 · 글씨 (늘 밝게 · 기본은 블루그레이) ──
  const TH = {
    basic: { bg: '#f5f6f8', ink: '#3d4a5e', soft: '#8794a8', rule: '#d9dee6', acc: '#5b6b86' },
    paper: { bg: '#fbfbf9', ink: '#3a4659', soft: '#8a93a2', rule: '#dedfdb', acc: '#4a5a78' },
    pencil: { bg: '#fcfcfa', ink: '#45484e', soft: '#8d9096', rule: '#d8d8d4', acc: '#5d6066' },
  }[(D && D.theme) || 'basic'] || { bg: '#f5f6f8', ink: '#3d4a5e', soft: '#8794a8', rule: '#d9dee6', acc: '#5b6b86' }
  const C = (h, a) => new Color(h, a == null ? 1 : a)
  const INK = lock ? Color.white() : C(TH.ink), SOFT = lock ? C('#ffffff', 0.7) : C(TH.soft), RULE = lock ? C('#ffffff', 0.35) : C(TH.rule), ACC = lock ? Color.white() : C(TH.acc)
  // 글꼴: 앱 설정의 위젯 글꼴(PostScript 이름) — iOS 에 설치돼 있어야 보이고, 없으면 시스템 글꼴
  const FN = (D && typeof D.font === 'string' && D.font) || ''
  const F = (s, w) => (FN ? new Font(FN, s) : w === 'b' ? Font.mediumSystemFont(s) : w === 't' ? Font.thinSystemFont(s) : Font.lightSystemFont(s))
  const LAB = (s) => (FN ? new Font(FN, s) : Font.mediumSystemFont(s))

  const w = new ListWidget()
  if (!lock) { w.backgroundColor = C(TH.bg); w.setPadding(14, 15, 14, 15) }
  w.url = APP + '?go=jp'
  w.refreshAfterDate = new Date(Date.now() + 15 * 60000)
  const t = (p, s, font, color, lines) => { const x = p.addText(String(s)); x.font = font; x.textColor = color || INK; x.lineLimit = lines || 1; return x }
  const cap = (p, s) => t(p, String(s).toUpperCase(), LAB(8), SOFT)

  // 크기 (pt): 줄 그림 폭에만 씀
  const sc = Device.screenSize(), sw = Math.min(sc.width, sc.height)
  const SZ = Device.isPad() ? (sw >= 1000 ? [170, 379, 795] : sw >= 820 ? [155, 342, 715] : [141, 305, 634]) : (sw >= 428 ? [170, 364, 364] : sw >= 390 ? [158, 338, 338] : [155, 329, 329])
  const inner = (({ small: SZ[0], medium: SZ[1], large: SZ[1], extraLarge: SZ[2] })[fam] || SZ[1]) - 30

  // ── 날짜 ──
  const pad2 = (n) => String(n).padStart(2, '0')
  const ymd = (d) => d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate())
  const now = new Date(), today = ymd(now)
  const dOf = (k) => { const [y, m, d] = k.split('-').map(Number); return new Date(y, m - 1, d) }
  const dday = (k) => { if (!k) return '—'; const n = Math.round((dOf(k) - dOf(today)) / 86400000); return n > 0 ? 'D-' + n : n === 0 ? 'D-DAY' : 'D+' + -n }
  const JWD = ['日', '月', '火', '水', '木', '金', '土']
  const md = (k) => +k.slice(5, 7) + '月' + +k.slice(8) + '日' // 날짜는 일본식
  const mdw = (k) => md(k) + '（' + JWD[dOf(k).getDay()] + '）'
  const tmr = (() => { const x = new Date(now); x.setDate(x.getDate() + 1); return ymd(x) })()

  // 가는 진행선 (그림)
  const lineImg = (r, wd) => { const c = new DrawContext(); c.size = new Size(wd, 3); c.opaque = false; c.respectScreenScale = true; c.setFillColor(RULE); c.fillRect(new Rect(0, 1, wd, 1)); c.setFillColor(ACC); c.fillRect(new Rect(0, 0.5, Math.max(0, Math.min(1, r || 0)) * wd, 2)); return c.getImage() }
  const pline = (p, r, wd) => { const im = p.addImage(lineImg(r, wd)); im.imageSize = new Size(wd, 3); return im }

  function done() {
    if (config.runsInWidget) Script.setWidget(w)
    else if (fam === 'small') w.presentSmall(); else if (fam === 'large') w.presentLarge(); else w.presentMedium()
    Script.complete()
  }

  if (!D || D.v !== 3) {
    t(w, '일본어 진도 달력', F(13, 'b')); w.addSpacer(4)
    t(w, !SRC ? '앱 › 설정 › 위젯에서 로더를 다시 복사해 주세요' : D ? '앱을 한 번 열어 동기화해 주세요 (일본어 위젯으로 바뀜)' : '아직 받은 데이터가 없어요 · 앱에서 동기화한 뒤 다시 열어 주세요', F(11), SOFT, 4)
    return done()
  }

  // ── 고르기 ──
  const dayOf = (k) => (D.days || []).find((d) => d.k === k)
  const day = dayOf(today), prog = D.prog || { done: 0, total: 0 }, goal = D.goal || null
  const PH = D.ph || [], cur = PH.find((p) => p.from <= today && today <= p.to) || PH.find((p) => p.from > today) || null
  const toggle = day && !day.x ? APP + '?done=' + today : APP + '?go=jp'
  const title = (d) => (!d ? '일정 없음' : d.x ? '쉬는 날' : d.tx)
  const cnt = day ? '단어 ' + day.wc + ' · 한자 ' + day.kc : ''
  // 오늘이 쉬는 날이면 다음 공부 날을 같이 보여 줌 (대형은 늘 내일)
  const nextD = (D.days || []).find((d) => d.k > today && !d.x)
  const second = (big) => { const d = !day || day.x ? nextD : big ? dayOf(tmr) : null; return d ? [d, d.k === tmr ? 'TOMORROW' : 'NEXT'] : null }

  // ── 잠금 화면 ──
  if (lock) {
    if (inline) {
      const s = KIND === 'today' ? (day && day.done ? '끝냄 · ' : '오늘 ') + title(day) : KIND === 'phase' ? (cur ? cur.n + ' ' + cur.done + '/' + cur.total : '일본어') : goal ? goal.name + ' ' + dday(goal.date) : '일본어'
      const it = w.addText(s.length > 28 ? s.slice(0, 27) + '…' : s); if (FN) it.font = F(12)
      return done()
    }
    if (circ) {
      w.addSpacer()
      const big = KIND === 'today' ? (day && day.done ? '끝' : day && !day.x ? String((day.st || []).length) : '쉼') : KIND === 'phase' ? (cur ? String(cur.done) : '—') : goal ? dday(goal.date).replace('D-', '') : '—'
      const sub = KIND === 'today' ? (day && day.done ? 'DONE' : 'TODAY') : KIND === 'phase' ? (cur ? '/ ' + cur.total : 'PHASE') : 'N5'
      const a = t(w, big, F(big.length > 3 ? 14 : 20, 't'), INK); a.centerAlignText(); a.minimumScaleFactor = 0.5
      const b = t(w, sub, LAB(7), SOFT); b.centerAlignText(); b.minimumScaleFactor = 0.6
      w.addSpacer()
      return done()
    }
    const rRow = (l, r) => { const s = w.addStack(); s.centerAlignContent(); t(s, l, F(11), INK).minimumScaleFactor = 0.8; s.addSpacer(); if (r) t(s, r, LAB(9), SOFT); w.addSpacer(1) }
    if (KIND === 'today') { rRow(title(day), day && day.done ? '끝냄' : day ? day.bk : ''); if (day && !day.x) rRow(day.dt, ''); w.url = toggle }
    else if (KIND === 'phase') { if (cur) { rRow(cur.n, cur.done + ' / ' + cur.total); rRow(cur.r, '') } if (cnt) rRow(cnt, '') } // 잠금 화면엔 끝낸 날 없음
    else { if (goal) rRow(goal.name, dday(goal.date)); rRow(title(day), day && day.done ? '끝냄' : day ? day.bk : ''); if (day && !day.x) rRow(day.dt, '') }
    return done()
  }

  // ── 홈 화면 조각 ──
  const head = (p, l, r) => { const h = p.addStack(); h.centerAlignContent(); cap(h, l); h.addSpacer(); if (r) t(h, r, LAB(8), SOFT); p.addSpacer(8) }
  const ddBlock = (p, size) => {
    if (!goal) { t(p, '목표 없음', F(12), SOFT); return }
    t(p, dday(goal.date), F(size, 't'), ACC).minimumScaleFactor = 0.6
    p.addSpacer(2)
    t(p, goal.name + '  ·  ' + md(goal.date), F(11, 'b'), INK).minimumScaleFactor = 0.8
  }
  const progBlock = (p, wd) => { const r = p.addStack(); t(r, '끝낸 날', F(10), SOFT); r.addSpacer(); t(r, prog.done + ' / ' + prog.total, F(10), SOFT); p.addSpacer(4); pline(p, prog.total ? prog.done / prog.total : 0, wd) }
  const dayHead = (p, k, d, label) => head(p, label, d ? (d.done ? mdw(k) + ' 끝냄' : d.x ? mdw(k) + ' 쉼' : mdw(k)) : mdw(k))
  // 그날 할 일: [교재] 제목 · 범위 · 순서 (n 줄까지)
  const dayBody = (p, d, n, fs, url) => {
    if (!d || d.x) { t(p, d ? '쉬는 날이에요' : '일정이 없어요', F(fs), SOFT); return }
    const r = p.addStack(); r.centerAlignContent(); r.spacing = 6; if (url) r.url = url
    if (d.bk) { const chip = r.addStack(); chip.size = new Size(fs * 2.6, fs + 3); chip.backgroundColor = C(TH.rule, 0.7); chip.cornerRadius = 1; chip.centerAlignContent(); t(chip, d.bk, LAB(fs - 3.5), SOFT).centerAlignText() }
    t(r, d.tx, F(fs + 1, 'b'), d.done ? SOFT : INK).minimumScaleFactor = 0.75
    r.addSpacer()
    p.addSpacer(2); t(p, d.dt, F(fs - 1), SOFT).minimumScaleFactor = 0.8
    const st = (d.st || []).slice(0, n)
    if (st.length) p.addSpacer(5)
    st.forEach((s) => { t(p, s, F(fs - 1), d.done ? SOFT : INK, 1).minimumScaleFactor = 0.75; p.addSpacer(2) })
    if ((d.st || []).length > n) t(p, '+ ' + (d.st.length - n), F(9), SOFT)
  }
  const col = (p, wd) => { const s = p.addStack(); s.layoutVertically(); if (wd) s.size = new Size(wd, 0); return s }
  const vrule = (p, h) => { const s = p.addStack(); s.size = new Size(0.6, h); s.backgroundColor = RULE }

  if (KIND === 'dday') {
    head(w, 'D-DAY', cur ? cur.n : '')
    ddBlock(w, fam === 'small' ? 34 : 44)
    if (fam !== 'small' && cnt) { w.addSpacer(6); t(w, '누적 ' + cnt, F(11), SOFT) }
    w.addSpacer(); progBlock(w, inner)
  } else if (KIND === 'today') {
    dayHead(w, today, day, 'TODAY')
    dayBody(w, day, fam === 'small' ? 2 : fam === 'medium' ? 3 : 5, fam === 'small' ? 11 : 12, toggle)
    const s2 = fam !== 'small' && second(fam === 'large' || fam === 'extraLarge'); if (s2) { w.addSpacer(12); dayHead(w, s2[0].k, s2[0], s2[1]); dayBody(w, s2[0], fam === 'medium' ? 1 : 4, 12) }
    w.addSpacer()
  } else if (KIND === 'phase') {
    head(w, 'JLPT N5', prog.done + ' / ' + prog.total)
    const n = fam === 'small' ? 3 : fam === 'medium' ? 4 : PH.length, i0 = n < PH.length ? Math.max(0, Math.min(PH.length - n, PH.indexOf(cur) - 1)) : 0
    for (const p of PH.slice(i0, i0 + n)) {
      const on = p === cur, r = w.addStack(); r.centerAlignContent()
      t(r, p.n, on ? F(11, 'b') : F(11), on ? ACC : p.to < today ? SOFT : INK).minimumScaleFactor = 0.8
      r.addSpacer(); t(r, fam === 'small' ? p.done + '/' + p.total : p.r + '   ' + p.done + ' / ' + p.total, F(9), SOFT)
      w.addSpacer(2); pline(w, p.total ? p.done / p.total : 0, inner); w.addSpacer(fam === 'large' ? 10 : 4)
    }
    if ((fam === 'large' || fam === 'extraLarge') && cnt) { w.addSpacer(); t(w, '누적 ' + cnt, F(10), SOFT) }
  } else {
    // 기본: 소형 D-day + 오늘 할 일 + 끝낸 날 · 중형 이상 왼쪽 D-day · 끝낸 날 / 오른쪽 오늘 (대형은 + 내일)
    if (fam === 'small') { ddBlock(w, 30); w.addSpacer(); t(w, (day && day.done ? '끝냄 · ' : '오늘 ') + title(day), F(10), day && day.done ? SOFT : INK).minimumScaleFactor = 0.7; w.addSpacer(4); progBlock(w, inner) }
    else {
      const row = w.addStack(); row.topAlignContent()
      const lw = Math.floor(inner * (fam === 'extraLarge' ? 0.32 : 0.38)), L0 = col(row, lw)
      ddBlock(L0, fam === 'medium' ? 30 : 40)
      if (cur) { L0.addSpacer(6); t(L0, cur.n, F(10), SOFT) }
      if (cnt && fam !== 'medium') { L0.addSpacer(2); t(L0, '누적 ' + cnt, F(10), SOFT) }
      L0.addSpacer(); progBlock(L0, lw)
      row.addSpacer(12); vrule(row, fam === 'medium' ? 110 : 300); row.addSpacer(12)
      const R0 = col(row, inner - lw - 25)
      dayHead(R0, today, day, 'TODAY'); dayBody(R0, day, fam === 'medium' ? 3 : 5, fam === 'medium' ? 11 : 12, toggle)
      const s2 = second(fam !== 'medium'); if (s2) { R0.addSpacer(fam === 'medium' ? 6 : 12); dayHead(R0, s2[0].k, s2[0], s2[1]); dayBody(R0, s2[0], fam === 'medium' ? 1 : 4, fam === 'medium' ? 11 : 12) }
      R0.addSpacer()
    }
  }
  return done()
}
