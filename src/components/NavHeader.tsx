import { NavLink } from 'react-router-dom'
import { currentPlayer } from '../data/mockProfiles'

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/standings', label: 'Standings', end: false },
  { to: `/profile/${currentPlayer.id}`, label: 'Profile', end: false },
]

export function NavHeader() {
  return (
    <header className="sticky top-0 z-20 border-b border-slate-800/90 bg-[#0b1017]/90 pt-[env(safe-area-inset-top)] backdrop-blur-md">
      <div className="mx-auto flex max-w-3xl items-center justify-between gap-3 px-4 py-2.5 sm:px-6 sm:py-3">
        <NavLink
          to="/"
          className="text-base font-semibold tracking-tight text-slate-50"
        >
          Competrix
        </NavLink>
        <nav className="flex items-center gap-0.5">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) =>
                `rounded-md px-2.5 py-2 text-sm font-medium transition sm:px-3 ${
                  isActive
                    ? 'bg-slate-800 text-teal-300'
                    : 'text-slate-400 hover:bg-slate-800/60 hover:text-slate-200'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  )
}
