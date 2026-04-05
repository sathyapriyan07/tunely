import { motion } from 'framer-motion'
import { ExternalLink } from 'lucide-react'

export default function StreamingButtons({ links = [] }) {
  if (!links.length) return null

  return (
    <div className="flex flex-wrap gap-3">
      {links.map(link => (
        <motion.a
          key={link.platform?.id || link.url}
          href={link.url}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
          className="flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-medium transition-all"
          style={{
            backgroundColor: link.platform?.color ? `${link.platform.color}22` : '#1a1a1a',
            border: `1px solid ${link.platform?.color || '#333'}44`,
            color: link.platform?.color || '#f5f5f5',
          }}
        >
          {link.platform?.logo && (
            <img src={link.platform.logo} alt={link.platform.name} className="w-4 h-4 object-contain" />
          )}
          <span>{link.platform?.name || 'Listen'}</span>
          <ExternalLink size={12} className="opacity-60" />
        </motion.a>
      ))}
    </div>
  )
}
