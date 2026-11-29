// 둘러보기 데이터 (?demo · 화면 점검용) — 이 기기 데이터를 바꿈: 지난 날 몇 개 끝냄 + 고친 날 하나
import { batch, put, replaceAll } from '../store/store.js'
import { DEFAULT_SETTINGS } from '../store/schema.js'
import { BASE } from './plan.js'
import { today } from './date.js'

export function seedDemo() {
  const t0 = today()
  batch(() => {
    replaceAll({})
    put('settings', { ...DEFAULT_SETTINGS })
    BASE.filter((d) => d.k < t0 && d.ty !== 'exam').slice(0, 4).forEach((d) => put('checks', { id: d.k, done: true }))
  })
}
