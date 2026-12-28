// 한능검(한국사능력검정시험 심화 1급) 진도 달력 — 화면은 PlanCal 과 같이 씀
import PlanCal from './PlanCal.jsx'
import { toggleKh } from '../lib/data.js'
import { KH_DAYS, KH_HEAD, KH_SRC, KH_PH, KH_FOOT, KH_EXAM, khTag, khSteps, khId, khStudyDays } from '../lib/khs.js'

const C = { pre: 'kh', name: '한능검', title: '한능검 진도 달력', days: KH_DAYS, head: KH_HEAD, src: KH_SRC, ph: KH_PH, foot: KH_FOOT, exam: KH_EXAM, tag: khTag, steps: khSteps, id: khId, studyDays: khStudyDays, toggle: toggleKh, hi: (e) => e.t === 'm' }
export default function History() { return <PlanCal c={C} /> }
