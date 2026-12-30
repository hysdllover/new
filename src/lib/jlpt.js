// 일본어(JLPT) 진도 달력 — 아티팩트 '일본어 진도 달력'에서 옮김 (순수 모듈, tests 에서도 씀)
// 2026.12.1 시작 · 12/15부터 하루 2시간 → 12/18부터 1시간 30분 · JLPT 한권으로 끝내기 N5 (남은 것 1시간 분량 1개 반씩) → 한권으로 끝내기 N4 → 2027.7.4 JLPT N4
export const JP_SRC = 'N5 남은 것(원래 하루 분량 1개씩) → N4 1회독: 문자 · 어휘 → 문법(하루 5개) → 독해 → 청해 → N4 2회독(어휘 · 문법 + 독해 · 청해 실전) → 모의고사 · 약점 보강 → 7/4 시험 · 합격선 총점 90/180, 언어지식·독해 38/120, 청해 19/60'
export const JP_BOOKS = [['h', '한권', 'JLPT 한권으로 끝내기 N5'], ['n', 'N4', 'JLPT 한권으로 끝내기 N4'], ['q', '퀴즈', '교재 없이 Claude와 푸는 퀴즈']]
export const JP_FOOT = [
  ['하루 1시간 안팎', 'N5는 원래 하루 분량 1개 · N4는 75분: 어제 복습 10분 → 진도 35~40분 → 확인문제 15~20분 → 정리 · Claude 10분'],
  ['문법 날', '어제 문법 예문 다시 읽기 → 핵심문법 5개 → 확인문제 → 문장 3개 만들어 첨삭'],
  ['독해 · 청해 날', '예제 → 확인문제 → 해설집 채점 → 근거 문장 찾기 · 듣기는 MP3 → 스크립트 → 쉐도잉'],
  ['모의고사', 'N4는 한 번에 115분 (문자·어휘 25 · 문법·독해 55 · 청해 35), 채점은 다음 날'],
]
export const JP_PH = [null, { n: '가나 · 발음' }, { n: '한권 N5 어휘' }, { n: '한권 N5 문법' }, { n: 'N5 독해' }, { n: 'N5 청해' }, { n: 'N5 마무리' }, { n: 'N4 문자 · 어휘' }, { n: 'N4 문법' }, { n: 'N4 독해' }, { n: 'N4 청해' }, { n: 'N4 2 · 3회독' }, { n: 'N4 실전' }] // 기간(r)은 아래에서 날짜로 채움
export const JP_EXAM = { k: '2027-07-04', name: 'JLPT N4' } // 7월 첫째 일요일 (예정 — 접수 · 시험 시간은 공식 공고로 확인)
// 날짜|구간|유형(s 공부 · r 복습 · m 모의 · x 휴식)|제목|세부|할 일 종류
const RAW = `12-01|1|s|가타카나 ①|1~5단계 27자|k
12-02|1|s|가타카나 ②|ア ク ケ サ タ テ マ ム ラ ワ|k
12-03|1|s|가타카나 ③|シ ツ ソ ン ス ヌ ネ チ ヲ|k
12-04|1|s|탁음·반탁음|ガ ザ ダ バ パ|p
12-05|1|s|요음·촉음·장음|외래어 읽기|p
12-06|1|s|발음 규칙|ン · 악센트와 억양|p
12-07|2|s|0교시 문자|p.12–13 · 요음·촉음·장음 마무리|h0
12-08|2|s|0교시 기초 문법|p.14–20 · 4품사 정리|h0
12-09|2|s|もんだい1 ①|한자읽기 p.22–31|hv
12-10|0|x|쉼|토익 시험 주간|x
12-11|0|x|쉼|토익 시험 주간|x
12-12|0|x|쉼|토익 시험 주간|x
12-13|2|s|もんだい1 ②|한자읽기 p.32–41|hv
12-14|2|s|もんだい1 ③|한자읽기 p.42–53 · 확인문제|hq
12-15|2|r|もんだい1 복습|스피드체크북|hs
12-16|2|s|もんだい2 ①|표기 p.54–63|hv
12-17|2|s|もんだい2 ②|표기 p.64–72|hv
12-18|2|s|もんだい2 ③|표기 p.73–81 · 확인문제|hq
12-19|2|s|もんだい3 ①|문맥구성 p.82–91|hv
12-20|2|s|もんだい3 ②|문맥구성 p.92–101|hv
12-21|2|s|もんだい3 ③|문맥구성 p.102–111 · 확인문제|hq
12-22|2|r|주간 복습|もんだい1–3 오답|hw
12-23|2|s|もんだい4 ①|유의표현 p.112–121|hv
12-24|2|s|もんだい4 ②|유의표현 p.122–130|hv
12-25|2|s|もんだい4 ③|유의표현 p.131–138 · 확인문제|hq
12-26|2|r|1장 오답|1장 확인문제 오답 정리|hw2
12-27|2|r|1장 총복습|스피드체크북 문자·어휘|hs
12-28|2|s|2장 명사·동사|예상어휘 p.140~|hv
12-29|2|s|2장 형용사 외|형용사·부사·외래어·인사말·접미어 (~p.162)|hv
12-30|2|s|2장 확인문제|예상어휘 확인문제 p.163–182|hq
12-31|2|r|12월 총복습|오답 재풀이|hw2
01-01|3|s|문법 유형|문제 유형 공략하기 · p.184–188|ht
01-02|3|s|문법 1–5|핵심문법 1~5번|hg
01-03|3|s|문법 6–10|핵심문법 6~10번|hg
01-04|3|s|문법 11–15|핵심문법 11~15번|hg
01-05|3|s|문법 16–20|핵심문법 16~20번|hg
01-06|3|s|문법 21–25|핵심문법 21~25번|hg
01-07|3|s|문법 26–30|핵심문법 26~30번|hg
01-08|3|r|주간 복습|문법 1–30 확인문제 오답|hgo
01-09|3|s|문법 31–35|핵심문법 31~35번|hg
01-10|3|s|문법 36–40|핵심문법 36~40번|hg
01-11|3|s|문법 41–45|핵심문법 41~45번|hg
01-12|3|s|문법 46–50|핵심문법 46~50번|hg
01-13|3|s|문법 51–55|핵심문법 51~55번|hg
01-14|3|s|문법 56–60|핵심문법 56~60번|hg
01-15|3|r|주간 복습|문법 31–60 확인문제 오답|hgo
01-16|3|s|문법 61–65|핵심문법 61~65번|hg
01-17|3|s|문법 66–70|핵심문법 66~70번|hg
01-18|3|s|문법 71–75|핵심문법 71~75번|hg
01-19|3|s|문법 76–80|핵심문법 76~80번|hg
01-20|3|s|문법 81–85|핵심문법 81~85번|hg
01-21|3|s|문법 86–90|핵심문법 86~90번|hg
01-22|3|r|주간 복습|문법 61–90 확인문제 오답|hgo
01-23|3|s|문법 91–95|핵심문법 91~95번|hg
01-24|3|s|문법 96–100|핵심문법 96~100번|hg
01-25|3|r|문법 총복습|확인문제 오답 재풀이|hgo
01-26|3|m|문법 모의 15문제|핵심문법 1~100 범위|m15
01-27|4|s|독해 ①|요령 · もんだい4 내용 이해(단문) · p.297|hr
01-28|4|s|독해 ②|もんだい4 단문 확인문제|hr
01-29|4|s|독해 ③|もんだい5 내용 이해(중문)|hr
01-30|4|s|독해 ④|もんだい5 중문 확인문제|hr
01-31|4|r|주간 복습|독해 오답 · 단어|wk
02-01|4|s|독해 ⑤|もんだい6 정보 검색|hr
02-02|4|s|독해 ⑥|もんだい6 확인문제|hr
02-03|4|r|독해 오답|독해 확인문제 오답 정리|hw2
02-04|5|s|청해 ①|요령 · 틀리기 쉬운 음 · p.356|hl
02-05|5|s|청해 ②|もんだい1 과제 이해 · p.364|hl
02-06|5|s|청해 ③|もんだい1 확인문제|hl
02-07|5|r|주간 복습|청해 스크립트 따라 말하기 · 단어|wk
02-08|5|s|청해 ④|もんだい2 포인트 이해|hl
02-09|5|s|청해 ⑤|もんだい3 발화 표현|hl
02-10|5|s|청해 ⑥|もんだい4 즉시 응답|hl
02-11|5|r|청해 오답|청해 확인문제 오답 · 다시 듣기|hw2
02-12|6|r|체크북 ①|별책 2 스피드 체크북 문자·어휘|hc
02-13|6|r|체크북 ②|별책 2 스피드 체크북 문법|hc
02-14|6|r|주간 복습|오답 노트 · 단어|wk
02-15|6|m|모의 1회 ①|문자·어휘 · 문법·독해 60분 · p.417|hm1
02-16|6|m|모의 1회 ②|청해 30분 · 채점|hm2
02-17|6|r|모의 1회 오답|해설집 · 오답 정리|ho
02-18|6|m|모의 2회 ①|문자·어휘 · 문법·독해 60분 · p.459|hm1
02-19|6|m|모의 2회 ②|청해 30분 · 채점|hm2
02-20|6|r|모의 2회 오답|해설집 · 오답 정리|ho
02-21|6|r|N5 마무리|오답 · N4 계획|end`
const pad = (n) => String(n).padStart(2, '0')
// 날짜는 일본식: 12月13日（日）
export const JWD = ['日', '月', '火', '水', '木', '金', '土']
export const jpDate = (k, wd = false) => `${+k.slice(5, 7)}月${+k.slice(8)}日` + (wd ? `（${JWD[new Date(+k.slice(0, 4), +k.slice(5, 7) - 1, +k.slice(8)).getDay()]}）` : '')
export const JP_SPLIT = '2026-12-13'
// 12/13 분량만 이틀(12/13 · 12/14)로 나눠 했음
export const JP_HALVED = new Set(['2026-12-13'])
// 12/15부터 하루 2시간: N5 남은 것은 원래 하루(1시간) 분량을 두 개씩 묶고, 끝나면 N4 → 2027.7.4 시험
export const JP_TWO = '2026-12-15'
// 못 한 날: 그날 분량은 다음 날로 밀고, 뒤 계획은 N4 2 · 3회독 날 수로 흡수 (시험 날 그대로)
export const JP_MISSED = new Set(['2026-12-17', '2026-12-19', '2026-12-22', '2026-12-25', '2026-12-26', '2026-12-27'])
// 진도 대신 다른 걸 한 날 (진도는 다음 날로): 12/23 문맥구성 ① 오답노트 · 12/24 ② 後半 덜 끝냄
export const JP_INSTEAD = { '2026-12-23': { ph: 2, t: 'r', tx: 'もんだい3 ① 오답노트', dt: '문맥구성 ① 틀린 문제 오답노트', kd: 'note' }, '2026-12-24': { ph: 2, t: 's', tx: 'もんだい3 ② 後半 하다 멈춤', dt: '문맥구성 ② 後半 — 남은 건 12/28에 마저', kd: 'part' } }
// 실제로 한 만큼 (날짜 → 원래 하루 분량 몇 개): 12/18 もんだい2 ③ · 12/20 もんだい3 ① → 12/21부터 もんだい3 ②
// 하루에 반만 하는 과 (반씩 따로 하루): もんだい3 (문맥구성)
export const JP_HALF_DAY = /^もんだい3 /
export const JP_ACT = [['2026-12-18', 1], ['2026-12-20', 1]]
// 12/18부터 하루 1시간 30분: N5 남은 것은 원래 하루 분량 1개 반씩 (반 나눈 것 셋), N4는 90분 · 문법 하루 5개
export const JP_LIGHT = '2026-12-18'
// 12/19부터 더 줄임: N5 남은 것은 원래 하루 분량 1개씩 (반 나눈 것 둘, 약 1시간), N4는 75분
export const JP_LIGHT2 = '2026-12-19'
const kOf = (md) => { const [m, d] = md.split('-').map(Number); return `${m === 12 ? 2026 : 2027}-${pad(m)}-${pad(d)}` }
const nextK = (k) => { const d = new Date(+k.slice(0, 4), +k.slice(5, 7) - 1, +k.slice(8) + 1); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}` }
const LIST = ' · '
// 하루 → 두 날: 쪽 범위 · 핵심문법 번호 · 항목 목록을 반으로, 나눌 수 없으면 할 일 순서를 반씩 (sp · cut)
const DT_KINDS = new Set(['hv', 'hq', 'hr', 'hl', 'hc', 'h0', 'hg', 'ht']) // 할 일에 범위(dt)가 들어가는 종류
function halves(o) {
  const H = ['前半', '後半'], two = (f) => [0, 1].map(f), byStep = (cut) => two((i) => ({ ...o, tx: `${o.tx} ${H[i]}`, sp: i + 1, cut }))
  if (o.kd === 'hm1') return two((i) => ({ ...o, tx: `${o.tx} ${H[i]}`, dt: i ? '문법·독해 40분' : '문자·어휘 20분 · ' + o.dt.split(LIST).pop(), mk: i + 1 }))
  if (o.kd === 'hm2') return byStep(1).map((x, i) => ({ ...x, dt: o.dt.split(LIST)[i] || o.dt }))
  if (!DT_KINDS.has(o.kd)) return byStep()
  if (o.kd === 'hq' && o.dt.endsWith(' · 확인문제')) { // 쪽을 반씩, 확인문제는 뒤쪽 반에 (한쪽에 몰리지 않게)
    const base = o.dt.slice(0, -' · 확인문제'.length), q = base.match(/p\.(\d+)–(\d+)/)
    if (q) { const a = +q[1], b = +q[2], m = a + Math.floor((b - a) / 2); return [{ ...o, kd: 'hv', tx: o.tx + ' 前半', dt: base.replace(q[0], `p.${a}–${m}`), half: 1 }, { ...o, tx: o.tx + ' 後半', dt: base.replace(q[0], `p.${m + 1}–${b}`) + ' · 확인문제', half: 1 }] }
    return [{ ...o, kd: 'hv', dt: base, half: 1 }, { ...o, tx: o.tx + ' 확인문제', dt: base + ' 확인문제', half: 1 }]
  }
  const g = o.dt.match(/(\d+)~(\d+)번/)
  if (g) { const a = +g[1], b = +g[2], m = a + Math.ceil((b - a + 1) / 2) - 1; return [[a, m], [m + 1, b]].map(([x, y]) => ({ ...o, tx: `문법 ${x}–${y}`, dt: o.dt.replace(g[0], `${x}~${y}번`) })) }
  const pg = o.dt.match(/p\.(\d+)–(\d+)/)
  if (pg) { const a = +pg[1], b = +pg[2], m = a + Math.floor((b - a) / 2); return [[a, m], [m + 1, b]].map(([x, y], i) => ({ ...o, tx: `${o.tx} ${H[i]}`, dt: o.dt.replace(pg[0], `p.${x}–${y}`), half: 1 })) }
  const tail = (o.dt.match(/\s*\(.*\)$/) || [''])[0], body = o.dt.slice(0, o.dt.length - tail.length)
  let L = body.split(LIST), page = ''
  if (L.length > 1 && /^p\.\d+$/.test(L[L.length - 1])) page = LIST + L.pop() // 'p.297' 같은 시작 쪽은 두 날 모두에
  if (L.length > 1) { const m = Math.ceil(L.length / 2); return [L.slice(0, m).join(LIST), L.slice(m).join(LIST)].map((dt, i) => ({ ...o, tx: `${o.tx} ${H[i]}`, dt: dt + page + (i ? tail : ''), half: 1 })) }
  const D = body.match(/^(.*\s)?(\S+·\S+)$/) // '스피드 체크북 문자·어휘' · '형용사·부사·외래어·인사말·접미어'
  if (D) { const it = D[2].split('·'), m = Math.ceil(it.length / 2); return [it.slice(0, m), it.slice(m)].map((x, i) => ({ ...o, tx: `${o.tx} ${H[i]}`, dt: (D[1] || '') + x.join('·') + page + (i ? tail : ''), half: 1 })) }
  const T = o.tx.match(/^(\S+ )?(\S+)·(\S+)$/) // '2장 명사·동사'
  if (T) return [T[2], T[3]].map((x) => ({ ...o, tx: (T[1] || '') + x, dt: `${o.dt} · ${x}`, half: 1 }))
  return byStep()
}

// ── N4: 하루 75분 한 덩어리씩 (교재는 JLPT 한권으로 끝내기 N4, 순서는 시험 문제 유형 기준) ──
const n4 = (ph, t, tx, dt, kd) => ({ ph, t, tx, dt, kd, b: 'n' })
// 1회독 (주간 복습 없음)
function n4First() {
  const U = []
  const V = [['もんだい1 한자읽기', 4], ['もんだい2 표기', 4], ['もんだい3 문맥규정', 5], ['もんだい4 유의표현', 4], ['もんだい5 용법', 4]]
  for (const [n, c] of V) for (let i = 1; i <= c; i++) U.push(n4(7, 's', `${n.split(' ')[0]} ${'①②③④⑤'[i - 1]}`, `${n.split(' ')[1]} ${i}/${c}`, 'n4v'))
  for (const [n, c] of [['명사', 3], ['동사', 3], ['い · な형용사', 2], ['부사 · 접속사', 2], ['가타카나어 · 기타', 1]]) for (let i = 1; i <= c; i++) U.push(n4(7, 's', `예상어휘 ${n}${c > 1 ? ' ' + '①②③'[i - 1] : ''}`, `예상어휘 ${n} ${i}/${c}`, 'n4w'))
  U.push(n4(7, 'r', '문자 · 어휘 총복습', '1장 확인문제 오답 · 단어장', 'n4wk'))
  U.push(n4(8, 's', '문법 유형 ①', 'もんだい1 문법형식 판단 · もんだい2 문장 만들기(★)', 'n4gt'), n4(8, 's', '문법 유형 ②', 'もんだい3 글의 문법', 'n4gt'))
  for (let a = 1; a <= 120; a += 5) U.push(n4(8, 's', `N4 문법 ${a}–${a + 4}`, `핵심문법 ${a}~${a + 4}번`, 'n4g'))
  U.push(n4(8, 'r', '문법 총복습', '핵심문법 1~120번 확인문제 오답', 'n4wk'))
  for (const [n, c] of [['もんだい4 내용 이해(단문)', 3], ['もんだい5 내용 이해(중문)', 3], ['もんだい6 정보 검색', 2]]) for (let i = 1; i <= c; i++) U.push(n4(9, 's', `독해 ${n.split(' ')[0]} ${'①②③'[i - 1]}`, `${n} ${i}/${c}`, 'n4r'))
  U.push(n4(9, 'r', '독해 오답', '독해 확인문제 오답 · 근거 문장', 'n4wk'))
  U.push(n4(10, 's', '청해 요령', '청해 요령 · 틀리기 쉬운 음', 'n4l'))
  for (const [n, c] of [['もんだい1 과제 이해', 3], ['もんだい2 포인트 이해', 3], ['もんだい3 발화 표현', 2], ['もんだい4 즉시 응답', 2]]) for (let i = 1; i <= c; i++) U.push(n4(10, 's', `청해 ${n.split(' ')[0]} ${'①②③'[i - 1]}`, `${n} ${i}/${c}`, 'n4l'))
  U.push(n4(10, 'r', '청해 오답', '청해 확인문제 오답 · 다시 듣기', 'n4wk'))
  const out = []
  U.forEach((u) => out.push(u)) // 주간 복습 없음
  return out
}
// 2회독: 어휘 · 문법 다시 + 독해 · 청해 실전 한 덩어리씩 (남는 날만큼 돌림)
const N4_RE = [
  ['어휘 2회독 ①', 'もんだい1 한자읽기 · もんだい2 표기 틀린 단어', '독해 もんだい4 단문 2지문'],
  ['어휘 2회독 ②', 'もんだい3 문맥규정 틀린 단어', '청해 もんだい1 과제 이해 다시 듣기'],
  ['어휘 2회독 ③', 'もんだい4 유의표현 · もんだい5 용법 틀린 단어', '독해 もんだい5 중문 1지문'],
  ['어휘 2회독 ④', '예상어휘 명사 · 동사', '청해 もんだい2 포인트 이해'],
  ['어휘 2회독 ⑤', '예상어휘 형용사 · 부사 · 가타카나어', '독해 もんだい6 정보 검색'],
  ['문법 2회독 ①', '핵심문법 1~30번', '청해 もんだい3 · 4 발화 표현 · 즉시 응답'],
  ['문법 2회독 ②', '핵심문법 31~60번', '문법 もんだい2 문장 만들기(★) 10문제'],
  ['문법 2회독 ③', '핵심문법 61~90번', '독해 もんだい4 · 5 한 지문씩'],
  ['문법 2회독 ④', '핵심문법 91~120번', '청해 もんだい1 · 2 다시 듣기'],
  ['문법 2회독 ⑤', '헷갈리는 문법 비교 정리', '문법 もんだい3 글의 문법'],
]
function n4Re(n) {
  const out = []; let i = 0, c = 0
  while (out.length < n) {
    const round = Math.floor(i / N4_RE.length)
    if (round < 2) { const [tx, a, b2] = N4_RE[i % N4_RE.length]; out.push({ ...n4(11, 's', round ? tx.replace('2회독', '3회독') : tx, `${a} / ${b2}`, 'n4rv'), pa: a, pb: b2 }) }
    else { const j = i - 2 * N4_RE.length, a = ['문자 · 어휘 실전 1세트 (もんだい1~5)', '문법 실전 1세트 (もんだい1~3)'][j % 2], b2 = ['독해 실전 2지문 (もんだい4~6)', '청해 실전 1세트 (もんだい1~4)'][Math.floor(j / 2) % 2]; out.push({ ...n4(12, 's', `실전 연습 ${'①②③④⑤⑥⑦⑧⑨⑩⑪⑫⑬⑭⑮⑯⑰⑱⑲⑳'[j] || j + 1}`, `${a} / ${b2}`, 'n4rv'), pa: 'Claude에게 N4 ' + a + ' 요청 → 풀고 채점', pb: b2.startsWith('청해') ? '한권 N4 청해 MP3 · 모의고사 청해 중 한 세트 다시 듣기' : 'Claude에게 N4 ' + b2 + ' 요청 → 풀고 근거 찾기' }) }
    i++; c++
  }
  return out
}
// 마지막: 모의고사 주 (월 2회독 · 화 모의고사 · 수 채점 · 오답 · 목 · 금 약점 보강 · 토 · 일 2회독 — 주말엔 모의고사 없음, 평소 분량)
// + 마지막 주 (6/28 월 ~ 7/3 · 7/4 시험). 앞에 남는 날은 2 · 3회독으로 채움
const N4_MOCKS = ['한권 N4 실전모의테스트 1회', '한권 N4 실전모의테스트 2회', '공식 문제집 1회', '공식 문제집 2회', '한권 N4 실전모의테스트 1회 (다시)']
function n4Tail(start) {
  const fin = addDaysK(JP_EXAM.k, -6), D = diffD(start, fin) // 마지막 주 전까지 남은 날
  if (D < 0) throw new Error('N4 계획이 시험 날까지 안 맞아요')
  const W = Math.min(N4_MOCKS.length, Math.floor(D / 7)), pre = D - 7 * W
  const re = n4Re(pre + W * 3), out = re.slice(0, pre).filter(Boolean), rv = re.slice(pre).filter((x) => x.kd === 'n4rv')
  while (out.length < pre) out.push(rv.shift())
  for (let w = 0; w < W; w++) {
    const m = N4_MOCKS[w], r1 = rv.shift() || n4(12, 's', '단어 · 문법 복습', '단어장 · 문법 정리 노트 / 청해 한 파트', 'n4fix2'), r2 = rv.shift() || n4(12, 's', '단어 · 문법 복습', '단어장 · 문법 정리 노트 / 청해 한 파트', 'n4fix2')
    out.push({ ...r1, ph: 12 }, n4(12, 'm', '모의고사', m, 'n4m'), n4(12, 'r', '모의 채점 · 오답', m, 'n4mo'), n4(12, 's', '약점 보강 ①', `${m}에서 약했던 영역`, 'n4fix'), n4(12, 's', '약점 보강 ②', '단어 · 문법 총복습 + 청해 한 파트', 'n4fix2'), { ...r2, ph: 12 }, { ...(rv.shift() || n4(12, 's', '단어 · 문법 복습', '단어장 · 문법 정리 노트 / 청해 한 파트', 'n4fix2')), ph: 12 })
  }
  out.push(n4(12, 'r', '단어 총정리 ①', '1장 예상어휘 · 단어장 전체', 'n4end'), n4(12, 'r', '단어 총정리 ②', '틀린 단어만 다시', 'n4end'), n4(12, 'r', '문법 총정리', '핵심문법 정리 노트 · 비슷한 문법 비교', 'n4end'), n4(12, 'r', '청해 총정리', '모의고사 청해 다시 듣기', 'n4end'), n4(12, 'r', '가볍게 한 바퀴', '오답 노트 · 단어 · 문법 훑기', 'n4end'))
  out.push(n4(12, 'r', '시험 전날', '가볍게 훑기 · 준비물', 'n4eve'), n4(12, 'e', 'JLPT N4 시험', '시간 · 장소는 수험표 확인', 'n4exam'))
  return out
}
const addDaysK = (k, n) => { const d = new Date(+k.slice(0, 4), +k.slice(5, 7) - 1, +k.slice(8) + n); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}` }

