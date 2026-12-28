// 입학 전 파이썬 진도 달력 — 화면은 PlanCal 과 같이 씀
import PlanCal from './PlanCal.jsx'
import { togglePy } from '../lib/data.js'
import { PY_DAYS, PY_HEAD, PY_SRC, PY_PH, PY_FOOT, PY_EXAM, pyTag, pySteps, pyId, pyStudyDays } from '../lib/py.js'

const C = { pre: 'py', name: '파이썬', title: '파이썬 진도 달력', days: PY_DAYS, head: PY_HEAD, src: PY_SRC, ph: PY_PH, foot: PY_FOOT, exam: PY_EXAM, tag: pyTag, steps: pySteps, id: pyId, studyDays: pyStudyDays, toggle: togglePy, hi: (e) => e.t === 'p' }
export default function Python() { return <PlanCal c={C} /> }
