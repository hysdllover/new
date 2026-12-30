// 상용한자 (교재: 1214자 · 준비마당 → 첫째마당 기본 부수 · 상형자 → 둘째마당 7마디 주제별 파생)
// 지금은 N4 · N5 한자만 (책의 JLPT 급수 표시가 N4인 한자 — N5 한자도 N4로 표시됨): 12/17 학습법 · 12/18 준비마당 → 하루 한 과에서 N4 한자만
// 7일째는 순환 복습 → 1회독 끝나면 마디별 2 · 3회독 → Claude 퀴즈 (7/3까지) · 특별 보너스(24법칙)는 지금은 뺌
// 일본어 탭 날마다 아래에 붙음 (체크는 한끝과 따로 — kj:날짜)
import { JP_EXAM } from './jlpt.js'

export const KJ_START = '2026-12-17'
// 못 한 날: 그날 분량은 다음 날로 (뒤 일정이 하루씩 밀리고 끝은 7/3 그대로 — 퀴즈 날이 줄어듦)
export const KJ_MISSED = new Set(['2026-12-22', '2026-12-26', '2026-12-27'])
export const KJ_BOOK = '상용한자 교재 (1214자)'
// [마당 · 마디, 과 번호, 과 이름, 시작 쪽] — 끝 쪽은 다음 과 시작 - 1
const L = [
  ['학습법', '', '일본어 한자, 어떻게 공부해야 하나요?', 13],
  ['준비마당', '01', '음독과 훈독', 24], ['준비마당', '02', '획순 기본 10원칙', 28],
  ['첫째마당', '01', '숫자', 32], ['첫째마당', '02', '자연', 38], ['첫째마당', '03', '동물', 48], ['첫째마당', '04', '신체', 57], ['첫째마당', '05', '동작', 67], ['첫째마당', '06', '도구', 74], ['첫째마당', '07', '사회', 87], ['첫째마당', '08', '상태', 95],
  ['자연 II', '09', '日·夕의 파생', 107], ['자연 II', '10', '艹의 파생', 119], ['자연 II', '11', '木·氏의 파생', 128], ['자연 II', '12', '禾·米의 파생', 140], ['자연 II', '13', '田의 파생', 146], ['자연 II', '14', '土·金·気·火의 파생', 155], ['자연 II', '15', '水·雨·合·泉의 파생', 165],
  ['동물 II', '16', '牛·羊의 파생', 177], ['동물 II', '17', '兎·巴·也의 파생', 185], ['동물 II', '18', '隹·羽·鳥·虫의 파생', 189], ['동물 II', '19', '貝의 파생', 197],
  ['신체·감각 II', '20', '亠·頁·首의 파생', 203], ['신체·감각 II', '21', '目의 파생', 210], ['신체·감각 II', '22', '言·曰의 파생', 216], ['신체·감각 II', '23', '手·彐의 파생', 229], ['신체·감각 II', '24', '又·皮의 파생', 237], ['신체·감각 II', '25', '爪·勹의 파생', 245], ['신체·감각 II', '26', '寸·才의 파생', 254], ['신체·감각 II', '27', '尸·骨·歹·心의 파생', 261],
  ['무기 II', '28', '力·刀의 파생', 269], ['무기 II', '29', '弓·矢의 파생', 280], ['무기 II', '30', '弋의 파생', 287], ['무기 II', '31', '乂의 파생', 297], ['무기 II', '32', '干·矛·斤의 파생', 304],
  ['생활 II', '33', '宀의 파생', 314], ['생활 II', '34', '門·戸·片의 파생', 325], ['생활 II', '35', '几·西·皿·匕·臼의 파생', 331], ['생활 II', '36', '幺·衣의 파생', 340], ['생활 II', '37', '丁·工·尺의 파생', 349], ['생활 II', '38', '井·用의 파생', 357], ['생활 II', '39', '車·方·占의 파생', 365],
  ['사회 II', '40', '人의 파생', 374], ['사회 II', '41', '耂·女·兄·了의 파생', 385], ['사회 II', '42', '厶·己의 파생', 395], ['사회 II', '43', '王·玉·主의 파생', 404], ['사회 II', '44', '士·臣·司·史의 파생', 415], ['사회 II', '45', '示·且·比·北·非의 파생', 425],
  ['동작·상태 II', '46', '十·廿·其의 파생', 435], ['동작·상태 II', '47', '大·中·小의 파생', 443], ['동작·상태 II', '48', '高·尚·長의 파생', 451], ['동작·상태 II', '49', '止·艮의 파생', 458], ['동작·상태 II', '50', '巳·立의 파생', 467], ['동작·상태 II', '51', '夂·癶·彳·走의 파생', 477],
  ['특별 보너스', '', '한일 한자음 대응관계 24법칙', 489],
]
const END = 488 // 51과 끝 (특별 보너스 p.489~ 는 지금은 안 함)

