import { useSongs } from '../../hooks/useSongs'
import { useArtists } from '../../hooks/useArtists'
import { useAlbums } from '../../hooks/useAlbums'
import { usePlaylists } from '../../hooks/usePlaylists'
import { Music2, Mic2, Disc3, ListMusic } from 'lucide-react'
import { Link } from 'react-router-dom'

function StatCard({ icon: Icon, label, count, to, color }) {
  return (
    <Link to={to} className="bg-[#111] border border-[#1a1a1a] rounded-2xl p-5 hover:border-[#333] transition-colors group">
      <div className="flex items-center justify-between mb-3">
        <div className="p-2 rounded-xl" style={{ backgroundColor: `${color}22` }}>
          <Icon size={20} style={{ color }} />
        </div>
      </div>
      <p className="text-2xl font-bold text-[#f5f5f5]">{count ?? '—'}</p>
      <p className="text-sm text-[#a0a0a0] mt-0.5">{label}</p>
    </Link>
  )
}

export default function AdminDashboard() {
  const { data: songs } = useSongs()
  const { data: artists } = useArtists()
  const { data: albums } = useAlbums()
  const { data: playlists } = usePlaylists()

  return (
    <div className="p-6 md:p-8">
      <h1 className="text-2xl font-bold text-[#f5f5f5] mb-6">Dashboard</h1>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={Music2} label="Songs" count={songs?.count} to="/admin/songs" color="#6366f1" />
        <StatCard icon={Mic2} label="Artists" count={artists?.count} to="/admin/artists" color="#ec4899" />
        <StatCard icon={Disc3} label="Albums" count={albums?.count} to="/admin/albums" color="#f59e0b" />
        <StatCard icon={ListMusic} label="Playlists" count={playlists?.count} to="/admin/playlists" color="#10b981" />
      </div>

      <div className="mt-8 bg-[#111] border border-[#1a1a1a] rounded-2xl p-5">
        <h2 className="text-sm font-semibold text-[#f5f5f5] mb-3">Quick Actions</h2>
        <div className="flex flex-wrap gap-2">
          {[
            { to: '/admin/songs', label: '+ Add Song' },
            { to: '/admin/artists', label: '+ Add Artist' },
            { to: '/admin/albums', label: '+ Add Album' },
            { to: '/admin/playlists', label: '+ Add Playlist' },
            { to: '/admin/sections', label: 'Manage Homepage' },
          ].map(a => (
            <Link key={a.to} to={a.to} className="px-4 py-2 bg-[#1a1a1a] hover:bg-[#2a2a2a] text-[#f5f5f5] text-sm rounded-xl transition-colors">
              {a.label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
