import { useSongs } from '../../hooks/useSongs'
import { useArtists } from '../../hooks/useArtists'
import { useAlbums } from '../../hooks/useAlbums'
import { usePlaylists } from '../../hooks/usePlaylists'
import { Music2, Mic2, Disc3, ListMusic, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

function StatCard({ icon: Icon, label, count, to, color, bg }) {
  return (
    <Link
      to={to}
      className="group bg-[#161616] border border-white/[0.07] rounded-2xl p-5 hover:border-white/12 transition-all duration-300 hover:shadow-lg"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: bg }}>
          <Icon size={18} style={{ color }} />
        </div>
        <ArrowRight size={15} className="text-[#48484a] group-hover:text-[#8e8e93] group-hover:translate-x-0.5 transition-all duration-200" />
      </div>
      <p className="text-2xl font-bold text-[#f2f2f7] tabular-nums">{count ?? '—'}</p>
      <p className="text-sm text-[#8e8e93] mt-0.5 font-medium">{label}</p>
    </Link>
  )
}

const quickActions = [
  { to: '/admin/songs', label: 'Add Song', icon: Music2 },
  { to: '/admin/artists', label: 'Add Artist', icon: Mic2 },
  { to: '/admin/albums', label: 'Add Album', icon: Disc3 },
  { to: '/admin/playlists', label: 'Add Playlist', icon: ListMusic },
]

export default function AdminDashboard() {
  const { data: songs } = useSongs()
  const { data: artists } = useArtists()
  const { data: albums } = useAlbums()
  const { data: playlists } = usePlaylists()

  return (
    <div className="p-6 md:p-8 max-w-4xl">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-[#f2f2f7] tracking-tight">Dashboard</h1>
        <p className="text-sm text-[#8e8e93] mt-1">Manage your music library</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
        <StatCard icon={Music2} label="Songs" count={songs?.count} to="/admin/songs" color="#fa2d55" bg="rgba(250,45,85,0.12)" />
        <StatCard icon={Mic2} label="Artists" count={artists?.count} to="/admin/artists" color="#bf5af2" bg="rgba(191,90,242,0.12)" />
        <StatCard icon={Disc3} label="Albums" count={albums?.count} to="/admin/albums" color="#ff9f0a" bg="rgba(255,159,10,0.12)" />
        <StatCard icon={ListMusic} label="Playlists" count={playlists?.count} to="/admin/playlists" color="#30d158" bg="rgba(48,209,88,0.12)" />
      </div>

      <div className="bg-[#161616] border border-white/[0.07] rounded-2xl p-5">
        <h2 className="text-sm font-semibold text-[#f2f2f7] mb-4">Quick Actions</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {quickActions.map(({ to, label, icon: Icon }) => (
            <Link
              key={to}
              to={to}
              className="flex items-center gap-2.5 px-4 py-3 bg-white/4 hover:bg-white/8 rounded-xl text-sm font-medium text-[#8e8e93] hover:text-[#f2f2f7] transition-all duration-200 group"
            >
              <Icon size={15} className="text-[#fa2d55] flex-shrink-0" />
              {label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