// 1회독: 학습법 · 준비마당은 읽기, 그 뒤는 하루 한 과 (N4 표시 한자만)
function firstPass() {
  const out = []
  L.filter((x) => x[0] !== '특별 보너스').forEach(([g, no, name, a], i, A) => out.push({ g, no, name, a, b: (A[i + 1]?.[3] || END + 1) - 1, read: !no || g === '준비마당' }))
  const p = out.findIndex((u) => u.g === '준비마당')
  out.splice(p, 2, { g: '준비마당', no: '01–02', name: '음독과 훈독 · 획순 기본 10원칙', a: out[p].a, b: out[p + 1].b, read: true })
  return out
}
// 2 · 3회독 (마디 단위, N4 한자만)
const SECOND = [['첫째마당', '01–04 숫자 · 자연 · 동물 · 신체'], ['첫째마당', '05–08 동작 · 도구 · 사회 · 상태'], ['자연 II', '09–12'], ['자연 II', '13–15'], ['동물 II', '16–19'], ['신체·감각 II', '20–23'], ['신체·감각 II', '24–27'], ['무기 II', '28–32'], ['생활 II', '33–36'], ['생활 II', '37–39'], ['사회 II', '40–42'], ['사회 II', '43–45'], ['동작·상태 II', '46–48'], ['동작·상태 II', '49–51']]

