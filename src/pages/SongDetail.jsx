import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useSong, useSongs } from '../hooks/useSongs'
import Img from '../components/ui/Img'
import StreamingButtons from '../components/ui/StreamingButtons'
import { SkeletonDetail } from '../components/ui/Skeleton'
import ErrorState from '../components/ui/ErrorState'
import { formatDuration, formatDate, getArtistNames } from '../utils/helpers'
import Card from '../components/ui/Card'

export default function SongDetail() {
  const { id } = useParams()
  const { data: song, isLoading, error } = useSong(id)
  const { data: allSongs } = useSongs({ limit: 10 })

  if (isLoading) return <SkeletonDetail />
  if (error || !song) return <ErrorState message="Song not found" />

  const related = allSongs?.data?.filter(s => s.id !== id && s.album_id === song.album_id).slice(0, 6) || []

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>
      {/* Blurred background */}
      <div className="relative">
        <div className="absolute inset-0 h-80 overflow-hidden pointer-events-none">
          <Img imageObj={song.cover_image || song.album?.cover_image} alt="" className="absolute inset-0 w-full h-full rounded-none opacity-20 blur-3xl scale-110" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#0a0a0a]" />
        </div>

        <div className="relative px-6 md:px-10 pt-8 pb-8">
          <div className="flex flex-col sm:flex-row gap-7 items-start sm:items-end">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="w-44 h-44 flex-shrink-0 rounded-2xl overflow-hidden shadow-2xl shadow-black/50"
            >
              <Img imageObj={song.cover_image || song.album?.cover_image} alt={song.title} className="w-full h-full" />
            </motion.div>

            <div className="flex flex-col gap-2 pb-1">
              <p className="text-[11px] uppercase tracking-[0.15em] text-[#fa2d55] font-semibold">Song</p>
              <h1 className="text-3xl md:text-4xl font-bold text-[#f2f2f7] leading-tight tracking-tight">{song.title}</h1>

              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-[#8e8e93]">
                {song.song_artists?.map((sa, i) => (
                  <span key={sa.artist?.id} className="flex items-center gap-1">
                    {i > 0 && <span className="text-[#48484a]">,</span>}
                    <Link to={`/artists/${sa.artist?.id}`} className="hover:text-[#fa2d55] transition-colors font-medium text-[#f2f2f7]">
                      {sa.artist?.name}
                    </Link>
                    {sa.role !== 'primary' && <span className="text-[10px] text-[#48484a]">({sa.role})</span>}
                  </span>
                ))}
                {song.album && (
                  <>
                    <span className="text-[#48484a]">·</span>
                    <Link to={`/albums/${song.album.id}`} className="hover:text-[#fa2d55] transition-colors">
                      {song.album.title}
                    </Link>
                  </>
                )}
                {song.duration && (
                  <>
                    <span className="text-[#48484a]">·</span>
                    <span className="text-[#fa2d55] font-medium">{formatDuration(song.duration)}</span>
                  </>
                )}
                {song.release_date && (
                  <>
                    <span className="text-[#48484a]">·</span>
                    <span>{formatDate(song.release_date)}</span>
                  </>
                )}
              </div>

              <div className="mt-3">
                <StreamingButtons links={song.song_streaming_links || []} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="px-6 md:px-10 mt-2">
          <h2 className="text-[17px] font-bold mb-4 text-[#f2f2f7] tracking-tight">More from this album</h2>
          <div className="flex gap-4 overflow-x-auto scroll-hide pb-2">
            {related.map(s => <Card key={s.id} item={s} type="song" />)}
          </div>
        </section>
      )}
    </motion.div>
  )
}
