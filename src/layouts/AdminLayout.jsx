import { useState } from 'react'
import { Outlet, NavLink, Link } from 'react-router-dom'
import { Music2, LayoutDashboard, Mic2, Disc3, ListMusic, Radio, Layers, LogOut, Menu, X, ChevronRight } from 'lucide-react'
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
  const [mobileOpen, setMobileOpen] = useState(false)

  const handleSignOut = async () => {
    await authService.signOut()
    navigate('/admin/login')
  }

  const SidebarContent = () => (
    <>
      <div className="flex items-center gap-2.5 px-5 py-4 border-b border-white/[0.06]">
        <div className="w-7 h-7 rounded-lg bg-[#fa2d55] flex items-center justify-center shadow-lg shadow-[#fa2d55]/30 flex-shrink-0">
          <Music2 size={15} className="text-white" />
        </div>
        <div>
          <p className="text-sm font-bold text-[#f2f2f7] tracking-tight">Tunely</p>
          <p className="text-[10px] text-[#8e8e93]">Admin Panel</p>
        </div>
      </div>

      <nav className="flex-1 py-3 px-2 space-y-0.5 overflow-y-auto">
        {navItems.map(({ to, icon: Icon, label, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            onClick={() => setMobileOpen(false)}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group ${
                isActive
                  ? 'bg-[#fa2d55]/15 text-[#fa2d55]'
                  : 'text-[#8e8e93] hover:bg-white/5 hover:text-[#f2f2f7]'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <Icon size={16} className={isActive ? 'text-[#fa2d55]' : ''} />
                <span className="flex-1">{label}</span>
                {isActive && <ChevronRight size={14} className="text-[#fa2d55] opacity-60" />}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="p-3 border-t border-white/[0.06]">
        <Link
          to="/"
          className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-[#8e8e93] hover:bg-white/5 hover:text-[#f2f2f7] transition-all duration-200 mb-0.5"
        >
          <Music2 size={16} />
          View Site
        </Link>
        <button
          onClick={handleSignOut}
          className="flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-sm text-[#8e8e93] hover:bg-red-500/10 hover:text-red-400 transition-all duration-200"
        >
          <LogOut size={16} />
          Sign Out
        </button>
      </div>
    </>
  )

  return (
    <div className="min-h-screen bg-[#0a0a0a] flex">
      {/* Desktop sidebar */}
      <aside className="hidden md:flex w-56 flex-shrink-0 bg-[#111111] border-r border-white/[0.06] flex-col fixed top-0 bottom-0 left-0 z-40">
        <SidebarContent />
      </aside>

      {/* Mobile sidebar overlay */}
      {mobileOpen && (
        <div className="md:hidden fixed inset-0 z-50 flex">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setMobileOpen(false)} />
          <aside className="relative w-64 bg-[#111111] border-r border-white/[0.06] flex flex-col h-full z-10">
            <button
              onClick={() => setMobileOpen(false)}
              className="absolute top-4 right-4 p-1.5 rounded-lg hover:bg-white/8 text-[#8e8e93]"
            >
              <X size={18} />
            </button>
            <SidebarContent />
          </aside>
        </div>
      )}

      {/* Main content */}
      <div className="flex-1 md:ml-56 flex flex-col min-h-screen">
        {/* Mobile top bar */}
        <div className="md:hidden flex items-center gap-3 px-4 py-3 glass border-b border-white/[0.06] sticky top-0 z-30">
          <button
            onClick={() => setMobileOpen(true)}
            className="p-2 rounded-xl hover:bg-white/8 text-[#8e8e93] hover:text-[#f2f2f7] transition-colors"
          >
            <Menu size={20} />
          </button>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-md bg-[#fa2d55] flex items-center justify-center">
              <Music2 size={13} className="text-white" />
            </div>
            <span className="text-sm font-bold text-[#f2f2f7]">Admin</span>
          </div>
        </div>

        <div className="flex-1 overflow-auto">
          <Outlet />
        </div>
      </div>
    </div>
  )
}
