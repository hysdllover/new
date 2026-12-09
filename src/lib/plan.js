// 진도 데이터와 일별 상세 계획 규칙 (저장소 · 화면과 분리된 순수 모듈 — tests 에서도 씀)
// 하루 한 줄: [월-일, LC, RC, 보카, 토스, 기타, 'mock' | 'exam'] — 기타가 '!' 로 시작하면 알림. 빈 칸은 그날 없음
// 앱에서 고친 날은 'plan' 컬렉션(id 날짜)에 같은 칸으로 저장되어 이 표 위에 덮어씀
export const YEAR = '2026'
const P = '!P5 10분 · P6 10분 · 다지문(176–200)에 35분 이상 · 남는 시간 없이 천천히 · 문제지 표시 없이'
const ROWS = [
  ['11-23', '단기공략 모의고사 LC', '단기공략 모의고사 RC', 'Day 01–02', '', '모의고사 오답 정리 (860점)', 'mock'],
  ['11-24', 'U5 Why/How 의문문 (p.44–47)', 'P6 INTRO (p.220–221) · U12 문법 문제 (p.222–227)', 'Day 03–04', '', '단어 정리 및 오답'],
  ['11-25', 'P3 INTRO (p.66–67) · U11 요청·제안/다음에 할 일 (p.80–85)', '', 'Day 05–06', '', '단어 정리 및 오답'],
  ['11-26', '', '', 'Day 07–10', '', '단어 정리 및 오답'],
  ['11-27', '기출문제집 1회 LC', '기출문제집 1회 RC', '', '', P, 'mock'],
  ['11-28', '', '', '', '', ''],
  ['11-29', '기출 1회 LC 오답 정리', '기출 1회 RC 오답 정리', 'Day 11–14', '', '단어 정리 및 오답'],
  ['11-30', '', '', 'Day 15–16', '', ''],
  ['12-01', '', '', 'Day 17–18', '', ''],
  ['12-02', 'U12 의도 파악/시각 정보 연계 (p.86–92) · P4 INTRO (p.98–99) · U13 전화 메시지 (p.100–103)', '', 'Day 19–22', '', ''],
  ['12-03', 'U10 문제점·걱정거리 · U14 공지/회의 (p.104–107) · 해커스 DAY 10 요청/제안/언급 및 문제점 (p.66)', 'U13 어휘 문제 (p.228–233) · U14 접속부사 문제 (p.234–239) · U15 문장 고르기 문제 (p.240–247)', 'Day 23–26', '', '단어 정리 및 오답'],
  ['12-04', 'U15 설명/소개 (p.108–111) · U16 광고/방송 (p.112–115)', 'U18 Not/True (p.258–261) · U19 추론/암시 (p.262–265)', 'Day 27–30', '', '단어 정리 및 오답'],
  ['12-05', '', '', '', '', ''],
  ['12-06', 'P3 만점 빈출 표현 (p.93–97) · P4 만점 빈출 표현 (p.116–121)', 'U21 의도 파악 (p.270–273) · U22 문장 삽입 (p.274–277)', '', '', '단어 정리 및 오답'],
  ['12-07', '기출문제집 2회 LC', '기출문제집 2회 RC', '', '', '!920점 (LC 460 · RC 460) · 남은 것: 채점·오답 정리', 'mock'],
  ['12-08', '기출 2회 P3 오답 다시 듣기 · U11 요청·제안/다음에 할 일 문제만 (p.80–85)', 'U11 ETS 기출 어휘 부사 위주 다시 보기 · 기출 2회 P5·P6 오답 다시 풀기 · U15 문장 고르기 문제 다시 풀기 (p.240–247)', '체크한 단어 (부사 위주)', '', '단어 정리 및 오답'],
  ['12-09', '', '해커스 DAY 10 문맥 파악: 문법 (p.204) · 해커스 DAY 11 문맥 파악: 어휘 (p.210)', '단어 복습', '', ''],
  ['12-10', '기출문제집 3회 LC', '기출문제집 3회 RC', '', '', '!P3·P4는 음원 전에 질문 먼저 읽기 · P5 10분 · P6 10분 · 다지문 35분 이상 · 문제지 표시 없이', 'mock'],
  ['12-11', '기출 3회 LC 오답 다시 듣기 · 기출문제집 5회 P3·P4', '기출 2·3회 P7 오답 근거 연결 다시 풀기 · 기출문제집 5회 P5·P6 20분', '체크한 단어', '', '단어 정리 및 오답'],
  ['12-12', '기출문제집 4회 LC', '기출문제집 4회 RC', '', '', '!마지막 모의고사 · 실제 시험처럼 오전에 · 오후는 틀린 문제 해설만 가볍게 · 수험표·신분증 챙기기 · 일찍 자기', 'mock'],
  ['12-13', '토익 시험', '', '', 'Part 3 소개·전략·기초 (p.58–70)', '', 'exam'],
  ['12-14', '', '', '', 'Part 3 의문사 만능패턴 (p.71–78) · Part 3 유형 익히기 (p.85–96) · ETS 기출 TEST 01', '포켓북 · 녹음'],
  ['12-15', '', '', '', 'Part 4 소개·전략·기초 (p.108–114) · Part 4 유형 익히기 (p.115–148) · ETS 기출 TEST 02', '포켓북 · 녹음'],
  ['12-16', '', '', '', 'Part 4 실전 트레이닝 (p.149–159) · Part 5 소개·전략·기초 (p.160–172) · ETS 기출 TEST 03', '포켓북 · 녹음'],
  ['12-17', '', '', '', 'Part 5 유형 익히기 ① (p.173–203) · ETS 기출 TEST 04', '포켓북 · 녹음'],
  ['12-18', '', '', '', 'Part 5 유형 익히기 ② (p.204–234) · Part 5 실전 트레이닝 (p.235–239) · ETS 기출 TEST 05', '포켓북 · 녹음'],
  ['12-19', '', '', '', '실전 모의고사 1회 · 실전 모의고사 2회', '포켓북 · 녹음', 'mock'],
  ['12-20', '', '', '', '1·2회에서 막힌 Part 실전 트레이닝 다시 녹음 · ETS 기출 TEST 06', '포켓북 · 녹음'],
  ['12-21', '', '', '', '실전 모의고사 3회 · 실전 모의고사 4회', '포켓북 · 녹음', 'mock'],
  ['12-22', '', '', '', '3·4회에서 막힌 Part 실전 트레이닝 다시 녹음 · ETS 기출 TEST 07', '포켓북 · 녹음'],
  ['12-23', '', '', '', '실전 모의고사 5회 · ETS 기출 TEST 08', '포켓북 · 녹음', 'mock'],
  ['12-24', '', '', '', '5회와 기출 08에서 막힌 Part 실전 트레이닝 다시 녹음 · ETS 기출 TEST 09', '포켓북 · 녹음'],
  ['12-25', '', '', '', 'ETS 기출 TEST 10 · ETS 기출 TEST 11', '포켓북 · 녹음', 'mock'],
  ['12-26', '', '', '', '약한 회차 다시 풀기 · 포켓북 · ETS 기출 TEST 12', '!시험 전날 · 일찍 자기'],
  ['12-27', '토익스피킹 시험 (오후 3시 30분)', '', '', '', '!오전에 포켓북으로 입 풀기', 'exam'],
]
// 기타와 따로 붙는 알림
export const NOTE = {}
// 다른 날에서 옮겨 온 진도만큼 늘린 시간(분) — 11/30 보카만 한 날의 LC · RC, 모의고사 날 뺀 토스. 앱에서 고친 날은 적용 안 함
const MORE = { '12-03': { lc: 25 }, '12-13': { ts: 30 } } // 토스는 토익 시험 끝나고부터 (12/13 Part 3 기초 1시간) · 토익은 단기공략 꼭 할 단원만, 남는 시간은 해커스 보강(BOOST)
// 보강 · 다시 풀기 자리에 넣는 것 (날짜 → { lc, rc }) — 목표 시간에서 남는 만큼을 채움. RC는 해커스 800+, LC는 성우가 같은 원래 교재(기출문제집 · 단기공략)로 (12/7부터)
const HK = (x) => '해커스 ' + x
export const BOOST = {
  '12-04': { lc: [HK('DAY 17 공지 및 관광 안내 (p.112)')], rc: [HK('DAY 11 문맥 파악: 어휘 (p.210)'), HK('DAY 12 문맥 파악: 문장 (p.216)')] },
  '12-06': { lc: [HK('DAY 15 Part 4 문제 유형 (p.100)'), HK('DAY 18 연설 및 강연 (p.118)')], rc: [HK('DAY 14 Not/True 및 추론 (p.232)'), HK('DAY 15 의도 파악·문장 위치·동의어 (p.238)')] },
  '12-08': { lc: ['기출문제집 6회 P3·P4'], rc: [HK('DAY 12 문맥 파악: 문장 (p.216)')] },
  '12-10': { lc: ['기출 3회 P3·P4 틀린 세트 오답 다시 듣기'] },
  '12-11': { lc: ['U9 주제·화자·장소 문제만'], rc: [HK('DAY 20 다중 지문 (p.270)')] },
}
// 한 만큼만 적어 둔 지난날 (목표 시간을 보강으로 채우지 않음)
const AS_DONE = new Set(['11-30', '12-01', '12-02', '12-03', '12-05', '12-07', '12-09', '12-12']) // 12/12는 시험 전날 모의고사 · 채점만
// 모의고사 기록 처음 값 (앱에서 더하고 고침 · 'mocks' 컬렉션)
export const MOCKS = [
  { d: '11-23', b: 'YBM 단기공략 850+ 실전 모의고사', lc: '435', rc: '435~440', tot: '870~875', lw: 12, rw: 11, time: '-', p: [100, 88, 89, 83, 100, 81, 85],
    lwn: 'P2 12·16·26 / P3 34·37·40·64 / P4 76·79·80·84·88', rwn: 'P6 132·134·139 / P7 147·167·168·172·190·196·199·200',
    a: ['앱 채점 860점, 답 입력 실수 3개(121·126·191번) 정정', '실수형 오답(정답률 75% 이상) 9개', '190번대 오답 4개: 3중 지문 약점'] },
  { d: '11-27', b: 'ETS 기출 Vol. 5 TEST 1', lc: '430~445', rc: '405', tot: '835~850', lw: 12, rw: 18, time: 'P5 10분 · RC 11분 20초 남김', p: [83, 88, 92, 83, 97, 75, 76],
    lwn: 'P1 1 / P2 13·21·30 / P3 63·66·70 / P4 84·89·94·96·97', rwn: 'P5 108 / P6 134·140·143·144 / P7 149·157·167·177·178·179·185·188·189·196·198·199·200',
    a: ['LC 오답 5개가 시각 정보 세트(P3 62~70, P4 95~100)', 'P7 오답 13개 중 10개가 이중·삼중 지문(176~200)', '시간은 남았는데 풀고 틀림 → 속도보다 정확도', '실수형 오답 8개(LC 21·63·66·70·97, RC 140·167·178)'] },  { d: '12-07', b: 'ETS 기출 Vol. 5 TEST 2', lc: '460', rc: '460', tot: '920', lw: 7, rw: 7, time: '-', p: [83, 100, 89, 93, 93, 87, 94],
    lwn: 'P1 5 / P3 38·47·55·59 / P4 72·98', rwn: 'P5 127·128 / P6 131·141 / P7 160·166·193',
    a: ['이중·삼중 지문 오답 10 → 1, 196~200 전부 정답', '시각 정보 세트 오답 5 → 1, P2 만점', 'LC P3 실수형 4개(정답률 79~91%)', '남은 약점: P5 부사 어휘, P6 문장 고르기, P7 연계'] },
]
export const BOOKS = '토익은 YBM 단기공략 850+ · ETS 기출문제집 (RC 보강만 해커스 800+), 토스는 시계토끼 올인원 기본서 · ETS 토익스피킹 기출문제집 기준'
export const HEAD = '12/1부터 하루 4시간 · 12/12까지 토익만 · 12/13 토익 시험 끝나고 토스 시작 · 시험 전날은 가볍게'

