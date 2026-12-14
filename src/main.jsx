import { createRoot } from 'react-dom/client'
import './styles/tokens.css'
import './styles/app.css'
import './styles/pencil.css'
import App from './App.jsx'
import { loadState, settings, setSettings } from './store/store.js'
import { loadFont, applyTextScale, fontInfo } from './lib/fonts.js'
import { seedDemo } from './lib/seed.js'
import { go } from './lib/nav.js'
import { seedMocks, migrateChecks, toggleJp, toggleKh } from './lib/data.js'
import { toast } from './components/toast.js'

async function boot() {
  applyTextScale()
  await Promise.all([loadState(), loadFont()])
  const q = new URLSearchParams(location.search)
  if (q.has('demo')) seedDemo()
  seedMocks(); migrateChecks()
  { const ps = fontInfo()?.ps; if (ps && !settings().widgetFont) setSettings({ widgetFont: ps }) } // 위젯도 앱 글꼴로 (이름만 넘김)
  // 위젯 링크: ?go=탭.세그먼트 · ?done=YYYY-MM-DD (누르면 그날 일본어 끝냄 · 다시 누르면 취소) · ?khdone= (한능검)
  const g = q.get('go'); if (g) { const [tab, seg] = g.split('.'); go(tab, seg) }
  const dn = q.get('done')
  if (/^\d{4}-\d{2}-\d{2}$/.test(dn || '')) { go('jp'); const on = toggleJp(dn, { quiet: true }); setTimeout(() => toast(`일본어 ${+dn.slice(5, 7)}月${+dn.slice(8)}日 ${on ? '끝냄' : '끝냄 취소'}`, { label: '되돌리기', fn: () => toggleJp(dn, { quiet: true }) }), 400) }
  const kd = q.get('khdone') // 위젯 한능검 줄: 그날 한능검 끝냄
  if (/^\d{4}-\d{2}-\d{2}$/.test(kd || '')) { go('kh'); toggleKh(kd) }
  if (q.toString()) history.replaceState(null, '', location.pathname)
  createRoot(document.getElementById('root')).render(<App />)
  if ('serviceWorker' in navigator && import.meta.env.PROD) {
    // 새 버전: 홈 화면 앱을 다시 볼 때마다 확인 → 새 서비스 워커가 켜지면 새로 고침 (고치는 중이면 다음에 앱을 다시 볼 때)
    const had = !!navigator.serviceWorker.controller
    let pending = false
    const reload = () => { if (document.querySelector('.sheet')) pending = true; else location.reload() }
    navigator.serviceWorker.addEventListener('controllerchange', () => { if (had) reload() })
    navigator.serviceWorker.register('./sw.js').then((reg) => {
      document.addEventListener('visibilitychange', () => { if (document.visibilityState !== 'visible') return; if (pending) return location.reload(); reg.update().catch(() => {}) })
    }).catch(() => {})
  }
}
boot()
