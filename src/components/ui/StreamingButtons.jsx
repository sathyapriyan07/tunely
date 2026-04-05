import { motion } from 'framer-motion'
import { ExternalLink } from 'lucide-react'

export default function StreamingButtons({ links = [] }) {
  if (!links.length) return null

  return (
    <div className="flex flex-wrap gap-2">
      {links.map(link => (
        <motion.a
          key={link.platform?.id || link.url}
          href={link.url}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
          className="flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold transition-all duration-200 border"
          style={{
            backgroundColor: link.platform?.color ? `${link.platform.color}18` : 'rgba(255,255,255,0.06)',
            borderColor: link.platform?.color ? `${link.platform.color}35` : 'rgba(255,255,255,0.1)',
            color: link.platform?.color || '#f2f2f7',
          }}
        >
          {link.platform?.logo && (
            <img src={link.platform.logo} alt={link.platform.name} className="w-3.5 h-3.5 object-contain" />
          )}
          <span>{link.platform?.name || 'Listen'}</span>
          <ExternalLink size={10} className="opacity-50" />
        </motion.a>
      ))}
    </div>
  )
}
