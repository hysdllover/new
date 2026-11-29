// 진도표 불러오기: 시험 · 날짜별 할 일 · 교재를 한 번에 넣음 (같은 id 로 넣어서 두 번 눌러도 겹치지 않음)
import { batch, put, find, list, remove, setSettings } from '../store/store.js'

// 토익 · 토스 진도 달력 — ~12/12 토익 하루 2시간 30분 · 12/14~12/26 토스 하루 3시간
// 토익: 단기공략 850+ LC · RC · ETS 기출보카 · 기출문제집 / 토스: 시계토끼 올인원 기본서
// 하루: items [영역, 내용, 칸 번호] — 칸 번호가 할 일 id (빈 칸은 빼도 다른 칸 id 는 그대로) · 영역 '토스' 와 토익 시험 뒤의 할 일은 토스 시험에
// 아티팩트 스크립트의 D 표를 그대로 옮김: [월-일, LC, RC, 보카, 토스, 기타, 'mock' | 'exam'] — 기타가 '!' 로 시작하면 알림(imp)
// 수정본이 나오면 이 표만 바꾸면 됨 (칸 순서는 그대로 → 할 일 id 유지, 빈 칸은 할 일 없음)
const ROWS = [
  ['11-23', '단기공략 모의고사 LC', '단기공략 모의고사 RC', 'Day 01–02', 'Part 1 소개·전략·기초 (p.16–24)', '모의고사 오답 정리 (860점)', 'mock'],
  ['11-24', 'U5 Why/How 의문문 (p.44–47)', 'P6 INTRO (p.220–221) · U12 문법 문제 (p.222–227)', 'Day 03–04', '', '단어 정리 및 오답'],
  ['11-25', 'P3 INTRO (p.66–67) · U11 요청·제안/다음에 할 일 (p.80–85)', '', 'Day 05–06', '', '단어 정리 및 오답'],
  ['11-26', '', '', 'Day 07–10', '', '단어 정리 및 오답'],
  ['11-27', '기출문제집 1회 LC', '기출문제집 1회 RC', '', '', '!P5 10분 · P6 10분 · 다지문(176–200)에 35분 이상 · 남는 시간 없이 천천히 · 문제지 표시 없이', 'mock'],
  ['11-28', '', '', '', '', ''],
  ['11-29', '기출 1회 LC 오답 정리', '기출 1회 RC 오답 정리', 'Day 11–14', '', '단어 정리 및 오답'],
  ['11-30', 'U12 의도 파악/시각 정보 연계 (p.86–92) · P4 INTRO (p.98–99) · U13 전화 메시지 (p.100–103)', 'U23 연계 문제 (p.278~) · 기출 1회 이중·3중 지문(176–200) 근거 연결 다시 풀기', 'Day 15–18', '', '단어 정리 및 오답'],
  ['12-01', '기출문제집 2회 LC', '기출문제집 2회 RC', '', '', '!P5 10분 · P6 10분 · 다지문(176–200)에 35분 이상 · 남는 시간 없이 천천히 · 문제지 표시 없이', 'mock'],
  ['12-02', 'U14 공지/회의 (p.104–107) · U15 설명/소개 (p.108–111)', 'U13 어휘 문제 (p.228–233) · U14 접속부사 문제 (p.234–239) · U15 문장 고르기 문제 (p.240–247)', 'Day 19–22', '', '단어 정리 및 오답'],
  ['12-03', '기출문제집 3회 LC', '기출문제집 3회 RC', '', '', '!P5 10분 · P6 10분 · 다지문(176–200)에 35분 이상 · 남는 시간 없이 천천히 · 문제지 표시 없이', 'mock'],
  ['12-04', 'U16 광고/방송 (p.112–115) · P3 만점 빈출 표현 (p.93–97) · P4 만점 빈출 표현 (p.116–121)', 'U19 추론/암시 (p.262–265) · U22 문장 삽입 (p.274–277) · 기출 2·3회 이중·3중 지문 근거 연결 다시 풀기', 'Day 23–26', '', '단어 정리 및 오답'],
  ['12-05', '기출문제집 4회 LC', '기출문제집 4회 RC', '', '', '!P5 10분 · P6 10분 · 다지문(176–200)에 35분 이상 · 남는 시간 없이 천천히 · 문제지 표시 없이', 'mock'],
  ['12-06', '기출 2–4회 시각 정보 세트·오답 지문 다시 듣기 · 의도 파악·다음에 할 일 오답 모아 듣기', '기출 2–4회 오답 다시 풀기 (2차 복습) · U18 Not/True (p.258–261) · U21 의도 파악 (p.270–273)', 'Day 27–30', '', '단어 정리 및 오답'],
  ['12-07', '기출문제집 5회 LC', '기출문제집 5회 RC', '', '', '!P5 10분 · P6 10분 · 다지문(176–200)에 35분 이상 · 남는 시간 없이 천천히 · 문제지 표시 없이', 'mock'],
  ['12-08', '기출문제집 6회 LC', '기출문제집 6회 RC', '', '', '!P5 10분 · P6 10분 · 다지문(176–200)에 35분 이상 · 남는 시간 없이 천천히 · 문제지 표시 없이', 'mock'],
  ['12-09', '기출문제집 7회 LC', '기출문제집 7회 RC', '', '', '!P5 10분 · P6 10분 · 다지문(176–200)에 35분 이상 · 남는 시간 없이 천천히 · 문제지 표시 없이', 'mock'],
  ['12-10', '기출문제집 8회 LC', '기출문제집 8회 RC', '', '', '!P5 10분 · P6 10분 · 다지문(176–200)에 35분 이상 · 남는 시간 없이 천천히 · 문제지 표시 없이', 'mock'],
  ['12-11', '기출문제집 9회 LC', '기출문제집 9회 RC', '', '', '!P5 10분 · P6 10분 · 다지문(176–200)에 35분 이상 · 남는 시간 없이 천천히 · 문제지 표시 없이', 'mock'],
  ['12-12', '오답노트 가볍게', '오답노트 가볍게', '체크한 단어만', '', '!수험표·신분증 챙기기 · 일찍 자기'],
  ['12-13', '토익 시험', '', '', '', '', 'exam'],
  ['12-14', '', '', '', 'Part 1 소개·전략·기초·유형·실전 (p.16–35) · Part 2 소개·전략·기초 (p.36–42)', '포켓북 · 녹음'],
  ['12-15', '', '', '', 'Part 2 유형 익히기 (p.43–53) · Part 2 실전 트레이닝 (p.54–57)', '포켓북 · 녹음'],
  ['12-16', '', '', '', 'Part 3 소개·전략·기초 (p.58–70) · Part 3 의문사 만능패턴 (p.71–78)', '포켓북 · 녹음'],
  ['12-17', '', '', '', 'Part 3 부연 설명 만들기 (p.79–84) · Part 3 유형 익히기 (p.85–96)', '포켓북 · 녹음'],
  ['12-18', '', '', '', 'Part 3 실전 트레이닝 (p.97–107) · Part 4 소개·전략·기초 (p.108–114)', '포켓북 · 녹음'],
  ['12-19', '', '', '', 'Part 4 유형 익히기 (p.115–148)', '포켓북 · 녹음'],
  ['12-20', '', '', '', 'Part 4 실전 트레이닝 (p.149–159) · Part 5 소개·전략·기초 (p.160–172)', '포켓북 · 녹음'],
  ['12-21', '', '', '', 'Part 5 유형 익히기 ① (p.173–203)', '포켓북 · 녹음'],
  ['12-22', '', '', '', 'Part 5 유형 익히기 ② (p.204–234) · Part 5 실전 트레이닝 (p.235–239)', '포켓북 · 녹음'],
  ['12-23', '', '', '', '실전 모의고사 1회 · 실전 모의고사 2회', '포켓북 · 녹음', 'mock'],
  ['12-24', '', '', '', '실전 모의고사 3회 · 약한 Part 복습', '포켓북 · 녹음', 'mock'],
  ['12-25', '', '', '', '실전 모의고사 4회 · 실전 모의고사 5회', '포켓북 · 녹음', 'mock'],
  ['12-26', '', '', '', '약한 회차 다시 풀기 · 포켓북', '!시험 전날 · 일찍 자기'],
  ['12-27', '토익스피킹 시험', '', '', '', '', 'exam'],
]
// 아티팩트의 NOTE: 기타와 따로 붙는 알림 (할 일 '알림' 한 줄 추가 · 상세 계획 알림)
const NOTE = { '11-30': '정기접수 마감 오전 10시' }
// 아티팩트의 MK 표(모의고사 기록) 그대로: 점수가 범위면 낮은 쪽을 점수로, 범위 · 오답 · 분석은 메모로 → 시험 탭 점수 기록
const MOCKS = [
  { d: '11-23', b: 'YBM 단기공략 850+ 실전 모의고사', lc: '435', rc: '435~440', tot: '870~875', lw: 12, rw: 11, time: '-', p: [100, 88, 89, 83, 100, 81, 85],
    lwn: 'P2 12·16·26 / P3 34·37·40·64 / P4 76·79·80·84·88', rwn: 'P6 132·134·139 / P7 147·167·168·172·190·196·199·200',
    a: ['앱 채점 860점, 답 입력 실수 3개(121·126·191번) 정정', '실수형 오답(정답률 75% 이상) 9개', '190번대 오답 4개: 3중 지문 약점'] },
  { d: '11-27', b: 'ETS 기출 Vol. 5 TEST 1', lc: '430~445', rc: '405', tot: '835~850', lw: 12, rw: 18, time: 'P5 10분 · RC 11분 20초 남김', p: [83, 88, 92, 83, 97, 75, 76],
    lwn: 'P1 1 / P2 13·21·30 / P3 63·66·70 / P4 84·89·94·96·97', rwn: 'P5 108 / P6 134·140·143·144 / P7 149·157·167·177·178·179·185·188·189·196·198·199·200',
    a: ['LC 오답 5개가 시각 정보 세트(P3 62~70, P4 95~100)', 'P7 오답 13개 중 10개가 이중·삼중 지문(176~200)', '시간은 남았는데 풀고 틀림 → 속도보다 정확도', '실수형 오답 8개(LC 21·63·66·70·97, RC 140·167·178)'] },
]
const low = (x) => +String(x).split('~')[0]
const fromMocks = (list) => list.map((m) => ({
  id: m.d.replace('-', ''), exam: 'toeic', date: '2026-' + m.d, kind: 'mock', parts: { lc: low(m.lc), rc: low(m.rc) },
  memo: [`${m.b} · 총 ${m.tot} (LC ${m.lc} · RC ${m.rc})`, `LC 오답 ${m.lw}개: ${m.lwn}`, `RC 오답 ${m.rw}개: ${m.rwn}`, m.time && m.time !== '-' ? `시간: ${m.time}` : '', `파트별 정답률: ${m.p.map((v, i) => `P${i + 1} ${v}%`).join(' · ')}`, ...m.a.map((x) => '· ' + x)].filter(Boolean).join('\n'),
}))
// 표 → 날짜별 할 일: 토익 시험 날까지는 LC · RC · 보카 · 토스 · 기타 (+ 알림) 칸, 그 뒤는 토스 · 기타 칸(토스 시험), 시험 날은 한 칸 — 빈 칸은 뺌
const TOEIC_DAY = '2026-12-13'
const slots = (list) => list.map(([a, t], i) => [a, t, i]).filter(([, t]) => t)
function fromRows(rows) {
  const days = {}
  for (const [md, lc, rc, vo, ts, et0, ty] of rows) {
    const k = '2026-' + md, imp = et0.startsWith('!'), et = et0.replace(/^!/, '')
    if (ty === 'exam') { days[k] = { items: [['시험', lc, 0]], examDay: k === TOEIC_DAY ? 'toeic' : 'tos' }; continue }
    const o = { ...(ty === 'mock' ? { mock: true } : null), ...(imp ? { imp: true } : null) }
    if (k > TOEIC_DAY) days[k] = { items: slots([['토스', ts], ['기타', et]]), exam: 'tos', ...o }
    else days[k] = { items: slots([['LC', lc], ['RC', rc], ['보카', vo], ['토스', ts], ['기타', et], ['알림', NOTE[md] || '']]), ...o, ...(NOTE[md] ? { note: NOTE[md] } : null), ...(k === '2026-12-12' ? { light: true } : null) }
  }
  return days
}
// 원본: claude.ai 아티팩트 '토익 · 토스 진도 달력' — 수정본이 나오면 ROWS(아티팩트 D 표 그대로) · 상세 계획 규칙을 맞추고 version 을 갱신 (진도표 id 는 그대로 → '바뀐 내용 반영하기')
export const PLAN_SOURCE = { artifact: 'https://claude.ai/artifact/4RjQDMJsFFjcN9iHR6UjFG', version: '1795949930-ca1c' }
export const PLANS = [{
  id: 'toeic-tos-1220e',
  replaces: ['toeic-1213', 'toeic-1213b', 'toeic-tos-1220', 'toeic-tos-1220b', 'toeic-tos-1220c', 'toeic-tos-1220d'], // 예전 진도표의 끝내지 않은 할 일은 지우고 이걸로 바꿈 (끝낸 건 기록으로 남김)
  title: '토익 · 토스 진도 달력',
  note: '~12/12 토익 하루 2시간 30분 · 12/14~12/26 토스 하루 3시간 · 토익은 YBM 단기공략 850+, 토스는 시계토끼 올인원 기본서 기준',
  goalDaily: 150,
  exams: {
    toeic: { kind: 'toeic', date: '2026-12-13', name: '12/13 정기', areas: ['LC', 'RC', '보카', '기타'], color: '#7a8660', legacyId: 'plan-toeic-1213' },
    tos: { kind: 'custom', name: '토익스피킹', date: '2026-12-27', sections: [{ id: 's', name: '점수', max: 200 }], areas: ['토스', '기타'], color: '#a99bc4' },
  },
  materials: [
    { id: 'lc', exam: 'toeic', title: '단기공략 850+ LC', unit: 'U', total: 16 },
    { id: 'rc', exam: 'toeic', title: '단기공략 850+ RC', unit: 'U', total: 23 },
    { id: 'voca', exam: 'toeic', title: 'ETS 기출보카', unit: 'Day', total: 30 },
    { id: 'mock', exam: 'toeic', title: 'ETS 기출문제집', unit: '회', total: 10 },
    { id: 'tos', exam: 'tos', title: '시계토끼 올인원 기본서', unit: 'Part', total: 5 },
  ],
  days: fromRows(ROWS),
  scores: fromMocks(MOCKS),
}]

