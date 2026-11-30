import { Suspense, lazy, useEffect, useState } from 'react'
import Shop from './pages/Shop'

// Admin and QR pages load only when opened, so the customer site stays fast.
const Admin = lazy(() => import('./pages/Admin'))
const QrPage = lazy(() => import('./pages/QrPage'))

function useHash() {
  const [hash, setHash] = useState(window.location.hash)
  useEffect(() => {
    const onChange = () => {
      setHash(window.location.hash)
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])
  return hash
}

export default function App() {
  const hash = useHash()
  return (
    <Suspense fallback={<div className="p-10 text-center text-brand-700">लोड हो रहा है…</div>}>
      {hash.startsWith('#/admin') ? <Admin /> : hash.startsWith('#/qr') ? <QrPage /> : <Shop />}
    </Suspense>
  )
}