// 표 한 줄 → 날 { k, lc, rc, vo, ts, et, ty, note }
export const rowOf = ([md, lc, rc, vo, ts, et, ty]) => ({ k: YEAR + '-' + md, lc, rc, vo, ts, et, ty: ty || '', note: NOTE[md] || '' })
export const BASE = ROWS.map(rowOf)
const F = ['lc', 'rc', 'vo', 'ts', 'et', 'ty', 'note']
// 기본 표 + 앱에서 고친 날(덮어쓰기 · 새 날 · 지운 날)
export function mergeDays(over = []) {
  const m = new Map(BASE.map((d) => [d.k, d]))
  for (const o of over) {
    if (o.gone) { m.delete(o.id); continue }
    const set = F.filter((f) => o[f] != null), b = m.get(o.id)
    if (!b && !set.length) continue // 기본 표에 없는 날인데 칸이 없으면 건너뜀
    m.set(o.id, { ...(b || { k: o.id }), ...Object.fromEntries(set.map((f) => [f, o[f]])), k: o.id, edited: set.length > 0 || !b, detail: Array.isArray(o.detail) ? o.detail : undefined })
  }
  return [...m.values()].sort((a, b) => a.k.localeCompare(b.k))
}
export const isImp = (s) => String(s || '').startsWith('!')
export const clean = (s) => String(s || '').replace(/^!/, '')
export const noPages = (s) => clean(s).replace(/\s*\(p\.[^)]*\)/g, '')
// 달력 · 위젯용 짧은 글: 해커스 단원은 'DAY 번호'만 ('해커스 DAY 09 · 10 · 기출 2회 오답 정리')
export function shortText(s) {
  const parts = noPages(s).split(' · '), out = []; let hk = null
  for (const x of parts) { const m = x.match(/^해커스 DAY (\d+)/); if (m) { if (hk) hk.push(m[1]); else { hk = [m[1]]; out.push(hk) } } else { hk = null; out.push(x) } }
  return out.map((x) => (Array.isArray(x) ? '해커스 DAY ' + x.join(' · ') : x)).join(' · ')
}
// 달력 칸에 쓰는 줄: [라벨, 내용, 알림?]
export function itemsOf(d) {
  if (d.ty === 'exam') return [['시험', d.lc, false], ...(d.ts ? [['토스', d.ts, false]] : [])]
  return [['LC', d.lc], ['RC', d.rc], ['보카', d.vo], ['토스', d.ts], ['기타', clean(d.et), isImp(d.et)], ['알림', d.note, true]].filter(([, t]) => t)
}
// 시험 이름 · 시각: '토익스피킹 시험 (오후 3시 30분)' → ['토익스피킹 시험', '오후 3시 30분']
export const examParts = (lc) => { const m = clean(lc).match(/^(.*?)\s*\(([^)]*)\)\s*$/); return m ? [m[1], m[2]] : [clean(lc), ''] }
export const examsOf = (days) => days.filter((d) => d.ty === 'exam').map((d) => ({ k: d.k, name: examParts(d.lc)[0].replace(/ 시험$/, '') }))
export const studyDays = (days) => days.filter((d) => d.ty !== 'exam' && itemsOf(d).length)

