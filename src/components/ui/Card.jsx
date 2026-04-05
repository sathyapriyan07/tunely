import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import Img from './Img'
import { formatDuration, getArtistNames } from '../../utils/helpers'

export default function Card({ item, type, size = 'md' }) {
  const sizeMap = { sm: 'w-32', md: 'w-40', lg: 'w-48' }
  const imgH = { sm: 'h-32', md: 'h-40', lg: 'h-48' }

  const href = {
    song: `/songs/${item.id}`,
    album: `/albums/${item.id}`,
    artist: `/artists/${item.id}`,
    playlist: `/playlists/${item.id}`,
  }[type]

  const imageObj = type === 'artist' ? item.profile_image : item.cover_image
  const isArtist = type === 'artist'

  const title = item.title || item.name
  const subtitle = {
    song: getArtistNames(item.song_artists),
    album: item.artist?.name,
    artist: 'Artist',
    playlist: item.description,
  }[type]

  const meta = type === 'song' ? formatDuration(item.duration) : null

  return (
    <motion.div
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: 'spring', stiffness: 400, damping: 25 }}
      className={`${sizeMap[size]} flex-shrink-0 cursor-pointer`}
    >
      <Link to={href} className="block group">
        <div className={`relative ${sizeMap[size]} ${imgH[size]} ${isArtist ? 'rounded-full' : 'rounded-2xl'} overflow-hidden shadow-lg group-hover:shadow-xl transition-shadow duration-300`}>
          <Img
            imageObj={imageObj}
            alt={title}
            className="w-full h-full"
            rounded={isArtist}
          />
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300 rounded-inherit" />
        </div>
        <div className="mt-2.5 px-0.5">
          <p className="text-[13px] font-semibold text-[#f2f2f7] truncate leading-snug group-hover:text-[#fa2d55] transition-colors duration-200">
            {title}
          </p>
          <div className="flex items-center gap-1.5 mt-0.5">
            {meta && <span className="text-[11px] text-[#fa2d55] font-medium">{meta}</span>}
            {meta && subtitle && <span className="text-[#48484a] text-[11px]">·</span>}
            {subtitle && (
              <p className="text-[11px] text-[#8e8e93] truncate">{subtitle}</p>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  )
}
