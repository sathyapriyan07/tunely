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
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      {/* Banner */}
      <div className="relative h-64 md:h-80 overflow-hidden">
        <Img imageObj={artist.profile_image} alt={artist.name} className="absolute inset-0 w-full h-full rounded-none opacity-40 blur-xl scale-110" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#0f0f0f]" />
        <div className="relative px-4 md:px-8 h-full flex items-end pb-6 gap-5">
          <Img imageObj={artist.profile_image} alt={artist.name} className="w-24 h-24 flex-shrink-0 shadow-2xl" rounded />
          <div>
            <p className="text-xs uppercase tracking-widest text-[#6366f1] font-semibold mb-1">Artist</p>
            <h1 className="text-3xl md:text-5xl font-bold text-[#f5f5f5]">{artist.name}</h1>
          </div>
        </div>
      </div>

      <div className="px-4 md:px-8 mt-6 space-y-8">
        {artist.bio && (
          <p className="text-sm text-[#a0a0a0] leading-relaxed max-w-2xl">{artist.bio}</p>
        )}

        {topSongs.length > 0 && (
          <section>
            <h2 className="text-lg font-bold mb-3 text-[#f5f5f5]">Top Songs</h2>
            <div className="space-y-1">
              {topSongs.map((song, i) => (
                <Link
                  key={song?.id}
                  to={`/songs/${song?.id}`}
                  className="flex items-center gap-4 p-3 rounded-xl hover:bg-[#1a1a1a] transition-colors group"
                >
                  <span className="w-5 text-sm text-[#555] group-hover:hidden">{i + 1}</span>
                  <Music2 size={14} className="w-5 hidden group-hover:block text-[#6366f1]" />
                  <Img imageObj={song?.album?.cover_image} alt={song?.title} className="w-10 h-10 rounded-lg flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-[#f5f5f5] truncate group-hover:text-[#6366f1] transition-colors">{song?.title}</p>
                    <p className="text-xs text-[#a0a0a0] truncate">{song?.album?.title}</p>
                  </div>
                  <span className="text-xs text-[#555]">{formatDuration(song?.duration)}</span>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>

      {albums.length > 0 && (
        <div className="mt-6">
          <RowSection title="Albums" items={albums} type="album" />
        </div>
      )}
    </motion.div>
  )
}