export const GUIDE = [
  ['받아쓰기', '틀린 문장을 한 문장씩 멈춰 들으며 그대로 적고, 스크립트와 비교해요.'],
  ['쉐도잉', '음원을 0.5초쯤 늦게 그림자처럼 따라 말해요. 발음 · 속도에 익숙해져요.'],
  ['근거 문장', '정답인 이유가 들어 있는 스크립트 · 지문 속 문장이에요.'],
  ['소거법', '보기마다 ○(정답 후보) △(애매) ×(오답)를 표시하며 지워요. 실제 시험과 모의고사에서는 문제지에 표시하지 않고 머릿속으로 해요.'],
  ['실전 문제', '각 Unit 끝의 ETS 고득점 실전 문제는 개념을 읽은 뒤 시간을 재고 풀어요. 채점 후 틀린 문제는 오답노트로 옮겨요.'],
  ['오답노트', '번호 · 유형 · 틀린 이유 · 근거 문장 · 다음엔 이렇게, 다섯 칸으로 적어요.'],
]
// ── 상세 계획 템플릿 ── 여러 날에 같이 쓰는 순서(' → ' 로 나눔) · 팁. 앱의 '템플릿'에서 고치면 그 템플릿을 쓰는 날이 모두 바뀜
// 사용자 수정은 'tpl' 컬렉션: { id: 템플릿 id, st: [단계], tip } · { id: 'min', v: { 시간 키: 분 } }
export const TPL = {
  'lc.p2': { g: '토익 LC', n: '질의응답 단원 (U3–U8)', s: '개념에서 질문 유형별로 자주 나오는 정답 패턴 읽기 → 예제 음원 듣기(질문 앞부분 2~3단어에 집중) → ETS 고득점 실전 문제 풀기: 보기마다 ○△× 표시하며 오답 지우기 → 채점 → 스크립트 보며 다시 듣기 → 틀린 문장 받아쓰기 → 쉐도잉 3번' },
  'lc.p34': { g: '토익 LC', n: '대화 · 담화 단원 (U9~)', s: '개념·전략 읽기 → ETS 고득점 실전 문제 풀기: 음원 전에 질문 3개를 먼저 읽고 키워드에 밑줄 → 들으면서 바로 답 표시(끝까지 기다리지 않기) → 채점 → 스크립트에서 정답 근거 문장 표시 → 근거 문장 받아쓰기 → 대화 하나 골라 쉐도잉' },
  'lc.intro': { g: '토익 LC', n: 'LC INTRO', s: '파트 구성과 문제 수 확인 → 문제 푸는 순서(전략) 읽기 → 예제 음원 한 번 듣기' },
  'lc.expr': { g: '토익 LC', n: '만점 빈출 표현', s: '표현 소리 내어 읽기 → 음원 듣고 따라 말하기 → 뜻 가리고 말해 보기 → 모르는 표현은 단어장에 옮기기', tip: "외웠는지보다 '들으면 바로 뜻이 떠오르는지'가 기준이에요." },
  'lc.review': { g: '토익 LC', n: '오답 정리 · 다시 듣기', s: '틀린 문제만 다시 듣고 답 고르기 → 스크립트에서 정답 근거 문장 찾기 → 틀린 이유 표시(못 들음·해석 실수·함정 보기) → 근거 문장 받아쓰기 → 음원 따라 말하기(쉐도잉) 3번' },
  'lc.gichul': { g: '토익 LC', n: '기출문제집 P3 · P4', s: '음원 그대로 P3·P4만 실전처럼 풀기(문항마다 질문 먼저 읽기) → 채점 → 해설집 스크립트로 정답 근거 확인 → 틀린 문장 받아쓰기 → 쉐도잉 3번', tip: '기출문제집은 개념 설명이 없어요. 틀린 유형은 단기공략 해당 Unit을 찾아 다시 보면 돼요.' },
  'lc.only': { g: '토익 LC', n: '문제만 풀기', s: '개념 설명은 건너뛰고 ETS 고득점 실전 문제 바로 풀기 → 채점 → 틀린 문제만 그 Unit 개념 부분 찾아 읽기 → 틀린 문장 받아쓰기' },
  'lc.etc': { g: '토익 LC', n: '그 밖의 LC', s: '개념·전략 읽기 → 문제 풀기 → 채점 → 스크립트 확인 → 받아쓰기' },
  'rc.p6': { g: '토익 RC', n: 'P6 단원 (U12–U15)', s: '개념 읽기 → ETS 고득점 실전 문제 풀기(지문당 2분): 지문을 처음부터 읽으며 빈칸에서 멈추기(빈칸 문장만 보지 않기) → 채점 → 정답 근거 문장 밑줄' },
  'rc.p7': { g: '토익 RC', n: 'P7 단원 (U16~)', s: '개념·전략 읽기 → ETS 고득점 실전 문제 풀기(문항당 1분): 질문을 먼저 읽고 유형 확인 → 지문에서 근거 문장 찾아 밑줄 + 문제 번호 적기 → 채점 → 틀린 문제는 근거 문장 해석해 보기' },
  'rc.intro': { g: '토익 RC', n: 'RC INTRO', s: '파트 구성과 문제 수 확인 → 문제 푸는 순서(전략) 읽기 → 예제 한 세트 풀어 보기' },
  'rc.link': { g: '토익 RC', n: '이중 · 3중 지문 근거 연결', s: '시간 제한 없이 다시 풀기 → 질문마다 근거가 몇 번째 지문, 몇째 줄인지 표시 → 두 지문 정보를 합쳐야 하는 연계 문제 따로 표시 → 내 답이 왜 틀렸는지 한 줄 적기(근거 잘못 찾음·한 지문만 봄·보기 함정)', tip: '연계 문제는 세트마다 1~2개예요. 한 지문에서 답이 애매하면 다른 지문의 조건(날짜·할인·인원·장소)을 확인해요.' },
  'rc.review': { g: '토익 RC', n: '오답 다시 풀기', s: '틀린 문제를 시간 재지 말고 다시 풀기 → 해설로 정답 근거 확인 → 틀린 이유 표시(어휘·문법·근거 못 찾음·시간 부족) → P7은 근거 문장을 해석해서 적기' },
  'rc.3': { g: '토익 RC', n: '3중 지문 시간 재기', s: '타이머 켜기(3중 지문 1세트 5분 목표) → 질문 5개를 먼저 읽고 어느 지문에서 찾을지 표시 → 지문끼리 겹치는 이름·날짜·숫자에 동그라미 → 채점 → 시간을 넘긴 세트는 어디서 막혔는지 적기', tip: '처음엔 5분을 넘겨도 괜찮아요. 걸린 시간을 기록해서 줄어드는지 보세요.' },
  'rc.4': { g: '토익 RC', n: 'P6 4지문', s: '타이머 8분 → 지문을 처음부터 읽으며 빈칸에서 멈추기 → 채점 → 틀린 문제의 근거 문장 밑줄' },
  'rc.20': { g: '토익 RC', n: 'P5 · P6 20분', s: 'P5 30문항 + P6 16문항을 20분 안에 풀기 → 채점 → 시간이 오래 걸린 문제 표시' },
  'rc.p67': { g: '토익 RC', n: 'P6 · P7 실전', s: '타이머 켜기(P6 4지문 8분 → P7 문항당 1분) → 실전처럼 문제지에 표시 없이 풀기 → 채점 → 해설집으로 틀린 문제 근거 문장 확인 → 오답노트 정리', tip: 'P7에서 한 문제에 2분 넘게 막히면 찍고 넘어가는 연습도 해요.' },
  'rc.only': { g: '토익 RC', n: '문제만 풀기 (P5)', s: 'U1–10의 ETS 고득점 실전 문제에서 30문항 골라 타이머 10분(문항당 20초) → 빈칸 앞뒤만 보고 품사·문법 판단 → 채점 → 틀린 문제만 해당 Unit 개념 찾아 읽기' },
  'rc.vocab': { g: '토익 RC', n: '어휘 (U11)', s: '어휘 목록에서 뜻 가리고 아는 단어 체크 → 모르는 단어는 예문과 함께 읽기 → ETS 고득점 실전 문제 풀기(문항당 20초) → 채점 → 틀린 단어는 기출보카에서 같이 복습', tip: '단어 하나보다 함께 쓰이는 짝(예: comply with)으로 외워요.' },
  'rc.etc': { g: '토익 RC', n: '그 밖의 RC', s: '개념 정리 → 문제 풀기 → 채점 → 오답 이유 적기' },
  'vo.day': { g: '토익 보카 · 정리', n: '보카 Day', s: 'MP3 들으며 Day 단어 한 번 훑기 → 뜻 가리고 아는 단어 체크 → 모르는 단어만 3번 소리 내어 말하고 쓰기 → 전날 Day 뜻 가리고 테스트' },
  'vo.real': { g: '토익 보카 · 정리', n: '보카 실전문제 (붙는 단계)', s: '실전문제 풀고 틀린 단어 표시' },
  'wr': { g: '토익 보카 · 정리', n: '단어 · 오답 정리', s: '오늘 모르는 단어를 단어장에 정리(뜻·예문) → 틀린 문제를 오답노트에 정리(번호·유형·틀린 이유·근거 문장)' },
  'mock.test': { g: '토익 모의고사', n: '모의고사 풀기', s: '실제 시험처럼 LC 45분 → RC 75분 쉬지 않고 이어서 → RC는 P5 10분, P6 10분, P7 단일 지문 20분, 이중·3중 지문 35분 이상으로 나누기(시간이 남지 않게 다지문을 천천히) → 문제지에는 밑줄·메모 등 표시하지 않기(소거법은 머릿속으로) → 모르는 문제는 바로 찍고 넘어가되 답은 꼭 마킹', tip: '공식 규정상 문제지에 표시하는 건 금지예요. 오전에, 표시 없이 푸는 연습을 해 두면 시험장에서 흔들리지 않아요.' },
  'mock.review': { g: '토익 모의고사', n: '채점 · 오답', s: '채점하고 파트별 틀린 개수 기록 → 틀린 문제만 다시 듣기·다시 풀기 → 해설로 근거 확인 → 오답노트에 번호·유형·틀린 이유(개념·실수·시간) 적기', tip: '시간이 모자라면 응시자 정답률 75% 이상인데 틀린 문제부터 해요.' },
  'mock.redo': { g: '토익 모의고사', n: '그 회차 다시 풀기 (목표 시간 채우기)', s: '오늘 틀린 P7 이중·3중 지문 세트를 시간 재지 않고 다시 풀기 → 질문마다 근거가 어느 지문 몇째 줄인지 표시 → 오늘 틀린 LC 시각 정보 · P3·P4 세트를 스크립트 보며 다시 듣기 → 틀린 문장 받아쓰기 · 쉐도잉', tip: '새 문제를 더 푸는 것보다 오늘 틀린 문제를 끝까지 파는 게 점수로 이어져요.' },
  'hk.lc2': { g: '해커스 800+', n: 'LC Part 2 DAY', s: '출제 경향 · 800+ 공략 읽기 → 토익실전문제 풀기: 질문 앞부분 2~3단어에 집중, 보기마다 ○△× → HACKERS TEST → 채점 → 틀린 문장 받아쓰기 · 쉐도잉 (받아쓰기 & 쉐도잉 워크북)' },
  'hk.lc': { g: '해커스 800+', n: 'LC Part 3 · 4 DAY', s: '출제 경향 · 800+ 공략 읽기 → 음원 전에 질문 3개를 먼저 읽고 키워드에 밑줄 (시각 자료가 있으면 먼저 보기) → 토익실전문제 · HACKERS TEST 풀기 → 채점 → 정답 근거 문장 표시 → 틀린 문장 받아쓰기 · 쉐도잉 (워크북)' },
  'hk.p5': { g: '해커스 800+', n: 'RC Part 5 DAY', s: '기출 공식 · 빈출 표현 읽기 → 토익실전문제 풀기(문항당 20초) → HACKERS TEST → 채점 → 틀린 문제는 해당 기출 공식 · 표현 다시 읽기 → 모르는 어휘는 단어장에' },
  'hk.p6': { g: '해커스 800+', n: 'RC Part 6 DAY (문맥 파악)', s: '출제 경향 · 800+ 공략 읽기 → 토익실전문제 풀기(지문당 2분): 지문을 처음부터 읽으며 빈칸에서 멈추기 → HACKERS TEST → 채점 → 정답 근거 문장 밑줄' },
  'hk.p7': { g: '해커스 800+', n: 'RC Part 7 DAY', s: '출제 경향 · 800+ 공략 읽기 → 토익실전문제 풀기(문항당 1분) → HACKERS TEST 시간 재고 풀기 → 채점 → 틀린 문제 근거 문장 밑줄 · 해석' },
  'hk.mock': { g: '해커스 800+', n: '실전모의고사 일부 파트', s: '해당 파트만 실제 시간대로 풀기 (P3 · 4는 음원 그대로, P6 · 7은 문항당 1분) → 채점 → 실전모의고사 해석/해설 PDF로 틀린 문제 근거 확인 → LC는 틀린 문장 받아쓰기, RC는 근거 문장 해석' },
  'hk.multi': { g: '해커스 800+', n: 'RC DAY 20 다중 지문', s: '800+ 공략 읽기 → HACKERS TEST 다중 지문 세트를 세트당 5분 재고 풀기 → 질문마다 근거가 어느 지문에 있는지 표시 → 채점 → 두 지문을 합쳐야 하는 연계 문제만 다시 풀기', tip: '모의고사에서 P7 오답 대부분이 이중 · 3중 지문이었어요. 지문끼리 겹치는 이름 · 날짜 · 숫자를 먼저 찾아요.' },
  'boost.p7': { g: '토익 보강 (목표 시간 채우기)', n: 'P7 보강', s: '이중 · 3중 지문(176–200) 세트를 타이머 재고 풀기(세트당 5분) → 질문마다 근거가 어느 지문에 있는지 표시 → 채점 → 틀린 문제 근거 문장 해석해 적기', tip: '모의고사에서 P7 오답 대부분이 이중 · 3중 지문이었어요. 지문끼리 겹치는 이름 · 날짜 · 숫자를 먼저 찾아요.' },
  'boost.lc': { g: '토익 보강 (목표 시간 채우기)', n: 'LC 보강', s: '시각 정보 세트(P3 62–70 · P4 95–100) 듣고 풀기 → 음원 전에 표를 보고 질문에 없는 항목 표시 → 채점 → 틀린 세트 받아쓰기 · 쉐도잉', tip: '시각 정보 문제는 표에 있는데 질문에 없는 항목이 답의 단서예요.' },
  'boost.vo': { g: '토익 보강 (목표 시간 채우기)', n: '보카 복습', s: 'MP3로 지난 Day 훑기 → 체크해 둔 단어만 뜻 가리고 말하기 → 또 틀린 단어는 단어장에 표시' },
  'light.review': { g: '토익 시험 전날', n: '오답노트', s: '어제 모의고사 틀린 문제 해설만 확인 → LC · RC 오답노트 훑어보기 → 틀린 이유만 다시 확인' },
  'light.vo': { g: '토익 시험 전날', n: '보카', s: '체크한 단어만 빠르게 보기' },
  'light.lc': { g: '토익 시험 전날', n: 'LC', s: '기출 LC 음원 한 세트 가볍게 듣기' },
  'ts.basic': { g: '토스 단원', n: '소개 · 전략 · 기초', s: '시험 형식과 채점 기준 읽기 → 템플릿·기초 문장 소리 내어 읽기 → 따라 말하고 녹음해서 다시 듣기' },
  'ts.type': { g: '토스 단원', n: '유형 익히기', s: '모범 답안 소리 내어 3번 읽기 → 템플릿에 내 말로 바꿔 넣어 보기 → 준비·답변 시간 맞춰 말하고 녹음 → 모범 답안과 비교' },
  'ts.real': { g: '토스 단원', n: '실전 트레이닝 · 다시 녹음', s: '실제 준비·답변 시간대로 말하며 녹음 → 녹음 듣고 막힌 곳 표시 → 모범 답안 보고 고쳐서 다시 녹음' },
  'ts.pattern': { g: '토스 단원', n: '만능패턴 · 부연 설명', s: '패턴 문장 소리 내어 3번 읽기 → 내 상황에 맞게 단어 바꿔 말해 보기 → 질문 5개에 패턴으로 답하고 녹음' },
  'ts.pocket': { g: '토스 단원', n: '포켓북 (단원 칸)', s: '포켓북 만능문장 소리 내어 읽기 → 막히는 문장만 한 번 더' },
  'gi': { g: '토스 기출 · 모의고사', n: 'ETS 기출 한 회', s: '온라인 실전테스트(시험과 같은 화면)로 11문항 응시하며 녹음 → 해설집 모범 답변과 비교 → 고득점 노하우에서 쓸 표현 표시 → 막힌 문항 고쳐서 다시 녹음', tip: 'ETS 기출은 실제 시험 문제예요. 아직 안 배운 Part도 일단 답해 보고 녹음해 두면 배운 뒤 비교할 수 있어요.' },
  'tsm.test': { g: '토스 기출 · 모의고사', n: '실전 모의고사 한 회', s: '실제 준비·답변 시간대로 응시하며 녹음 → 모범 답안과 비교 → 막힌 문항 표시 → 고쳐서 다시 녹음' },
  'tsm.script': { g: '토스 기출 · 모의고사', n: '모의고사 날 스크립트', s: '오늘 막힌 문항의 답변을 나만의 스크립트로 정리' },
  'tsm.pocket': { g: '토스 기출 · 모의고사', n: '모의고사 날 포켓북', s: '템플릿 · 만능문장 보지 않고 말하기' },
  'tsd.pocket': { g: '토스 날', n: '포켓북', s: 'Part별 템플릿 · 만능문장 소리 내어 읽기 → 보지 않고 말하기' },
  'tsd.rec': { g: '토스 날', n: '녹음', s: '오늘 배운 유형 문제를 실제 시간에 맞춰 답하고 녹음 → 다시 듣고 고쳐서 재녹음' },
  'boost.gi': { g: '토스 날', n: '기출 복습 (목표 시간 채우기)', s: '지난 기출 · 모의고사 녹음 다시 듣기 → 막힌 문항을 템플릿으로 고쳐 다시 녹음 → 고친 답변을 나만의 스크립트에 추가', tip: '점수는 막히지 않고 끝까지 말하는 데서 갈려요. 완벽한 문장보다 시간 안에 끝내는 연습이에요.' },
  'weak.test': { g: '토스 시험 전날', n: '약한 회차 다시 풀기', s: '가장 막혔던 회차를 다시 응시하며 녹음 → 처음 녹음과 비교' },
  'weak.gi': { g: '토스 시험 전날', n: '전날 기출 팁', s: '', tip: '시험 전날이라 실제 시험 시각(오후 3시 30분)에 맞춰 풀어 보면 좋아요.' },
  'weak.pocket': { g: '토스 시험 전날', n: '포켓북', s: 'Part별 템플릿과 만능문장 소리 내어 읽기' },
  'weak.script': { g: '토스 시험 전날', n: '스크립트', s: '나만의 답변 스크립트 최종 점검' },
  'exam.first': { g: '시험 날', n: '토익 시험 날', s: '{이름} (LC → RC) → 신분증 · 수험표 · 연필 확인' },
  'exam.rest': { g: '시험 날', n: '토익 시험 끝나고', s: '시험 끝나면 점심 먹고 잠깐 쉬기 → 저녁에 토스 가볍게 시작' },
  'exam.last': { g: '시험 날', n: '토스 시험 날', s: '오전에 포켓북 만능문장 소리 내어 읽기 → 점심은 가볍게 → 신분증 · 수험표 챙기기 → {시각} {이름}' },
}
// 단원 팁 (순서 템플릿에 팁이 없을 때 단원에 맞춰 붙음)
const LT = { U5: 'How는 뒤 단어(How long, How much, How about)까지 들어야 뜻이 정해져요.', U8: '요청·제안·평서문은 돌려 말하는 답이 많아요. 의미가 자연스럽게 이어지면 정답이에요.', U9: '주제·화자·장소는 처음 1~2문장에서 답이 나와요.', U10: '문제점·걱정거리는 But, Unfortunately 뒤에 집중해요.', U11: '요청·다음에 할 일은 대화 마지막 부분에서 답이 나와요.', U12: '의도 파악은 인용 문장의 앞뒤 흐름이 답이에요. 시각 정보는 표를 먼저 보고 질문에 없는 항목에 집중해요.', U13: '전화 메시지는 이름 → 전화한 목적 → 요청 순서로 들어요.', U14: "공지·회의는 '무엇이 바뀌는지'에 집중해요.", U15: '설명·소개는 소개 대상의 직업과 업적이 자주 나와요.', U16: '광고는 상품·할인·기간, 방송은 날씨·교통 정보가 자주 나와요.' }
const RT = { U12: '문법 문제는 빈칸 문장 안에서, 시제는 앞 문장의 날짜·시점으로 판단해요.', U13: '어휘 문제는 빈칸 문장만 보지 말고 앞뒤 문장 흐름으로 판단해요.', U14: '앞뒤 관계를 먼저 정하고(원인·추가·반대·예시) 보기를 봐요.', U15: '빈칸 앞뒤 문장과 지시어(this, these, such)로 연결되는지 확인해요.', U16: '주제·목적은 첫 문단에 있어요.', U17: '질문의 키워드를 지문에서 찾아 그 주변을 읽어요.', U18: '보기 4개를 지문과 하나씩 대조해서 지워요.', U19: '지문에 직접 없는 답은 근거 문장 2개로 확인해요.', U20: '사전 뜻이 아니라 문맥 속 뜻으로 골라요.', U21: '인용된 메시지 앞뒤 흐름이 답이에요.', U22: '넣을 문장의 지시어·연결어가 단서예요.', U23: '이름·날짜·숫자처럼 두 지문에 같이 나오는 정보를 연결해요.' }
const TT = { 'Part 1': '끊어 읽기와 강세를 연필로 표시하고 읽어요.', 'Part 2': '사진은 중심 인물 → 주변 → 느낌 순서로 말해요.', 'Part 3': '답 + 이유 한 문장 + 예시 순서로 말해요.', 'Part 4': '표에서 시간·장소·이름을 먼저 확인해요.', 'Part 5': '의견 → 이유 2개 → 예시 → 결론 순서로 말해요.' }
for (const [k, tip] of Object.entries(LT)) TPL['tip.lc.' + k] = { g: 'LC 단원 팁', n: 'LC ' + k + ' 팁', s: '', tip }
for (const [k, tip] of Object.entries(RT)) TPL['tip.rc.' + k] = { g: 'RC 단원 팁', n: 'RC ' + k + ' 팁', s: '', tip }
for (const [k, tip] of Object.entries(TT)) TPL['tip.ts.' + k] = { g: '토스 Part 팁', n: '토스 ' + k + ' 팁', s: '', tip }
export const TPL_GROUPS = [...new Set(Object.values(TPL).map((t) => t.g))]