// 날마다: { k, ph, t, tx, dt, kd, w(단어 수), kj(한자 수), wc · kc(누적), ok(원래 날짜), half · sp(반으로 나눈 날), parts(두 개 묶은 날), b('n' = N4 교재) }
const diffD = (a, b) => Math.round((new Date(b) - new Date(a)) / 864e5)
const buildJp = (MISS) => {
  let wc = 0, kc = 0
  const out = [], push = (x, k) => {
    const sub = x.parts || [x]
    const hf = (y) => y.half || y.sp || y.hi !== undefined
    const w = sub.reduce((n, y) => n + (y.b ? (y.t === 's' ? 15 : 0) : y.t === 's' && y.ph >= 3 ? (hf(y) ? 5 : 10) : 0), 0)
    const kj = sub.reduce((n, y) => n + (y.b ? (y.t === 's' ? 2 : 0) : y.t === 's' && y.ph >= 3 && y.ok <= '2027-01-31' ? (hf(y) ? ((y.hi ?? (y.tx.endsWith('後半') ? 1 : 0)) ? 1 : 2) : 3) : 0), 0)
    wc += w; kc += kj; out.push({ ...x, k, w, kj, wc, kc })
  }
  const rest = []
  for (const l of RAW.split('\n')) {
    const [md, ph, t, tx, dt, kd] = l.split('|'), ok = kOf(md), o = { ph: +ph, t, tx, dt, kd, ok }
    if (JP_HALVED.has(ok)) halves(o).forEach((x, i) => push(x, i ? nextK(ok) : ok))
    else if (ok < JP_SPLIT) push(o, ok)
    else if (o.tx !== '주간 복습') rest.push(o) // 주간 복습은 뺌 (12/22~)
  }
  // N5 남은 것: 원래 하루 분량 두 개씩 (모의 1부 · 2부는 같은 날)
  let k = JP_TWO, i = 0
  const day = (P) => ({ ph: P[0].ph, t: P.some((x) => x.t === 'm') ? 'm' : P.some((x) => x.t === 's') ? 's' : 'r', tx: P.map((x) => x.tx).join(' · '), dt: P.map((x) => x.dt).join(' / '), kd: 'pair', ok: P[0].ok, parts: P })
  const skip = () => { for (;;) { if (MISS.has(k)) push({ ph: 0, t: 'x', tx: '못 함', dt: '이 날 분량은 다음 날로', kd: 'miss' }, k); else if (JP_INSTEAD[k]) push({ ...JP_INSTEAD[k] }, k); else break; k = nextK(k) } }
  for (; i < rest.length && (skip(), k < JP_LIGHT);) {
    const a = rest[i], b = rest[i + 1]
    if (b && !(b.kd === 'hm1' && a.kd !== 'hm1')) { push({ ph: a.ph, t: [a.t, b.t].includes('m') ? 'm' : [a.t, b.t].includes('s') ? 's' : 'r', tx: `${a.tx} · ${b.tx}`, dt: `${a.dt} / ${b.dt}`, kd: 'pair', ok: a.ok, parts: [a, b] }, k); i += 2 }
    else { push(a, k); i++ }
    k = nextK(k)
  }
  // 12/18부터: 원래 하루 분량을 반씩 나눠 하루 반 개 셋 (= 1시간 30분), 같은 날 같은 과 두 반은 다시 하나로 · 모의 1 · 2부는 그날만
  const H = []
  // 실제로 한 날 (JP_ACT): 하루 1개 또는 반 개, 남은 반은 다음 날 앞에
  let carry = null
  for (const [d, amt] of JP_ACT) { skip(); if (k !== d || i >= rest.length) continue; if (amt === 1) push(rest[i++], k); else { const u = rest[i++], hs = halves(u); push({ ...hs[0], hi: 0 }, k); carry = { u, h: { ...hs[1], hi: 1 }, w: 1 } } k = nextK(k) }
  if (carry) H.push(carry)
  const pgs = (u) => { const m = u.dt.match(/p\.(\d+)–(\d+)/); return m ? +m[2] - +m[1] + 1 : 0 }
  // 12쪽 넘는 과는 반씩 따로 하루 (한 날에 몰리지 않게)
  for (const u of rest.slice(i)) if (u.kd === 'hm1' || u.kd === 'hm2') H.push({ u, w: 3 }); else halves(u).forEach((h, j) => H.push({ u, h: { ...h, hi: j }, w: pgs(u) > 12 || JP_HALF_DAY.test(u.tx) ? 2 : 1 }))
  let cur = [], cw = 0
  const flush = () => {
    if (!cur.length) return
    const P = []; for (const x of cur) { const prev = P.at(-1); if (prev && x.h && prev.src === x.u && prev.hi === 0) P[P.length - 1] = { ...x.u, src: x.u }; else P.push(x.h ? { ...x.h, src: x.u } : x.u) }
    skip(); push(P.length > 1 ? day(P) : P[0], k); k = nextK(k); cur = []; cw = 0
  }
  for (let j = 0; j < H.length; j++) {
    const x = H[j]
    if (x.u.kd === 'hm1') { flush(); cur = [x, H[j + 1]]; j++; flush(); continue }
    cur.push(x); cw += x.w; if (cw >= (k < JP_LIGHT2 ? 3 : 2)) flush()
  }
  flush()
  // N4: 1회독 → 2회독(남는 날 채움) → 모의 · 마지막 주, 시험 날에 꼭 맞게
  const first = n4First()
  for (const x of [...first, ...n4Tail(addDaysK(k, first.length))]) { push(x, k); k = nextK(k) }
  return out
}
export const JP_DAYS = buildJp(JP_MISSED)
// 구간마다 첫날〜끝날 ('12月7日〜12月31日')
const phR = (days) => JP_PH.map((p, ph) => { if (!p) return p; const ds = days.filter((e) => e.ph === ph).map((e) => e.k); return { ...p, r: ds.length ? `${jpDate(ds[0])}〜${jpDate(ds[ds.length - 1])}` : '' } })
JP_PH.splice(0, JP_PH.length, ...phR(JP_DAYS))
// 체크 반영 (JP_AUTO 부터): 지난 날에 끝냄 체크가 없으면 못 한 날로 보고 그 분량부터 다음 날로 — 체크하면 다시 원래대로
export const JP_AUTO = '2026-12-28'
const memo = new Map()
export function jpPlan(done, t0) {
  const key = t0 + '|' + Object.keys(done).filter((id) => id.startsWith('jp:') && id.slice(3) >= JP_AUTO && id.slice(3) < t0).sort().join()
  if (memo.has(key)) return memo.get(key)
  const M = new Set(JP_MISSED)
  let days = JP_DAYS
  for (let k = JP_AUTO; k < t0; k = nextK(k)) {
    const e = days.find((x) => x.k === k)
    if (e && e.t !== 'x' && e.t !== 'e' && !done['jp:' + k]) { M.add(k); days = buildJp(M) }
  }
  const miss = new Set([...M].filter((k) => !JP_MISSED.has(k)))
  if (miss.size) days = days.map((e) => (miss.has(e.k) ? { ...e, auto: 1, tx: '못 함 (체크 없음)', dt: '끝냄 체크가 없어서 이 날 분량은 다음 날로 — 했으면 체크하면 원래대로' } : e))
  const r = { days, ph: phR(days), miss: [...miss] }
  if (memo.size > 20) memo.clear()
  memo.set(key, r); return r
}
export const JP_HEAD = `2026年12月1日〜2027年${jpDate(JP_EXAM.k)} JLPT N4 · 12月19日부터 하루 1시간 안팎 · 한권으로 끝내기 N5 남은 것 → N4 (문자·어휘 → 문법 → 독해 → 청해 → 2회독 → 모의고사)`
export const jpStudyDays = (days = JP_DAYS) => days.filter((e) => e.t !== 'x' && e.t !== 'e')

