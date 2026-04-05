import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Play } from 'lucide-react'
import Img from './Img'

export default function HeroBanner({ item, type, subtitle }) {
  if (!item) return null

  const href = `/${type}s/${item.id}`
  const imageObj = type === 'artist' ? item.profile_image : item.cover_image

  return (
    <div className="relative w-full overflow-hidden rounded-2xl mx-6 md:mx-10 mb-10" style={{ width: 'calc(100% - 3rem)' }}>
      <div className="relative h-[52vw] min-h-[260px] max-h-[480px]">
        <Img
          imageObj={imageObj}
          alt={item.title || item.name}
          className="absolute inset-0 w-full h-full rounded-2xl"
        />
        {/* Layered gradients for depth */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/30 to-transparent rounded-2xl" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent rounded-2xl" />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="absolute bottom-0 left-0 p-7 md:p-10 max-w-lg"
        >
          {subtitle && (
            <p className="text-xs uppercase tracking-[0.15em] text-[#fa2d55] font-semibold mb-2">
              {subtitle}
            </p>
          )}
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-4 leading-tight tracking-tight">
            {item.title || item.name}
          </h1>
          <Link
            to={href}
            className="inline-flex items-center gap-2 bg-white text-black px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-white/90 transition-all duration-200 shadow-xl"
          >
            <Play size={14} fill="black" />
            Explore
          </Link>
        </motion.div>
      </div>
    </div>
  )
}
