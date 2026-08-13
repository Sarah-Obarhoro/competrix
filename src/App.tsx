import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { NavHeader } from './components/NavHeader'
import { Dashboard } from './pages/Dashboard'
import { Standings } from './pages/Standings'
import { ProfileDetail } from './pages/ProfileDetail'

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-dvh bg-[#0b1017] text-slate-100 pb-[env(safe-area-inset-bottom)]">
        <NavHeader />
        <main className="pb-4">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/standings" element={<Standings />} />
            <Route path="/profile/:id" element={<ProfileDetail />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  )
}
