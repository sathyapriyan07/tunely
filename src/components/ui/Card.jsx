import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import Img from './Img'
import { formatDuration, getArtistNames } from '../../utils/helpers'

export default function Card({ item, type, size = 'md' }) {
  const sizeMap = { sm: 'w-36', md: 'w-44', lg: 'w-52' }
  const imgSize = { sm: 'h-36', md: 'h-44', lg: 'h-52' }

  const href = {
    song: `/songs/${item.id}`,
    album: `/albums/${item.id}`,
    artist: `/artists/${item.id}`,
    playlist: `/playlists/${item.id}`,
  }[type]

  const imageObj = type === 'artist' ? item.profile_image : item.cover_image
  const subtitle = {
    song: getArtistNames(item.song_artists),
    album: item.artist?.name,
    artist: 'Artist',
    playlist: item.description,
  }[type]

  return (
    <motion.div
      whileHover={{ scale: 1.04 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className={`${sizeMap[size]} flex-shrink-0 cursor-pointer group`}
    >
      <Link to={href}>
        <Img
          imageObj={imageObj}
          alt={item.title || item.name}
          className={`${sizeMap[size]} ${imgSize[size]} ${type === 'artist' ? 'rounded-full' : 'rounded-xl'} shadow-lg group-hover:shadow-2xl transition-shadow`}
          rounded={type === 'artist'}
        />
        <div className="mt-2 px-1">
          <p className="text-sm font-semibold truncate text-[#f5f5f5] dark:text-[#f5f5f5] group-hover:text-[#6366f1] transition-colors">
            {item.title || item.name}
          </p>
          {subtitle && (
            <p className="text-xs text-[#a0a0a0] truncate mt-0.5">
              {type === 'song' ? formatDuration(item.duration) + (subtitle ? ` · ${subtitle}` : '') : subtitle}
            </p>
          )}
        </div>
      </Link>
    </motion.div>
  )
}