// 시간 배분 (분) — 템플릿 '시간'에서 고침
export const MIN = { goal: 240, vo: 25, lc: 50, rc: 65, wr: 10, ts: 30, mock: 120, mockrev: 60, boostvo: 30, tsd: 150, tsdg: 120, gi: 60, tsdpocket: 45, tsdpocketg: 30, tsdrec: 45, tsdrecg: 30, tsm: 70, tsmscript: 50, tsmpocket: 50 }
export const MIN_L = [
  ['goal', '하루 목표 (12/1부터, 모자라면 보강으로 채움)'],
  ['vo', '토익 · 보카'], ['lc', '토익 · LC'], ['rc', '토익 · RC'], ['wr', '토익 · 단어 · 오답 정리'], ['ts', '토익 날 토스'],
  ['mock', '토익 모의고사'], ['mockrev', '토익 모의고사 채점 · 오답'], ['boostvo', '토익 보강 · 보카 복습 (2시간 넘게 남을 때)'],
  ['tsd', '토스 날 · 토스 단원'], ['tsdpocket', '토스 날 · 포켓북'], ['tsdrec', '토스 날 · 녹음'],
  ['tsdg', '기출 붙은 날 · 토스 단원'], ['gi', '기출 붙은 날 · 기출 한 회'], ['tsdpocketg', '기출 붙은 날 · 포켓북'], ['tsdrecg', '기출 붙은 날 · 녹음'],
  ['tsm', '토스 모의고사 한 회'], ['tsmscript', '토스 모의고사 날 · 스크립트'], ['tsmpocket', '토스 모의고사 날 · 포켓북'],
]
// 'tpl' 레코드 목록 → { 템플릿 id: { st, tip }, min: {...} }
export function tplMap(list = []) {
  const o = { min: {} }
  for (const r of list) { if (!r || r.deleted) continue; if (r.id === 'min') o.min = { ...(r.v || {}) }; else o[r.id] = r }
  return o
}
export const tplOf = (id, U = {}) => { const b = TPL[id] || { s: '', tip: '' }, u = U[id] || {}; return { steps: Array.isArray(u.st) ? u.st : b.s ? split(b.s) : [], tip: u.tip != null ? u.tip : b.tip || '' } }
export const minOf = (k, U = {}) => { const v = U.min?.[k]; return Number.isFinite(+v) && v !== '' && v != null ? Math.max(0, Math.round(+v)) : MIN[k] }

