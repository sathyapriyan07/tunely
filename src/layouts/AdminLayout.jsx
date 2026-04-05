import { Outlet, NavLink, Link } from 'react-router-dom'
import { Music2, LayoutDashboard, Mic2, Disc3, ListMusic, Radio, Layers, LogOut } from 'lucide-react'
import { authService } from '../services/auth'
import { useNavigate } from 'react-router-dom'

const navItems = [
  { to: '/admin', icon: LayoutDashboard, label: 'Dashboard', end: true },
  { to: '/admin/songs', icon: Music2, label: 'Songs' },
  { to: '/admin/artists', icon: Mic2, label: 'Artists' },
  { to: '/admin/albums', icon: Disc3, label: 'Albums' },
  { to: '/admin/playlists', icon: ListMusic, label: 'Playlists' },
  { to: '/admin/sections', icon: Layers, label: 'Sections' },
  { to: '/admin/platforms', icon: Radio, label: 'Platforms' },
]

export default function AdminLayout() {
  const navigate = useNavigate()

  const handleSignOut = async () => {
    await authService.signOut()
    navigate('/admin/login')
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] flex">
      {/* Sidebar */}
      <aside className="w-56 flex-shrink-0 bg-[#111] border-r border-[#1a1a1a] flex flex-col">
        <Link to="/" className="flex items-center gap-2 px-5 py-5 font-bold text-[#f5f5f5] border-b border-[#1a1a1a]">
          <Music2 size={20} className="text-[#6366f1]" />
          Melodex
        </Link>
        <nav className="flex-1 py-4 space-y-0.5 px-2">
          {navItems.map(({ to, icon: Icon, label, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${isActive ? 'bg-[#6366f1] text-white' : 'text-[#a0a0a0] hover:bg-[#1a1a1a] hover:text-white'}`
              }
            >
              <Icon size={16} />
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="p-3 border-t border-[#1a1a1a]">
          <button
            onClick={handleSignOut}
            className="flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-sm text-[#a0a0a0] hover:bg-[#1a1a1a] hover:text-white transition-colors"
          >
            <LogOut size={16} />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 overflow-auto">
        <Outlet />
      </div>
    </div>
  )
}
