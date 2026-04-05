import { useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useArtist, useArtistTopSongs, useArtistAlbums } from '../hooks/useArtists'
import Img from '../components/ui/Img'
import RowSection from '../components/ui/RowSection'
import { SkeletonDetail } from '../components/ui/Skeleton'
import ErrorState from '../components/ui/ErrorState'
import { Link } from 'react-router-dom'
import { formatDuration } from '../utils/helpers'
import { Music2 } from 'lucide-react'

export default function ArtistPage() {
  const { id } = useParams()
  const { data: artist, isLoading, error } = useArtist(id)
  const { data: topSongs = [] } = useArtistTopSongs(id)
  const { data: albums = [] } = useArtistAlbums(id)

  if (isLoading) return <SkeletonDetail />
  if (error || !artist) return <ErrorState message="Artist not found" />

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>
      {/* Hero banner */}
      <div className="relative h-56 md:h-72 overflow-hidden">
        <Img imageObj={artist.profile_image} alt={artist.name} className="absolute inset-0 w-full h-full rounded-none opacity-35 blur-2xl scale-110" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-[#0a0a0a]" />
      </div>

      {/* Profile section overlapping banner */}
      <div className="px-6 md:px-10 -mt-16 relative z-10">
        <div className="flex flex-col sm:flex-row gap-5 items-start sm:items-end mb-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="w-28 h-28 rounded-full overflow-hidden shadow-2xl shadow-black/60 border-4 border-[#0a0a0a] flex-shrink-0"
          >
            <Img imageObj={artist.profile_image} alt={artist.name} className="w-full h-full" rounded />
          </motion.div>
          <div className="pb-1">
            <p className="text-[11px] uppercase tracking-[0.15em] text-[#fa2d55] font-semibold mb-1">Artist</p>
            <h1 className="text-3xl md:text-5xl font-bold text-[#f2f2f7] leading-tight tracking-tight">{artist.name}</h1>
          </div>
        </div>

        {artist.bio && (
          <p className="text-sm text-[#8e8e93] leading-relaxed max-w-2xl mb-8">{artist.bio}</p>
        )}

        {topSongs.length > 0 && (
          <section className="mb-8">
            <h2 className="text-[17px] font-bold mb-3 text-[#f2f2f7] tracking-tight">Top Songs</h2>
            <div className="space-y-0.5">
              {topSongs.map((song, i) => (
                <Link
                  key={song?.id}
                  to={`/songs/${song?.id}`}
                  className="flex items-center gap-4 px-4 py-3 rounded-xl hover:bg-white/5 transition-all duration-200 group"
                >
                  <span className="w-5 text-center text-sm text-[#48484a] group-hover:hidden tabular-nums">{i + 1}</span>
                  <Music2 size={14} className="w-5 hidden group-hover:block text-[#fa2d55] flex-shrink-0" />
                  <div className="w-10 h-10 rounded-xl overflow-hidden flex-shrink-0">
                    <Img imageObj={song?.album?.cover_image} alt={song?.title} className="w-full h-full" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[13px] font-semibold text-[#f2f2f7] truncate group-hover:text-[#fa2d55] transition-colors duration-200">{song?.title}</p>
                    <p className="text-[11px] text-[#8e8e93] truncate mt-0.5">{song?.album?.title}</p>
                  </div>
                  <span className="text-[11px] text-[#48484a] tabular-nums">{formatDuration(song?.duration)}</span>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>

      {albums.length > 0 && (
        <RowSection title="Albums" items={albums} type="album" />
      )}
    </motion.div>
  )
}