// 일별 상세 계획: 그날 할 일을 순서 · 시간 배분(계획) · 팁으로 풀어 씀 — [{ label, min, items: [{ h, steps[], tip }] }]
export const GUIDE = [
  ['받아쓰기', '틀린 문장을 한 문장씩 멈춰 들으며 그대로 적고, 스크립트와 비교해요.'],
  ['쉐도잉', '음원을 0.5초쯤 늦게 그림자처럼 따라 말해요. 발음 · 속도에 익숙해져요.'],
  ['근거 문장', '정답인 이유가 들어 있는 스크립트 · 지문 속 문장이에요.'],
  ['소거법', '보기마다 ○(정답 후보) △(애매) ×(오답)를 표시하며 지워요. 실제 시험과 모의고사에서는 문제지에 표시하지 않고 머릿속으로 해요.'],
  ['실전 문제', '각 Unit 끝의 ETS 고득점 실전 문제는 개념을 읽은 뒤 시간을 재고 풀어요. 채점 후 틀린 문제는 오답노트로 옮겨요.'],
  ['오답노트', '번호 · 유형 · 틀린 이유 · 근거 문장 · 다음엔 이렇게, 다섯 칸으로 적어요.'],
]
const LT = { U5: 'How는 뒤 단어(How long, How much, How about)까지 들어야 뜻이 정해져요.', U8: '요청·제안·평서문은 돌려 말하는 답이 많아요. 의미가 자연스럽게 이어지면 정답이에요.', U9: '주제·화자·장소는 처음 1~2문장에서 답이 나와요.', U10: '문제점·걱정거리는 But, Unfortunately 뒤에 집중해요.', U11: '요청·다음에 할 일은 대화 마지막 부분에서 답이 나와요.', U12: '의도 파악은 인용 문장의 앞뒤 흐름이 답이에요. 시각 정보는 표를 먼저 보고 질문에 없는 항목에 집중해요.', U13: '전화 메시지는 이름 → 전화한 목적 → 요청 순서로 들어요.', U14: "공지·회의는 '무엇이 바뀌는지'에 집중해요.", U15: '설명·소개는 소개 대상의 직업과 업적이 자주 나와요.', U16: '광고는 상품·할인·기간, 방송은 날씨·교통 정보가 자주 나와요.' }
const RT = { U12: '문법 문제는 빈칸 문장 안에서, 시제는 앞 문장의 날짜·시점으로 판단해요.', U13: '어휘 문제는 빈칸 문장만 보지 말고 앞뒤 문장 흐름으로 판단해요.', U14: '앞뒤 관계를 먼저 정하고(원인·추가·반대·예시) 보기를 봐요.', U15: '빈칸 앞뒤 문장과 지시어(this, these, such)로 연결되는지 확인해요.', U16: '주제·목적은 첫 문단에 있어요.', U17: '질문의 키워드를 지문에서 찾아 그 주변을 읽어요.', U18: '보기 4개를 지문과 하나씩 대조해서 지워요.', U19: '지문에 직접 없는 답은 근거 문장 2개로 확인해요.', U20: '사전 뜻이 아니라 문맥 속 뜻으로 골라요.', U21: '인용된 메시지 앞뒤 흐름이 답이에요.', U22: '넣을 문장의 지시어·연결어가 단서예요.', U23: '이름·날짜·숫자처럼 두 지문에 같이 나오는 정보를 연결해요.' }
const TT = { 'Part 1': '끊어 읽기와 강세를 연필로 표시하고 읽어요.', 'Part 2': '사진은 중심 인물 → 주변 → 느낌 순서로 말해요.', 'Part 3': '답 + 이유 한 문장 + 예시 순서로 말해요.', 'Part 4': '표에서 시간·장소·이름을 먼저 확인해요.', 'Part 5': '의견 → 이유 2개 → 예시 → 결론 순서로 말해요.' }
const uid = (t) => (t.match(/U(\d+)/) || [])[0]
const LM = (t) => {
  const u = uid(t), n = u ? +u.slice(1) : 0
  if (t.includes('오답')) return { s: '틀린 문제만 다시 듣고 답 고르기 → 스크립트에서 정답 근거 문장 찾기 → 틀린 이유 표시(못 들음·해석 실수·함정 보기) → 근거 문장 받아쓰기 → 음원 따라 말하기(쉐도잉) 3번' }
  if (t.includes('기출문제집')) return { s: '음원 그대로 P3·P4만 실전처럼 풀기(문항마다 질문 먼저 읽기) → 채점 → 해설집 스크립트로 정답 근거 확인 → 틀린 문장 받아쓰기 → 쉐도잉 3번', tip: '기출문제집은 개념 설명이 없어요. 틀린 유형은 단기공략 해당 Unit을 찾아 다시 보면 돼요.' }
  if (t.includes('문제만')) return { s: '개념 설명은 건너뛰고 ETS 고득점 실전 문제 바로 풀기 → 채점 → 틀린 문제만 그 Unit 개념 부분 찾아 읽기 → 틀린 문장 받아쓰기', tip: u && LT[u] }
  if (t.includes('만점 빈출 표현')) return { s: '표현 소리 내어 읽기 → 음원 듣고 따라 말하기 → 뜻 가리고 말해 보기 → 모르는 표현은 단어장에 옮기기', tip: "외웠는지보다 '들으면 바로 뜻이 떠오르는지'가 기준이에요." }
  if (t.includes('INTRO')) return { s: '파트 구성과 문제 수 확인 → 문제 푸는 순서(전략) 읽기 → 예제 음원 한 번 듣기' }
  if (n >= 3 && n <= 8) return { s: '개념에서 질문 유형별로 자주 나오는 정답 패턴 읽기 → 예제 음원 듣기(질문 앞부분 2~3단어에 집중) → ETS 고득점 실전 문제 풀기: 보기마다 ○△× 표시하며 오답 지우기 → 채점 → 스크립트 보며 다시 듣기 → 틀린 문장 받아쓰기 → 쉐도잉 3번', tip: LT[u] }
  if (n >= 9) return { s: '개념·전략 읽기 → ETS 고득점 실전 문제 풀기: 음원 전에 질문 3개를 먼저 읽고 키워드에 밑줄 → 들으면서 바로 답 표시(끝까지 기다리지 않기) → 채점 → 스크립트에서 정답 근거 문장 표시 → 근거 문장 받아쓰기 → 대화 하나 골라 쉐도잉', tip: LT[u] }
  return { s: '개념·전략 읽기 → 문제 풀기 → 채점 → 스크립트 확인 → 받아쓰기' }
}
const RM = (t) => {
  const u = uid(t), n = u ? +u.slice(1) : 0
  if (t.includes('근거 연결')) return { s: '시간 제한 없이 다시 풀기 → 질문마다 근거가 몇 번째 지문, 몇째 줄인지 표시 → 두 지문 정보를 합쳐야 하는 연계 문제 따로 표시 → 내 답이 왜 틀렸는지 한 줄 적기(근거 잘못 찾음·한 지문만 봄·보기 함정)', tip: '연계 문제는 세트마다 1~2개예요. 한 지문에서 답이 애매하면 다른 지문의 조건(날짜·할인·인원·장소)을 확인해요.' }
  if (t.includes('오답')) return { s: '틀린 문제를 시간 재지 말고 다시 풀기 → 해설로 정답 근거 확인 → 틀린 이유 표시(어휘·문법·근거 못 찾음·시간 부족) → P7은 근거 문장을 해석해서 적기' }
  if (t.includes('3중')) return { s: '타이머 켜기(3중 지문 1세트 5분 목표) → 질문 5개를 먼저 읽고 어느 지문에서 찾을지 표시 → 지문끼리 겹치는 이름·날짜·숫자에 동그라미 → 채점 → 시간을 넘긴 세트는 어디서 막혔는지 적기', tip: '처음엔 5분을 넘겨도 괜찮아요. 걸린 시간을 기록해서 줄어드는지 보세요.' }
  if (t.includes('4지문')) return { s: '타이머 8분 → 지문을 처음부터 읽으며 빈칸에서 멈추기 → 채점 → 틀린 문제의 근거 문장 밑줄' }
  if (t.includes('20분')) return { s: 'P5 30문항 + P6 16문항을 20분 안에 풀기 → 채점 → 시간이 오래 걸린 문제 표시' }
  if (t.includes('P6·P7')) return { s: '타이머 켜기(P6 4지문 8분 → P7 문항당 1분) → 실전처럼 문제지에 표시 없이 풀기 → 채점 → 해설집으로 틀린 문제 근거 문장 확인 → 오답노트 정리', tip: 'P7에서 한 문제에 2분 넘게 막히면 찍고 넘어가는 연습도 해요.' }
  if (t.includes('문제만')) return { s: 'U1–10의 ETS 고득점 실전 문제에서 30문항 골라 타이머 10분(문항당 20초) → 빈칸 앞뒤만 보고 품사·문법 판단 → 채점 → 틀린 문제만 해당 Unit 개념 찾아 읽기' }
  if (t.includes('어휘') && n === 11) return { s: '어휘 목록에서 뜻 가리고 아는 단어 체크 → 모르는 단어는 예문과 함께 읽기 → ETS 고득점 실전 문제 풀기(문항당 20초) → 채점 → 틀린 단어는 기출보카에서 같이 복습', tip: '단어 하나보다 함께 쓰이는 짝(예: comply with)으로 외워요.' }
  if (t.includes('INTRO')) return { s: '파트 구성과 문제 수 확인 → 문제 푸는 순서(전략) 읽기 → 예제 한 세트 풀어 보기' }
  if (n >= 12 && n <= 15) return { s: '개념 읽기 → ETS 고득점 실전 문제 풀기(지문당 2분): 지문을 처음부터 읽으며 빈칸에서 멈추기(빈칸 문장만 보지 않기) → 채점 → 정답 근거 문장 밑줄', tip: RT[u] }
  if (n >= 16) return { s: '개념·전략 읽기 → ETS 고득점 실전 문제 풀기(문항당 1분): 질문을 먼저 읽고 유형 확인 → 지문에서 근거 문장 찾아 밑줄 + 문제 번호 적기 → 채점 → 틀린 문제는 근거 문장 해석해 보기', tip: RT[u] }
  return { s: '개념 정리 → 문제 풀기 → 채점 → 오답 이유 적기' }
}
const TM = (t) => {
  const pt = (t.match(/Part \d/) || [])[0]
  if (t.startsWith('포켓북')) return { s: '포켓북 만능문장 소리 내어 읽기 → 막히는 문장만 한 번 더' }
  if (/만능패턴|부연 설명/.test(t)) return { s: '패턴 문장 소리 내어 3번 읽기 → 내 상황에 맞게 단어 바꿔 말해 보기 → 질문 5개에 패턴으로 답하고 녹음', tip: TT[pt] }
  if (/실전/.test(t)) return { s: '실제 준비·답변 시간대로 말하며 녹음 → 녹음 듣고 막힌 곳 표시 → 모범 답안 보고 고쳐서 다시 녹음', tip: TT[pt] }
  if (/유형/.test(t)) return { s: '모범 답안 소리 내어 3번 읽기 → 템플릿에 내 말로 바꿔 넣어 보기 → 준비·답변 시간 맞춰 말하고 녹음 → 모범 답안과 비교', tip: TT[pt] }
  return { s: '시험 형식과 채점 기준 읽기 → 템플릿·기초 문장 소리 내어 읽기 → 따라 말하고 녹음해서 다시 듣기', tip: TT[pt] }
}
const VM = (v) => ({ s: 'MP3 들으며 Day 단어 한 번 훑기 → 뜻 가리고 아는 단어 체크 → 모르는 단어만 3번 소리 내어 말하고 쓰기 → 전날 Day 뜻 가리고 테스트' + (v.includes('실전') ? ' → 실전문제 풀고 틀린 단어 표시' : '') })
const IT = (t, f) => t.split(' · ').filter(Boolean).map((h) => ({ h, ...f(h) }))
// 단계는 ' → ' 로 나눔 (괄호 안 화살표는 나누지 않음)
const split = (s) => { const out = []; let depth = 0, cur = ''; for (let i = 0; i < s.length; i++) { const c = s[i]; if (c === '(') depth++; if (c === ')') depth--; if (!depth && s.startsWith(' → ', i)) { out.push(cur); cur = ''; i += 2; continue } cur += c } out.push(cur); return out }
export function planDetail(p, due) {
  const d = p?.days[due]; if (!d) return []
  const out = [], add = (label, items, min = 0) => out.push({ label, min, items: items.map((o) => ({ h: o.h || '', steps: split(o.s), tip: o.tip || '' })) })
  const get = (a) => d.items.find((x) => x[0] === a)?.[1] || ''
  const lc = get('LC'), rc = get('RC'), vo = get('보카'), ts = get('토스'), note = d.imp ? get('기타') : d.note || ''
  if (d.examDay === 'toeic') { add('시험', [{ s: '토익 시험 (LC → RC) → 신분증 · 수험표 · 연필 확인' }]); add('휴식', [{ s: '시험 끝나면 푹 쉬기 → 토스는 내일부터' }]); return out }
  if (d.examDay) { add('시험', [{ s: '시험 전 포켓북 만능문장 소리 내어 읽기 → 토익스피킹 시험 → 신분증 · 수험표 확인' }]); return out }
  if (d.exam === 'tos') {
    if (d.mock) {
      const weak = ts.includes('약한')
      for (const h of ts.split(' · ')) {
        if (h.startsWith('실전')) add('모의고사', [{ h, s: '실제 준비·답변 시간대로 응시하며 녹음 → 모범 답안과 비교 → 막힌 문항과 시간 부족 문항 표시' }], weak ? 60 : 55)
        else add('Part 복습', [{ h, s: '모의고사에서 막힌 Part의 교재 유형 익히기 다시 보기 → 같은 유형 문제 소리 내어 답하기 → 녹음' }], 80)
      }
      if (!weak) add('스크립트', [{ s: '오늘 고친 답변을 나만의 스크립트에 정리' }], 40)
      add('포켓북', [{ s: '템플릿 · 만능문장 보지 않고 말하기' }], weak ? 40 : 30)
    } else if (ts.startsWith('약한 회차')) {
      add('모의고사', [{ h: '약한 회차 다시 풀기', s: '가장 막혔던 회차를 다시 응시하며 녹음 → 처음 녹음과 비교' }], 60)
      add('포켓북', [{ s: 'Part별 템플릿과 만능문장 소리 내어 읽기' }], 40)
      add('스크립트', [{ s: '나만의 답변 스크립트 최종 점검' }], 20)
    } else {
      add('토스', IT(ts, TM), 100)
      add('포켓북', [{ s: 'Part별 템플릿 · 만능문장 소리 내어 읽기 → 보지 않고 말하기' }], 40)
      add('녹음', [{ s: '오늘 배운 유형 문제를 실제 시간에 맞춰 답하고 녹음 → 다시 듣고 고쳐서 재녹음' }], 40)
    }
    if (note) add('알림', [{ s: note }]); return out
  }
  if (d.light) { add('오답', [{ s: 'LC · RC 오답노트 훑어보기 → 틀린 이유만 다시 확인' }], 50); add('보카', [{ s: '체크한 단어만 빠르게 보기' }], 25); add('LC', [{ s: '기출 LC 음원 한 세트 가볍게 듣기' }], 25); if (note) add('알림', [{ s: note }]); return out }
  if (!d.mock && vo) add('보카', [{ h: vo, ...VM(vo) }], 25)
  if (d.mock) {
    add('모의고사', [{ h: lc.replace(/ LC$/, ''), s: '실제 시험처럼 LC 45분 → RC 75분 쉬지 않고 이어서 → RC는 P5 10분, P6 10분, P7 단일 지문 20분, 이중·3중 지문 35분 이상으로 나누기(시간이 남지 않게 다지문을 천천히) → 문제지에는 밑줄·메모 등 표시하지 않기(소거법은 머릿속으로) → 모르는 문제는 바로 찍고 넘어가되 답은 꼭 마킹', tip: '공식 규정상 문제지에 표시하는 건 금지예요. 오전에, 표시 없이 푸는 연습을 해 두면 시험장에서 흔들리지 않아요.' }], 120)
    add('채점 · 오답', [{ s: '채점하고 파트별 틀린 개수 기록 → 틀린 문제만 다시 듣기·다시 풀기 → 해설로 근거 확인 → 오답노트에 번호·유형·틀린 이유(개념·실수·시간) 적기', tip: '시간이 모자라면 응시자 정답률 75% 이상인데 틀린 문제부터 해요.' }], 30)
  } else {
    if (lc) add('LC', IT(lc, LM), 50)
    if (rc) add('RC', IT(rc, RM), 65)
    if (lc || rc) add('단어 · 오답', [{ s: '오늘 모르는 단어를 단어장에 정리(뜻·예문) → 틀린 문제를 오답노트에 정리(번호·유형·틀린 이유·근거 문장)' }], 10)
  }
  if (ts) add('토스', [{ h: ts, ...TM(ts) }], 60)
  if (note) add('알림', [{ s: note }])
  return out
}
// 할 일들 중 불러온 진도표에서 그날 상세 계획 찾기
export const detailFor = (tasks, due) => { for (const t of tasks) if (t.plan && t.due === due) { const p = planOf(t.plan); if (p?.days[due]) return planDetail(p, due) } return [] }

