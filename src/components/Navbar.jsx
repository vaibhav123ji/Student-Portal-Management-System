import { useAuth } from '../utils/AuthContext'

export default function Navbar({ title, subtitle }) {
  const { user, logout } = useAuth()

  return (
    <header className="sticky top-0 z-10 bg-paper/90 backdrop-blur border-b border-border">
      <div className="flex items-center justify-between px-6 md:px-10 py-5">
        <div>
          <p className="label-eyebrow">{subtitle}</p>
          <h2 className="text-2xl font-display text-navy-800 mt-0.5">{title}</h2>
        </div>

        <div className="flex items-center gap-4">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-semibold text-ink-900">{user?.name}</p>
            <p className="text-xs text-ink-500">{user?.role}</p>
          </div>
          <div className="w-9 h-9 rounded-full bg-navy-700 text-gold-300 flex items-center justify-center font-display text-sm">
            {user?.name?.[0] ?? 'A'}
          </div>
          <button
            onClick={logout}
            className="text-sm font-medium text-ink-500 hover:text-danger transition-colors border border-border rounded-md px-3 py-1.5 hover:border-danger/40"
          >
            Sign out
          </button>
        </div>
      </div>
    </header>
  )
}