const uid = (t) => (t.match(/U(\d+)/) || [])[0]
const isGi = (t) => /기출 TEST \d/.test(t)
// 단계는 ' → ' 로 나눔 (괄호 안 화살표는 나누지 않음)
const split = (s) => { const out = []; let depth = 0, cur = ''; for (let i = 0; i < s.length; i++) { const c = s[i]; if (c === '(') depth++; if (c === ')') depth--; if (!depth && s.startsWith(' → ', i)) { out.push(cur); cur = ''; i += 2; continue } cur += c } out.push(cur); return out }
// 단원 이름 → 템플릿 id (+ 단원 팁 id)
function lcT(t) {
  if (t.includes('실전모의고사')) return ['hk.mock']
  if (t.includes('해커스')) return [/DAY 0[3-8]\b/.test(t) ? 'hk.lc2' : 'hk.lc']
  const u = uid(t), n = u ? +u.slice(1) : 0, tp = u && TPL['tip.lc.' + u] ? 'tip.lc.' + u : ''
  if (t.includes('오답')) return ['lc.review']
  if (t.includes('기출문제집')) return ['lc.gichul']
  if (t.includes('문제만')) return ['lc.only', tp]
  if (t.includes('만점 빈출 표현')) return ['lc.expr']
  if (t.includes('INTRO')) return ['lc.intro']
  if (n >= 3 && n <= 8) return ['lc.p2', tp]
  if (n >= 9) return ['lc.p34', tp]
  return ['lc.etc']
}
function rcT(t) {
  if (t.includes('실전모의고사')) return ['hk.mock']
  if (t.includes('해커스')) return [/DAY 20|다중/.test(t) ? 'hk.multi' : /DAY 0\d\b/.test(t) ? 'hk.p5' : /DAY 1[0-2]\b/.test(t) ? 'hk.p6' : 'hk.p7']
  const u = uid(t), n = u ? +u.slice(1) : 0, tp = u && TPL['tip.rc.' + u] ? 'tip.rc.' + u : ''
  if (t.includes('근거 연결')) return ['rc.link']
  if (t.includes('오답')) return ['rc.review']
  if (t.includes('3중')) return ['rc.3']
  if (t.includes('4지문')) return ['rc.4']
  if (t.includes('20분')) return ['rc.20']
  if (t.includes('P6·P7')) return ['rc.p67']
  if (t.includes('문제만')) return ['rc.only']
  if (t.includes('어휘') && n === 11) return ['rc.vocab']
  if (t.includes('INTRO')) return ['rc.intro']
  if (n >= 12 && n <= 15) return ['rc.p6', tp]
  if (n >= 16) return ['rc.p7', tp]
  return ['rc.etc']
}
function tsT(t) {
  const pt = (t.match(/Part \d/) || [])[0], tp = pt ? 'tip.ts.' + pt : ''
  if (t.startsWith('포켓북')) return ['ts.pocket']
  if (isGi(t)) return ['gi']
  if (/만능패턴|부연 설명/.test(t)) return ['ts.pattern', tp]
  if (/실전/.test(t)) return ['ts.real', tp]
  if (/유형/.test(t)) return ['ts.type', tp]
  return ['ts.basic', tp]
}
// 일별 상세 계획: [{ label, min, items: [{ h, steps[], tip, t, tt }] }] — 토익 시험 뒤는 토스 날 · U: tplMap
function planOf(d, days, U) {
  const out = [], M = (k) => minOf(k, U)
  const item = (h, id, tipId, sub) => { const a = tplOf(id, U), b = tipId ? tplOf(tipId, U) : null; let steps = a.steps; if (sub) steps = steps.map((x) => Object.entries(sub).reduce((s, [k, v]) => s.split(`{${k}}`).join(v), x).replace(/\s+/g, ' ').trim()); return { h: h || '', steps, tip: a.tip || b?.tip || '', t: id, tt: !a.tip && b?.tip ? tipId : '' } }
  const add = (label, items, min = 0) => out.push({ label, min, items })
  const IT = (t, f) => t.split(' · ').filter(Boolean).map((h) => { const [id, tp] = f(h); return item(h, id, tp) })
  const ex = examsOf(days), first = ex[0]?.k || '9999', last = ex[ex.length - 1]?.k
  const mx = (!d.edited && MORE[d.k.slice(5)]) || {}
  const lc = d.lc || '', rc = d.rc || '', vo = d.vo || '', ts = d.ts || '', note = isImp(d.et) ? clean(d.et) : d.note || ''
  const alarm = () => { if (note) add('알림', [{ h: '', steps: [note], tip: '' }]) }
  if (d.ty === 'exam') {
    const [name, tm] = examParts(lc)
    if (d.k !== last || ex.length === 1) { add('시험', [item('', 'exam.first', '', { 이름: name, 시각: tm })]); add('휴식', [item('', 'exam.rest')]) }
    else add('시험', [item('', 'exam.last', '', { 이름: name, 시각: tm })])
    if (ts) add('토스', IT(ts, tsT), M('ts') + (mx.ts || 0)) // 토익 시험 끝나고 토스 시작
    return out
  }
  if (d.k > first) {
    if (d.ty === 'mock') {
      for (const h of ts.split(' · ').filter(Boolean)) add('모의고사', [item(h, isGi(h) ? 'gi' : 'tsm.test')], M('tsm'))
      add('스크립트', [item('', 'tsm.script')], M('tsmscript'))
      add('포켓북', [item('', 'tsm.pocket')], M('tsmpocket'))
    } else if (ts.startsWith('약한 회차')) {
      const gi = ts.split(' · ').filter(isGi), g = gi.length > 0 // 기출 한 회가 붙으면: 40 · 40 · 25 · 15
      add('모의고사', [item('약한 회차 다시 풀기', 'weak.test')], g ? 40 : 60)
      if (g) add('기출', gi.map((h) => { const o = item(h, 'gi'), w = tplOf('weak.gi', U).tip; return w ? { ...o, tip: w, tt: 'weak.gi' } : o }), 40)
      add('포켓북', [item('', 'weak.pocket')], g ? 25 : 40)
      add('스크립트', [item('', 'weak.script')], g ? 15 : 20)
    } else if (ts) {
      const all = ts.split(' · ').filter(Boolean), gi = all.filter(isGi), rest = all.filter((h) => !isGi(h)).join(' · ')
      const g = gi.length > 0 // 기출 한 회가 붙은 날
      if (rest) add('토스', IT(rest, tsT), g ? M('tsdg') : M('tsd'))
      if (g) add('기출', gi.map((h) => item(h, 'gi')), rest ? M('gi') : M('gi') + M('tsdg'))
      add('포켓북', [item('', 'tsd.pocket')], g ? M('tsdpocketg') : M('tsdpocket'))
      add('녹음', [item('', 'tsd.rec')], g ? M('tsdrecg') : M('tsdrec'))
    }
    alarm(); return out
  }
  if (lc === '오답노트 가볍게') { add('오답', [item('', 'light.review')], 50); add('보카', [item('', 'light.vo')], 25); add('LC', [item('', 'light.lc')], 25); if (ts) add('토스', IT(ts, tsT), 20); alarm(); return out }
  if (vo) { const o = item(vo, 'vo.day'); if (vo.includes('실전')) o.steps = [...o.steps, ...tplOf('vo.real', U).steps]; add('보카', [o], M('vo')) }
  if (d.ty === 'mock') {
    add('모의고사', [item(lc.replace(/ LC$/, ''), 'mock.test')], M('mock'))
    add('채점 · 오답', [item('', 'mock.review')], M('mockrev'))
  } else {
    if (lc) add('LC', IT(lc, lcT), M('lc') + (mx.lc || 0))
    if (rc) add('RC', IT(rc, rcT), M('rc') + (mx.rc || 0))
    if (lc || rc) add('단어 · 오답', [item('', 'wr')], M('wr'))
  }
  if (ts) add('토스', IT(ts, tsT), M('ts') + (mx.ts || 0))
  alarm(); return out
}
// 상세 계획 한 줄의 내용 ↔ 글 (고치기 화면): '# 제목' 은 새 묶음, '팁 …' 은 팁, 빈 줄은 묶음 나눔, 나머지는 순서
export const itemsToText = (items = []) => items.map((o) => [o.h && '# ' + o.h, ...(o.steps || []), o.tip && '팁 ' + o.tip].filter(Boolean).join('\n')).join('\n\n')
export function textToItems(text) {
  const out = []; let cur = null
  const open = () => (cur = cur || (out.push({ h: '', steps: [], tip: '' }), out[out.length - 1]))
  for (const raw of String(text || '').split('\n')) {
    const l = raw.trim()
    if (!l) { cur = null; continue }
    if (/^#\s*/.test(l)) { cur = null; open().h = l.replace(/^#\s*/, ''); continue }
    if (/^팁[\s:]/.test(l)) { const c = open(); c.tip = (c.tip ? c.tip + ' ' : '') + l.replace(/^팁[\s:]+/, ''); continue }
    open().steps.push(l.replace(/^\d+[.)]\s*/, ''))
  }
  return out.filter((o) => o.h || o.steps.length || o.tip)
}
export const detailTotal = (rows) => rows.reduce((a, r) => a + (r.min || 0), 0)

