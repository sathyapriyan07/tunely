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

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      {/* Header */}
      <div className="relative">
        <div className="absolute inset-0 h-72 overflow-hidden">
          <Img imageObj={album.cover_image} alt={album.title} className="w-full h-full rounded-none opacity-30 blur-2xl scale-110" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#0f0f0f]" />
        </div>
        <div className="relative px-4 md:px-8 pt-8 pb-6 flex flex-col sm:flex-row gap-6 items-end">
          <Img imageObj={album.cover_image} alt={album.title} className="w-44 h-44 flex-shrink-0 rounded-2xl shadow-2xl" />
          <div>
            <p className="text-xs uppercase tracking-widest text-[#6366f1] font-semibold mb-1">Album</p>
            <h1 className="text-3xl md:text-5xl font-bold text-[#f5f5f5] mb-2">{album.title}</h1>
            <div className="flex items-center gap-2 text-sm text-[#a0a0a0]">
              {album.artist && (
                <Link to={`/artists/${album.artist.id}`} className="hover:text-[#6366f1] font-medium transition-colors">
                  {album.artist.name}
                </Link>
              )}
              {album.release_date && <><span>·</span><span>{formatYear(album.release_date)}</span></>}
              <span>·</span><span>{songs.length} songs</span>
            </div>
            {uniqueLinks.length > 0 && <div className="mt-4"><StreamingButtons links={uniqueLinks} /></div>}
          </div>
        </div>
      </div>

      {/* Tracklist */}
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
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-[#f5f5f5] truncate group-hover:text-[#6366f1] transition-colors">{song.title}</p>
                <p className="text-xs text-[#a0a0a0] truncate">
                  {song.song_artists?.map(sa => sa.artist?.name).filter(Boolean).join(', ')}
                </p>
              </div>
              <span className="text-xs text-[#555]">{formatDuration(song.duration)}</span>
            </Link>
          ))}
        </div>
      </div>
    </motion.div>
  )
}
