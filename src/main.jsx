import { createRoot } from 'react-dom/client'
import './styles/tokens.css'
import './styles/app.css'
import './styles/pencil.css'
import App from './App.jsx'
import { loadState } from './store/store.js'
import { loadFont, applyTextScale } from './lib/fonts.js'
import { seedDemo } from './lib/seed.js'
import { go } from './lib/nav.js'
import { seedMocks, migrateChecks, toggleDay } from './lib/data.js'
import { toast } from './components/toast.js'

async function boot() {
  applyTextScale()
  await Promise.all([loadState(), loadFont()])
  const q = new URLSearchParams(location.search)
  if (q.has('demo')) seedDemo()
  seedMocks(); migrateChecks()
  // 위젯 링크: ?go=탭.세그먼트 · ?done=YYYY-MM-DD (누르면 그날 끝냄 · 다시 누르면 취소)
  const g = q.get('go'); if (g) { const [tab, seg] = g.split('.'); go(tab, seg) }
  const dn = q.get('done')
  if (/^\d{4}-\d{2}-\d{2}$/.test(dn || '')) { const on = toggleDay(dn, { quiet: true }); setTimeout(() => toast(`${+dn.slice(5, 7)}/${+dn.slice(8)} ${on ? '끝냄' : '끝냄 취소'}`, { label: '되돌리기', fn: () => toggleDay(dn, { quiet: true }) }), 400) }
  if (q.toString()) history.replaceState(null, '', location.pathname)
  createRoot(document.getElementById('root')).render(<App />)
  if ('serviceWorker' in navigator && import.meta.env.PROD) navigator.serviceWorker.register('./sw.js').catch(() => {})
}
boot()
