import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useAlbum } from '../hooks/useAlbums'
import { useSongsByAlbum } from '../hooks/useSongs'
import Img from '../components/ui/Img'
import StreamingButtons from '../components/ui/StreamingButtons'
import { SkeletonDetail } from '../components/ui/Skeleton'
import ErrorState from '../components/ui/ErrorState'
import { formatDuration, formatYear } from '../utils/helpers'
import { Music2 } from 'lucide-react'

export default function AlbumPage() {
  const { id } = useParams()
  const { data: album, isLoading, error } = useAlbum(id)
  const { data: songs = [] } = useSongsByAlbum(id)

  if (isLoading) return <SkeletonDetail />
  if (error || !album) return <ErrorState message="Album not found" />

  const allLinks = songs.flatMap(s => s.song_streaming_links || [])
  const uniqueLinks = allLinks.filter((l, i, arr) => arr.findIndex(x => x.platform?.id === l.platform?.id) === i)
  const totalDuration = songs.reduce((acc, s) => acc + (s.duration || 0), 0)

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>
      {/* Hero header */}
      <div className="relative">
        <div className="absolute inset-0 h-72 overflow-hidden pointer-events-none">
          <Img imageObj={album.cover_image} alt="" className="absolute inset-0 w-full h-full rounded-none opacity-25 blur-3xl scale-110" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#0a0a0a]" />
        </div>

        <div className="relative px-6 md:px-10 pt-8 pb-8 flex flex-col sm:flex-row gap-7 items-start sm:items-end">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="w-44 h-44 flex-shrink-0 rounded-2xl overflow-hidden shadow-2xl shadow-black/50"
          >
            <Img imageObj={album.cover_image} alt={album.title} className="w-full h-full" />
          </motion.div>

          <div className="pb-1">
            <p className="text-[11px] uppercase tracking-[0.15em] text-[#fa2d55] font-semibold mb-2">Album</p>
            <h1 className="text-3xl md:text-5xl font-bold text-[#f2f2f7] mb-2 leading-tight tracking-tight">{album.title}</h1>
            <div className="flex flex-wrap items-center gap-2 text-sm text-[#8e8e93] mb-4">
              {album.artist && (
                <Link to={`/artists/${album.artist.id}`} className="hover:text-[#fa2d55] font-semibold text-[#f2f2f7] transition-colors">
                  {album.artist.name}
                </Link>
              )}
              {album.release_date && <><span className="text-[#48484a]">·</span><span>{formatYear(album.release_date)}</span></>}
              <span className="text-[#48484a]">·</span>
              <span>{songs.length} songs</span>
              {totalDuration > 0 && <><span className="text-[#48484a]">·</span><span>{formatDuration(totalDuration)}</span></>}
            </div>
            {uniqueLinks.length > 0 && <StreamingButtons links={uniqueLinks} />}
          </div>
        </div>
      </div>

      {/* Tracklist */}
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
              <div className="flex-1 min-w-0">
                <p className="text-[13px] font-semibold text-[#f2f2f7] truncate group-hover:text-[#fa2d55] transition-colors duration-200">{song.title}</p>
                <p className="text-[11px] text-[#8e8e93] truncate mt-0.5">
                  {song.song_artists?.map(sa => sa.artist?.name).filter(Boolean).join(', ')}
                </p>
              </div>
              <span className="text-[11px] text-[#48484a] tabular-nums">{formatDuration(song.duration)}</span>
            </Link>
          ))}
        </div>
      </div>
    </motion.div>
  )
}