// 교재 표시: 한권 · 퀴즈 (가나 · 발음 주간과 Claude 퀴즈 날은 '퀴즈')
export function jpBook(e) {
  if (e.t === 'x') return ''
  if (e.parts) return jpBook(e.parts[0])
  if (e.b) return e.b
  if (e.ph === 1 || ['wk', 'm15'].includes(e.kd)) return 'q'
  return 'h'
}
export const jpMeta = (e) => [e.w && `단어 ${e.w}`, e.kj && `한자 ${e.kj}`].filter(Boolean).join(' · ')

// 그날 할 일 (순서대로)
export function jpSteps(e) {
  if (e.parts) return e.parts.flatMap((p) => jpSteps(p).map((x, i) => (i ? x : `${p.tx} — ${x}`)))
  if (e.b) return n4Steps(e)
  const W = e.w ? `한권 단어 ${e.w}개${e.kj ? ` + 한자 ${e.kj}개` : ''}` : '단어 복습'
  const S = {
    k: [`Claude와 가타카나 학습: ${e.dt}`, '히라가나 가타카나 암기표로 오늘 글자 3번씩 쓰기', '헷갈리는 글자 짝(シ · ツ / ソ · ン) 다시 보기'],
    p: [`${e.dt} 규칙 읽기 (한권 0교시 p.12–13 참고)`, '예시 단어 소리 내어 읽기', 'Claude와 읽기 퀴즈 5문제'],
    wk: ['Claude에게 "오답" 요청 → 이번 주 틀린 문제 다시 풀기', '이번 주 단어 · 한자 퀴즈', `한권 이번 주 범위 훑기 → ${W}`],
    m15: ['Claude에게 "모의고사" 요청 (15문제, 핵심문법 범위)', '채점 후 "오답"으로 틀린 문제 해설 듣기', '틀린 문법은 한권 핵심문법 해당 번호 다시 읽기'],
    hg: [`한권 3장 「핵심문법」(p.189~) ${e.dt} 읽기`, '예문 소리 내어 읽고, 처음 보는 문법만 표시', '해당 확인문제 풀고 별책 해설집으로 채점', `Claude: 표시한 문법으로 문장 1개 만들어 첨삭 → ${W}`],
    hgo: ['한권 문법 확인문제 중 틀린 것 다시 풀기', 'Claude에게 "오답" 요청', '이번 주 단어 퀴즈'],
    ht: [`한권 3장 「${e.dt.replace(' · ', '」 ')} 읽기`, '주요 감동사 · 접속사 · 부사 베스트 외우기', `Claude: 유형별 문제 5개 → ${W}`],
    hr: [`한권 4장 독해: ${e.dt}`, '예제 → 확인문제 순서로 풀기', '해설집으로 채점, 모르는 단어 표시', `Claude: 모르는 문장 질문 → ${W}`],
    hl: [`한권 5장 청해: ${e.dt}`, 'MP3(다락원 홈페이지 · QR)로 듣고 문제 풀기', '스크립트 보며 다시 듣기 → 따라 말하기', `Claude: ${W}`],
    hc: [`한권 ${e.dt}`, '모르는 것만 표시', 'Claude에게 표시한 것으로 퀴즈 요청'],
    hm1: [`한권 실전모의테스트 ${e.dt.split(' · ').pop()}: 문자 · 어휘 20분`, '이어서 문법 · 독해 40분 (시간 재기)', '별책 해답 용지에 마킹 연습', '오늘은 60분 걸려요'],
    hm2: ['청해 30분 (MP3) 풀기', '별책 해설집으로 전체 채점 → 채점표로 예상 점수 확인', '점수를 Claude에게 알려주기'],
    ho: [`${e.tx.replace(/ 오답.*$/, '')} 틀린 문제를 해설집으로 확인`, 'Claude에게 틀린 유형 질문', '틀린 단어 · 문법 정리'],
    end: ['지금까지 오답 노트 훑기', 'Claude에게 "진도" 요청 → N5 결과 정리', 'N4 교재 정하고 다음 계획 세우기'],
    h0: [`한권 ${e.tx}: ${e.dt}`, '처음 보는 내용 표시해 두기', 'Claude에게 표시한 부분 질문'],
    hv: ['10분 · 전날 단어 뜻 가리고 다시 보기', `35분 · ${e.dt} 단어 외우기`, '15분 · 별책 2 스피드체크북에서 오늘 범위 확인'],
    hq: ['10분 · 전날 단어 복습', `35분 · ${e.dt} 풀기`, '15분 · 별책 1 해설집으로 채점, 틀린 단어 표시'],
    hs: ['별책 2 스피드체크북 문자 · 어휘에서 배운 범위 훑기', '모르는 단어만 표시', 'Claude에게 표시한 단어로 퀴즈 요청'],
    hw: ['Claude에게 "오답" 요청 → 이번 주 틀린 문제 다시 풀기', '표시한 단어 뜻 가리고 다시 보기', '스피드체크북으로 もんだい1–3 범위 체크'],
    hw2: ['지금까지 틀린 확인문제 다시 풀기', '별책 1 해설집으로 확인', 'Claude에게 "오답" 요청'],
    x: ['쉬는 날이에요. 시험 잘 봐요.'],
    miss: ['이 날 분량은 다음 날로 밀었어요'],
    note: [`${e.dt} 작성 (진도는 다음 날로)`, '틀린 이유 · 헷갈린 단어 표시'],
    part: ['문맥구성 ② 後半 하다 멈춤', '남은 건 12/28에 마저 (진도는 다음 날로)'],
  }
  let st = (S[e.kd] || []).filter(Boolean)
  if (e.half) st = st.map((x) => x.replace(/^10분 · /, '5분 · ').replace(/^35분 · /, '20분 · ').replace(/^15분 · /, '5분 · '))
  if (e.mk) st = [e.mk === 1 ? `한권 실전모의테스트 ${e.dt.split(' · ').pop()}: 문자 · 어휘 20분 (시간 재기)` : '한권 실전모의테스트 이어서: 문법 · 독해 40분 (시간 재기)', '별책 해답 용지에 마킹 연습', '채점은 청해까지 끝낸 뒤에 한 번에']
  else if (e.sp) { const m = e.cut || Math.ceil(st.length / 2); st = e.sp === 1 ? st.slice(0, m) : st.slice(m) }
  return st
}
// 끝냄 기록 id ('checks' 컬렉션, 토익 날과 겹치지 않게)
export const jpId = (k) => 'jp:' + k