const pad = (n) => String(n).padStart(2, '0')
const nextK = (k) => { const d = new Date(+k.slice(0, 4), +k.slice(5, 7) - 1, +k.slice(8) + 1); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}` }
const N4 = 'N4 · N5 한자만'

// 날마다: { k, t: s(진도) · r(복습) · v(2 · 3회독) · n(퀴즈), tx(짧게), rg(범위), st(할 일, 합 30분) }
const buildKj = (MISS) => {
  const out = [], end = '2027-07-03' // 시험 전날까지
  let k = KJ_START, c = 0
  const add = (x) => { while (MISS.has(k)) { out.push({ k, t: 'x', sh: '못 함', tx: '못 함', rg: '못 함', st: ['이 날 분량은 다음 날로 밀었어요'] }); k = nextK(k) } out.push({ k, ...x }); k = nextK(k); c++ }
  const review = (what) => { add({ t: 'r', tx: '한자 순환 복습', sh: '순환 복습', rg: `${what} · ${N4}`, st: [`15분 · ${what}: N4 · N5 한자 핵심정리 소책자로 다시 보기 (음독 1순위 위주)`, '10분 · 뜻 가리고 읽기 → 틀린 한자만 본문', '5분 · 헷갈리는 한자 짝 표시'] }); c = 0 }
  let since = []
  for (const u of firstPass()) {
    if (c === 6) { review(since.length ? `이번 주 ${since[0]}–${since.at(-1)}과` : '이번 주 범위'); since = [] }
    const label = u.no ? `${u.no} ${u.name}` : u.name, pg = `p.${u.a}–${u.b}`
    const st = u.read
      ? [`25분 · ${u.g} ${label} 읽기 (${pg})`, '5분 · 기억할 규칙 · 예시만 표시']
      : ['5분 · 어제 한자 음독 1순위 단어만 다시 보기', `20분 · ${u.g} ${label} (${pg}): N4 표시 한자만 골라 원리 → 훈음 → 음독 · 훈독 단어`, '5분 · 오늘 한자 뜻 가리고 읽기 · 확인문제는 N4 한자 문제만']
    add({ t: 's', sh: u.read ? (u.no ? '준비마당' : '학습법') : `${u.no} ${u.name.replace('의 파생', '')}`, tx: u.read ? `한자 ${u.no ? u.g : '학습법'}` : `한자 ${u.no}`, rg: u.read ? `${u.g} ${label} · ${pg}` : `${u.g} ${label} · ${pg} · ${N4}`, st })
    if (!u.read) since.push(u.no)
  }
  review('1회독 끝 · 전체 훑기')
  let i = 0
  while (k <= end) {
    if (c === 6) { review('이번 주 범위'); continue }
    const R = Math.floor(i / SECOND.length)
    if (R < 2) { const [g, r] = SECOND[i % SECOND.length]; add({ t: 'v', sh: `${R + 2}회독 ${r.split(' ')[0]}`, tx: `한자 ${R + 2}회독 ${g}`, rg: `${g} ${r} · ${N4}`, st: [`20분 · ${g} ${r}: N4 · N5 한자 핵심정리 소책자 → 모르는 한자만 본문`, '10분 · 그 범위 N4 한자 확인문제 다시'] }) }
    else add({ t: 'n', sh: 'N4 퀴즈', tx: '한자 N4 퀴즈', rg: `N4 · N5 한자 읽기 · 쓰기 퀴즈 (${SECOND[i % SECOND.length][0]} ${SECOND[i % SECOND.length][1]})`, st: [`20분 · Claude에게 N4 한자 퀴즈 요청: ${SECOND[i % SECOND.length][0]} ${SECOND[i % SECOND.length][1]}`, '10분 · 틀린 한자만 본문 다시'] })
    i++
  }
  return out.filter((d) => d.k < JP_EXAM.k)
}
export const KJ_DAYS = buildKj(KJ_MISSED)
const ofDays = (days) => { const by = Object.fromEntries(days.map((d) => [d.k, d])); return (k) => (by[k]?.t === 'x' && !by[k].auto ? null : by[k] || null) } // 못 한 날은 없음으로 (체크 없어서 밀린 날은 체크할 수 있게 둠)
export const kjOf = ofDays(KJ_DAYS)
// 체크 반영 (KJ_AUTO 부터): 지난 날에 한자 끝냄 체크가 없으면 못 한 날로 보고 그 과부터 다음 날로
export const KJ_AUTO = '2026-12-28'
const memo = new Map()
export function kjPlan(done, t0) {
  const key = t0 + '|' + Object.keys(done).filter((id) => id.startsWith('kj:') && id.slice(3) >= KJ_AUTO && id.slice(3) < t0).sort().join()
  if (memo.has(key)) return memo.get(key)
  const M = new Set(KJ_MISSED)
  let days = KJ_DAYS
  for (let k = KJ_AUTO; k < t0; k = nextK(k)) {
    const d = days.find((x) => x.k === k)
    if (d && d.t !== 'x' && !done['kj:' + k]) { M.add(k); days = buildKj(M) }
  }
  const miss = new Set([...M].filter((k) => !KJ_MISSED.has(k)))
  if (miss.size) days = days.map((d) => (miss.has(d.k) ? { ...d, auto: 1, sh: '못 함 (체크 없음)', rg: '못 함 (체크 없음)', st: ['끝냄 체크가 없어서 이 날 과는 다음 날로 — 했으면 체크하면 원래대로'] } : d))
  const r = { days, of: days === KJ_DAYS ? kjOf : ofDays(days), miss: [...miss] }
  if (memo.size > 20) memo.clear()
  memo.set(key, r); return r
}
export const kjId = (k) => 'kj:' + k // 끝냄 체크 (checks 컬렉션, 한끝 체크와 따로)
export const KJ_FIRST_END = [...KJ_DAYS].reverse().find((d) => d.t === 's').k // 1회독 끝나는 날
