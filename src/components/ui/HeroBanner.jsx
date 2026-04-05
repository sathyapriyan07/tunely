import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import Img from './Img'

export default function HeroBanner({ item, type, subtitle }) {
  if (!item) return null

  const href = `/${type}s/${item.id}`
  const imageObj = type === 'artist' ? item.profile_image : item.cover_image

  return (
    <div className="relative w-full h-[60vh] min-h-[400px] overflow-hidden rounded-2xl mx-4 md:mx-8 mb-8" style={{ width: 'calc(100% - 2rem)' }}>
      <Img imageObj={imageObj} alt={item.title || item.name} className="absolute inset-0 w-full h-full rounded-2xl" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent rounded-2xl" />
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="absolute bottom-0 left-0 p-8"
      >
        {subtitle && <p className="text-xs uppercase tracking-widest text-[#6366f1] font-semibold mb-2">{subtitle}</p>}
        <h1 className="text-4xl md:text-6xl font-bold text-white mb-3 leading-tight">
          {item.title || item.name}
        </h1>
        <Link
          to={href}
          className="inline-flex items-center gap-2 bg-[#6366f1] hover:bg-[#4f46e5] text-white px-6 py-2.5 rounded-full text-sm font-semibold transition-colors"
        >
          Explore
        </Link>
      </motion.div>
    </div>
  )
}