export const planCount = (p) => Object.values(p.days).reduce((a, d) => a + d.items.length, 0)
export const planDays = (p) => Object.values(p.days).filter((d) => !d.examDay).length
const planOf = (id) => PLANS.find((p) => p.id === id)
export const planTitle = (id) => planOf(id)?.title || '진도표'

// 넣기 (다시 누르면 바뀐 내용 반영): 같은 종류 · 같은 날 시험이 있으면 그 시험에 연결 · 할 일 · 교재는 고정 id (다시 넣으면 건너뜀)
export function importPlan(p, { goal = true, books = true } = {}) {
  let added = 0, removed = 0, fixed = 0, scored = 0
  batch(() => {
    const olds = p.replaces || []
    for (const t of list('tasks')) if (olds.includes(t.plan) && !t.done) { remove('tasks', t.id); removed++ }
    const ids = {}
    for (const [k, e] of Object.entries(p.exams)) {
      const { legacyId, ...rec } = e
      // 직접 만든 시험(토스)은 이름으로 찾아 날짜가 바뀌면 옮김 · 토익은 같은 날
      const same = find('exams', `plan-${p.id}-${k}`) || list('exams').find((x) => x.kind === e.kind && (e.kind === 'custom' ? x.name === e.name : x.date === e.date))
      ids[k] = same?.id || `plan-${p.id}-${k}`
      if (!same) put('exams', { id: ids[k], ...rec })
      else if (same.date !== e.date || String(same.areas) !== String(e.areas)) put('exams', { ...same, areas: e.areas, date: e.date })
    }
    let n = 0
    const keep = new Set()
    for (const [due, d] of Object.entries(p.days)) d.items.forEach(([area, title, slot], i) => {
      const id = `plan-${p.id}-${due}-${slot ?? i}`
      n++; keep.add(id)
      const ex = d.examDay || d.exam || (area === '토스' ? 'tos' : 'toeic')
      const want = { title, examId: ids[ex], area: area === '시험' ? null : area, mock: !!d.mock, imp: (d.imp && area === '기타') || area === '알림', examDay: !!d.examDay }
      const had = find('tasks', id)
      // 진도표 내용이 바뀌면 안 끝낸 할 일만 고침 (제목 · 시험 · 영역 · 표시)
      if (had) { if (!had.done && Object.keys(want).some((f) => (f === 'title' || f === 'examId' || f === 'area' ? had[f] ?? null : !!had[f]) !== want[f])) { put('tasks', { ...had, ...want }); fixed++ } return }
      put('tasks', { id, due, done: false, order: n, plan: p.id, ...want })
      added++
    })
    // 진도표에서 빠진 칸의 안 끝낸 할 일은 지움 (끝낸 건 기록으로 남김)
    for (const t of list('tasks')) if (t.plan === p.id && !t.done && !keep.has(t.id)) { remove('tasks', t.id); removed++ }
    // 교재: 예전 진도표로 넣은 것은 이어 씀 (진도 유지)
    // 모의고사 기록 → 시험 점수 (진도표가 관리: 없으면 넣고, 표가 바뀌면 고침)
    for (const sc of p.scores || []) {
      const id = `plan-${p.id}-score-${sc.id}`, had = find('scores', id)
      const rec = { examId: ids[sc.exam], date: sc.date, kind: sc.kind, parts: sc.parts, memo: sc.memo }
      if (!had) { put('scores', { id, ...rec }); scored++ }
      else if (JSON.stringify([had.examId, had.date, had.parts, had.memo]) !== JSON.stringify([rec.examId, rec.date, rec.parts, rec.memo])) { put('scores', { ...had, ...rec }); scored++ }
    }
    if (books) for (const m of p.materials || []) {
      const old = list('materials').find((x) => x.title === m.title)
      if (old) { if (old.examId !== ids[m.exam]) put('materials', { ...old, examId: ids[m.exam] }); continue }
      put('materials', { id: `plan-${p.id}-${m.id}`, title: m.title, unit: m.unit, total: m.total, current: 0, examId: ids[m.exam] })
    }
    if (goal && p.goalDaily) setSettings({ goalDaily: p.goalDaily })
  })
  return { added, removed, fixed, scored }
}

// 수정본 자동 반영: 이미 넣은 진도표가 있고, 이 기기에서 아직 이 버전을 반영하지 않았으면 안 끝낸 할 일 제목을 고치고 새 날짜를 넣음
// (하루 목표 · 교재는 건드리지 않음 · 기기마다 버전당 한 번)
export function autoApplyPlans() {
  const out = []
  for (const p of PLANS) {
    if (!list('tasks').some((t) => t.plan === p.id)) continue
    const key = 'x_plan_ver_' + p.id
    let seen = null; try { seen = localStorage.getItem(key) } catch {}
    if (seen === PLAN_SOURCE.version) continue
    const r = importPlan(p, { goal: false, books: false })
    try { localStorage.setItem(key, PLAN_SOURCE.version) } catch {}
    if (r.fixed || r.added || r.removed || r.scored) out.push(r)
  }
  return out
}