// N4 하루 75분 할 일 (어제 복습 → 진도 → 확인문제 → 정리) · 3/15엔 7월 시험 접수 확인
const N4_W = '10분 · 오늘 단어 15개 + 한자 2개 단어장에 정리'
function n4Steps(e) {
  const S = {
    n4v: ['10분 · 어제 단어 · 한자 뜻 가리고 다시 보기', `35분 · 한권 N4 1장 ${e.dt}: 기출 · 예상 어휘 외우기`, '20분 · 확인문제 풀고 해설집으로 채점', N4_W],
    n4w: ['10분 · 어제 단어 뜻 가리고 다시 보기', `35분 · 한권 N4 1장 ${e.dt} 외우기 (예문 소리 내어)`, '20분 · Claude 퀴즈 20문제 → 틀린 것만 다시', N4_W],
    n4gt: ['10분 · 어제 단어 복습', `40분 · 한권 N4 2장 「문제 유형 공략하기」: ${e.dt}`, '15분 · 유형별 예제 풀고 채점', '10분 · Claude: 유형별 문제 5개'],
    n4g: ['10분 · 어제 문법 예문 다시 읽기', `35분 · ${e.dt} 읽기 → 예문 소리 내어 읽기`, '20분 · 해당 확인문제 풀고 채점', '10분 · Claude: 오늘 문법으로 문장 2개 만들어 첨삭'],
    n4r: ['10분 · 어제 단어 복습', `35분 · 한권 N4 3장 독해: ${e.dt} (예제 → 확인문제)`, '20분 · 해설집 채점 → 틀린 문제는 근거 문장 찾기', '10분 · 모르는 단어 · 문장 Claude에게 질문'],
    n4l: ['10분 · 어제 단어 복습', `35분 · 한권 N4 4장 청해: ${e.dt} (MP3로 풀기)`, '20분 · 스크립트 보며 다시 듣기 → 쉐도잉', '10분 · 못 알아들은 표현 정리'],
    n4wk: [`25분 · ${e.dt}: 틀린 것 다시 풀기`, '25분 · Claude 퀴즈 (단어 · 한자 · 문법)', '25분 · 범위 가볍게 훑어보기'],
    n4rv: [`40분 · ${e.pa}`, `30분 · ${e.pb}`, '5분 · 틀린 것 단어장 · 오답 노트에'],
    n4m: [`실전처럼 한 번에: ${e.dt}`, '25분 · 언어지식 (문자 · 어휘)', '55분 · 언어지식 (문법) · 독해', '35분 · 청해', '채점은 내일'],
    n4mo: ['15분 · 채점 → 영역별 점수 (합격선: 총점 90/180 · 언어지식·독해 38/120 · 청해 19/60)', '40분 · 틀린 문제 해설 읽고 다시 풀기', '20분 · 틀린 단어 · 문법 정리 → Claude에게 약한 유형 질문'],
    n4fix: [`35분 · ${e.dt} 교재 다시 보기`, '25분 · 그 영역 확인문제 다시 풀기', '15분 · 단어 복습'],
    n4fix2: ['25분 · 단어장 틀린 단어', '25분 · 문법 정리 노트', '25분 · 청해 한 파트 듣기 → 쉐도잉'],
    n4end: [`35분 · ${e.dt}`, '25분 · Claude 퀴즈', '15분 · 청해 한 파트 듣기'],
    n4eve: ['30분 · 단어 · 문법 정리 노트 훑기', '수험표 · 신분증 · 연필 · 지우개 · 시계 챙기기', '일찍 자기'],
    n4exam: ['시험 전 단어장 · 문법 노트만 가볍게', '청해는 문제 먼저 읽고 듣기'],
  }
  const st = S[e.kd] || []
  return e.k === '2027-03-15' ? [...st, 'JLPT 7월 시험 접수 일정 확인 (보통 4월 초 — jlpt.or.kr 공고)'] : st
}
