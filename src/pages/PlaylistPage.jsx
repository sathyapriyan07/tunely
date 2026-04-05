import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { usePlaylist, usePlaylistSongs } from '../hooks/usePlaylists'
import Img from '../components/ui/Img'
import { SkeletonDetail } from '../components/ui/Skeleton'
import ErrorState from '../components/ui/ErrorState'
import { formatDuration, getArtistNames } from '../utils/helpers'
import { Music2 } from 'lucide-react'

export default function PlaylistPage() {
  const { id } = useParams()
  const { data: playlist, isLoading, error } = usePlaylist(id)
  const { data: songs = [] } = usePlaylistSongs(id)

  if (isLoading) return <SkeletonDetail />
  if (error || !playlist) return <ErrorState message="Playlist not found" />

  const totalDuration = songs.reduce((acc, s) => acc + (s.duration || 0), 0)

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      {/* Header */}
      <div className="relative">
        <div className="absolute inset-0 h-72 overflow-hidden">
          <Img imageObj={playlist.cover_image} alt={playlist.title} className="w-full h-full rounded-none opacity-30 blur-2xl scale-110" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#0f0f0f]" />
        </div>
        <div className="relative px-4 md:px-8 pt-8 pb-6 flex flex-col sm:flex-row gap-6 items-end">
          <Img imageObj={playlist.cover_image} alt={playlist.title} className="w-44 h-44 flex-shrink-0 rounded-2xl shadow-2xl" />
          <div>
            <p className="text-xs uppercase tracking-widest text-[#6366f1] font-semibold mb-1">Playlist</p>
            <h1 className="text-3xl md:text-5xl font-bold text-[#f5f5f5] mb-2">{playlist.title}</h1>
            {playlist.description && <p className="text-sm text-[#a0a0a0] mb-2 max-w-md">{playlist.description}</p>}
            <p className="text-xs text-[#555]">{songs.length} songs · {formatDuration(totalDuration)}</p>
          </div>
        </div>
      </div>

      {/* Song list */}
      <div className="px-4 md:px-8 mt-4">
        <div className="space-y-1">
          {songs.map((song, i) => (
            <Link
              key={song.id}
              to={`/songs/${song.id}`}
              className="flex items-center gap-4 p-3 rounded-xl hover:bg-[#1a1a1a] transition-colors group"
            >
              <span className="w-6 text-center text-sm text-[#555] group-hover:hidden">{i + 1}</span>
              <Music2 size={14} className="w-6 hidden group-hover:block text-[#6366f1]" />
              <Img imageObj={song.album?.cover_image || song.cover_image} alt={song.title} className="w-10 h-10 rounded-lg flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-[#f5f5f5] truncate group-hover:text-[#6366f1] transition-colors">{song.title}</p>
                <p className="text-xs text-[#a0a0a0] truncate">{getArtistNames(song.song_artists)}</p>
              </div>
              <span className="text-xs text-[#555]">{formatDuration(song.duration)}</span>
            </Link>
          ))}
        </div>
      </div>
    </motion.div>
  )
}
