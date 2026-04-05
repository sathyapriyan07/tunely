import { Link, NavLink, useNavigate } from 'react-router-dom'
import { Search, Sun, Moon, Music2, LayoutDashboard } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'
import { useAuth } from '../context/AuthContext'

export default function Navbar() {
  const { theme, toggle } = useTheme()
  const { user, isAdmin } = useAuth()
  const navigate = useNavigate()

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/search', label: 'Search' },
  ]

  return (
    <header className="sticky top-0 z-50 bg-[#0f0f0f]/80 backdrop-blur-xl border-b border-[#1a1a1a]">
      <div className="max-w-screen-xl mx-auto px-4 md:px-8 h-16 flex items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-2 font-bold text-lg text-[#f5f5f5] flex-shrink-0">
          <Music2 size={22} className="text-[#6366f1]" />
          <span className="hidden sm:block">Melodex</span>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map(l => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === '/'}
              className={({ isActive }) =>
                `px-4 py-2 rounded-full text-sm font-medium transition-colors ${isActive ? 'bg-[#1a1a1a] text-white' : 'text-[#a0a0a0] hover:text-white'}`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button onClick={() => navigate('/search')} className="p-2 rounded-full hover:bg-[#1a1a1a] text-[#a0a0a0] hover:text-white transition-colors">
            <Search size={18} />
          </button>
          <button onClick={toggle} className="p-2 rounded-full hover:bg-[#1a1a1a] text-[#a0a0a0] hover:text-white transition-colors">
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          {isAdmin && (
            <Link to="/admin" className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#6366f1] hover:bg-[#4f46e5] text-white text-xs font-semibold transition-colors">
              <LayoutDashboard size={14} />
              <span className="hidden sm:block">Admin</span>
            </Link>
          )}
          {!user && (
            <Link to="/admin/login" className="px-3 py-1.5 rounded-full border border-[#333] text-[#a0a0a0] hover:text-white hover:border-[#555] text-xs font-medium transition-colors">
              Sign In
            </Link>
          )}
        </div>
      </div>
    </header>
  )
}
