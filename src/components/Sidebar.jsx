import { NavLink } from 'react-router-dom'

const links = [
  { to: '/', label: 'Dashboard', icon: DashboardIcon, end: true },
  { to: '/students', label: 'Students', icon: StudentsIcon },
  { to: '/students/new', label: 'Add Student', icon: AddIcon },
]

export default function Sidebar() {
  return (
    <aside className="hidden md:flex md:flex-col w-64 shrink-0 bg-navy-800 text-white min-h-screen sticky top-0">
      <div className="px-6 py-7 border-b border-white/10">
        <p className="label-eyebrow text-gold-300">Registrar's Office</p>
        <h1 className="font-display text-xl text-white leading-snug mt-1">
          Student Portal
          <br />Management System
        </h1>
      </div>

      <nav className="flex-1 px-3 py-6 space-y-1">
        {links.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `group flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-colors border-l-2 ${
                isActive
                  ? 'bg-white/10 border-gold-500 text-white'
                  : 'border-transparent text-white/65 hover:text-white hover:bg-white/5'
              }`
            }
          >
            <Icon className="w-[18px] h-[18px] shrink-0" />
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="px-6 py-5 border-t border-white/10">
        <p className="text-[11px] text-white/40 leading-relaxed">
          Academic Year 2025&ndash;26
        </p>
      </div>
    </aside>
  )
}

function DashboardIcon(props) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" {...props}>
      <rect x="2.5" y="2.5" width="6.5" height="6.5" rx="1" />
      <rect x="11" y="2.5" width="6.5" height="4" rx="1" />
      <rect x="11" y="9" width="6.5" height="8.5" rx="1" />
      <rect x="2.5" y="11.5" width="6.5" height="6" rx="1" />
    </svg>
  )
}
function StudentsIcon(props) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" {...props}>
      <circle cx="10" cy="6.5" r="3.25" />
      <path d="M3.5 17c0-3.4 2.9-6 6.5-6s6.5 2.6 6.5 6" strokeLinecap="round" />
    </svg>
  )
}
function AddIcon(props) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" {...props}>
      <circle cx="10" cy="10" r="7.5" />
      <path d="M10 6.5v7M6.5 10h7" strokeLinecap="round" />
    </svg>
  )
}