// 12/1부터 하루 목표 시간(4시간): 모자란 시간을 보강으로 채움 (시험 · 시험 전날 · 쉬는 날은 그대로)
export const GOAL = { from: '12-01' }
const r5 = (n) => Math.round(n / 5) * 5
export function detailOf(d, days, U = {}) {
  if (Array.isArray(d.detail)) return d.detail // 사용자가 그날만 직접 고친 상세 계획
  const out = planOf(d, days, U), have = detailTotal(out), gap = minOf('goal', U) - have
  const light = AS_DONE.has(d.k.slice(5)) || d.lc === '오답노트 가볍게' || String(d.ts || '').startsWith('약한 회차') || (d.ty !== 'mock' && !d.lc && !d.rc && !d.ts) // 보카만 한 날은 채우지 않음
  if (d.ty === 'exam' || light || !have || gap <= 0 || d.k.slice(5) < GOAL.from || d.k.slice(0, 4) !== YEAR) return out
  const first = examsOf(days)[0]?.k || '9999', add = [], row = (label, id, min) => ({ label, min, items: [{ h: '', ...tplOf(id, U), t: id, tt: '' }] })
  const bo = BOOST[d.k.slice(5)]
  if (d.k > first) add.push(row('기출 복습', 'boost.gi', gap))
  else if (bo) { // 보강 · 다시 풀기는 해커스 800+ 단원으로
    const it = (f, fn) => (bo[f] || []).map((h) => { const [id] = fn(h); return { h, ...tplOf(id, U), t: id, tt: '' } })
    const rc = bo.lc?.length && bo.rc?.length ? r5(gap * 0.55) : bo.rc?.length ? gap : 0
    if (rc) add.push({ label: 'RC 보강', min: rc, items: it('rc', rcT) })
    if (gap - rc) add.push({ label: 'LC 보강', min: gap - rc, items: it('lc', lcT) })
  } else if (d.ty === 'mock') add.push(row('다시 풀기', 'mock.redo', gap)) // 토익 모의고사 날: 그 회차를 깊게
  else {
    let g = gap; const bv = minOf('boostvo', U)
    if (bv && g >= bv * 4) { add.push(row('보카 복습', 'boost.vo', bv)); g -= bv }
    const rc = r5(g * 0.55)
    add.push(row('P7 보강', 'boost.p7', rc))
    add.push(row('LC 보강', 'boost.lc', g - rc))
  }
  const i = out.findIndex((r) => r.label === '알림')
  return i < 0 ? [...out, ...add] : [...out.slice(0, i), ...add, ...out.slice(i)]
}
// 템플릿을 쓰는 날 (고치기 화면에 보여 줌)
export function tplUse(days, U = {}) {
  const m = {}
  for (const d of days) for (const r of detailOf(d, days, U)) for (const o of r.items) for (const id of [o.t, o.tt]) if (id) (m[id] = m[id] || new Set()).add(d.k)
  return Object.fromEntries(Object.entries(m).map(([k, v]) => [k, [...v].sort()]))
}

// 모의고사 기록: 점수가 범위면 낮은 쪽으로 계산
export const lowNum = (x) => { const n = parseInt(String(x ?? '').split('~')[0], 10); return Number.isFinite(n) ? n : null }
export const mockTotal = (m) => m.tot || (lowNum(m.lc) != null && lowNum(m.rc) != null ? String(lowNum(m.lc) + lowNum(m.rc)) : '')
