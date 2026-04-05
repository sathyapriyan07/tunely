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
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="px-4 md:px-8 pt-8">
      <div className="flex flex-col sm:flex-row gap-6 mb-8">
        <Img imageObj={song.cover_image || song.album?.cover_image} alt={song.title} className="w-48 h-48 flex-shrink-0 rounded-2xl shadow-2xl" />
        <div className="flex flex-col justify-end gap-2">
          <p className="text-xs uppercase tracking-widest text-[#6366f1] font-semibold">Song</p>
          <h1 className="text-3xl md:text-4xl font-bold text-[#f5f5f5]">{song.title}</h1>
          <div className="flex flex-wrap items-center gap-2 text-sm text-[#a0a0a0]">
            {song.song_artists?.map(sa => (
              <Link key={sa.artist?.id} to={`/artists/${sa.artist?.id}`} className="hover:text-[#6366f1] transition-colors font-medium">
                {sa.artist?.name}
                {sa.role !== 'primary' && <span className="text-xs ml-1 opacity-60">({sa.role})</span>}
              </Link>
            ))}
            {song.album && (
              <>
                <span>·</span>
                <Link to={`/albums/${song.album.id}`} className="hover:text-[#6366f1] transition-colors">{song.album.title}</Link>
              </>
            )}
            {song.duration && <><span>·</span><span>{formatDuration(song.duration)}</span></>}
            {song.release_date && <><span>·</span><span>{formatDate(song.release_date)}</span></>}
          </div>
          <div className="mt-3">
            <StreamingButtons links={song.song_streaming_links || []} />
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section>
          <h2 className="text-lg font-bold mb-4 text-[#f5f5f5]">More from this album</h2>
          <div className="flex gap-4 overflow-x-auto scroll-hide pb-2">
            {related.map(s => <Card key={s.id} item={s} type="song" />)}
          </div>
        </section>
      )}
    </motion.div>
  )
}
