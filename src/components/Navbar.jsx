import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom'
import { Search, Sun, Moon, Music2, LayoutDashboard, Home } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'
import { useAuth } from '../context/AuthContext'

export default function Navbar() {
  const { theme, toggle } = useTheme()
  const { user, isAdmin } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const navLinks = [
    { to: '/', label: 'Home', icon: Home },
    { to: '/search', label: 'Search', icon: Search },
  ]

  return (
    <>
      {/* Desktop top navbar */}
      <header className="sticky top-0 z-50 glass border-b border-white/[0.06]">
        <div className="max-w-screen-xl mx-auto px-6 md:px-10 h-14 flex items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-2.5 font-bold text-base text-[#f2f2f7] flex-shrink-0 tracking-tight">
            <div className="w-7 h-7 rounded-lg bg-[#fa2d55] flex items-center justify-center shadow-lg shadow-[#fa2d55]/30">
              <Music2 size={15} className="text-white" />
            </div>
            <span className="hidden sm:block">Tunely</span>
          </Link>

          <nav className="hidden md:flex items-center gap-0.5">
            {navLinks.map(l => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === '/'}
                className={({ isActive }) =>
                  `px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? 'bg-white/10 text-[#f2f2f7]'
                      : 'text-[#8e8e93] hover:text-[#f2f2f7] hover:bg-white/5'
                  }`
                }
              >
                {l.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-1.5">
            <button
              onClick={toggle}
              className="p-2 rounded-full hover:bg-white/8 text-[#8e8e93] hover:text-[#f2f2f7] transition-all duration-200"
            >
              {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
            </button>
            {isAdmin && (
              <Link
                to="/admin"
                className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#fa2d55] hover:bg-[#e0193f] text-white text-xs font-semibold transition-all duration-200 shadow-md shadow-[#fa2d55]/25"
              >
                <LayoutDashboard size={13} />
                <span className="hidden sm:block">Admin</span>
              </Link>
            )}
            {!user && (
              <Link
                to="/admin/login"
                className="px-3.5 py-1.5 rounded-full border border-white/10 text-[#8e8e93] hover:text-[#f2f2f7] hover:border-white/20 text-xs font-medium transition-all duration-200"
              >
                Sign In
              </Link>
            )}
          </div>
        </div>
      </header>

      {/* Mobile bottom nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 glass border-t border-white/[0.06] pb-safe">
        <div className="flex items-center justify-around px-2 py-2">
          {navLinks.map(({ to, label, icon: Icon }) => {
            const isActive = to === '/' ? location.pathname === '/' : location.pathname.startsWith(to)
            return (
              <Link
                key={to}
                to={to}
                className={`flex flex-col items-center gap-0.5 px-5 py-1.5 rounded-xl transition-all duration-200 ${
                  isActive ? 'text-[#fa2d55]' : 'text-[#8e8e93]'
                }`}
              >
                <Icon size={22} strokeWidth={isActive ? 2.5 : 1.8} />
                <span className="text-[10px] font-medium">{label}</span>
              </Link>
            )
          })}
          {isAdmin && (
            <Link
              to="/admin"
              className={`flex flex-col items-center gap-0.5 px-5 py-1.5 rounded-xl transition-all duration-200 ${
                location.pathname.startsWith('/admin') ? 'text-[#fa2d55]' : 'text-[#8e8e93]'
              }`}
            >
              <LayoutDashboard size={22} strokeWidth={location.pathname.startsWith('/admin') ? 2.5 : 1.8} />
              <span className="text-[10px] font-medium">Admin</span>
            </Link>
          )}
        </div>
      </nav>
    </>
  )
}
