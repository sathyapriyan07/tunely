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
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>
      {/* Header */}
      <div className="relative">
        <div className="absolute inset-0 h-72 overflow-hidden pointer-events-none">
          <Img imageObj={playlist.cover_image} alt="" className="absolute inset-0 w-full h-full rounded-none opacity-25 blur-3xl scale-110" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#0a0a0a]" />
        </div>

        <div className="relative px-6 md:px-10 pt-8 pb-8 flex flex-col sm:flex-row gap-7 items-start sm:items-end">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="w-44 h-44 flex-shrink-0 rounded-2xl overflow-hidden shadow-2xl shadow-black/50"
          >
            <Img imageObj={playlist.cover_image} alt={playlist.title} className="w-full h-full" />
          </motion.div>

          <div className="pb-1">
            <p className="text-[11px] uppercase tracking-[0.15em] text-[#fa2d55] font-semibold mb-2">Playlist</p>
            <h1 className="text-3xl md:text-5xl font-bold text-[#f2f2f7] mb-2 leading-tight tracking-tight">{playlist.title}</h1>
            {playlist.description && (
              <p className="text-sm text-[#8e8e93] mb-2 max-w-md leading-relaxed">{playlist.description}</p>
            )}
            <p className="text-xs text-[#48484a]">
              {songs.length} songs{totalDuration > 0 && ` · ${formatDuration(totalDuration)}`}
            </p>
          </div>
        </div>
      </div>

      {/* Song list */}
      <div className="px-6 md:px-10 mt-2">
        <div className="space-y-0.5">
          {songs.map((song, i) => (
            <Link
              key={song.id}
              to={`/songs/${song.id}`}
              className="flex items-center gap-4 px-4 py-3 rounded-xl hover:bg-white/5 transition-all duration-200 group"
            >
              <span className="w-5 text-center text-sm text-[#48484a] group-hover:hidden tabular-nums">{i + 1}</span>
              <Music2 size={14} className="w-5 hidden group-hover:block text-[#fa2d55] flex-shrink-0" />
              <div className="w-10 h-10 rounded-xl overflow-hidden flex-shrink-0">
                <Img imageObj={song.album?.cover_image || song.cover_image} alt={song.title} className="w-full h-full" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[13px] font-semibold text-[#f2f2f7] truncate group-hover:text-[#fa2d55] transition-colors duration-200">{song.title}</p>
                <p className="text-[11px] text-[#8e8e93] truncate mt-0.5">{getArtistNames(song.song_artists)}</p>
              </div>
              <span className="text-[11px] text-[#48484a] tabular-nums">{formatDuration(song.duration)}</span>
            </Link>
          ))}
        </div>
      </div>
    </motion.div>
  )
}
