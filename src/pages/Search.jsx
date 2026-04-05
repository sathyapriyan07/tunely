import { useState } from 'react'
import { Search as SearchIcon, X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useSearch } from '../hooks/useSearch'
import Img from '../components/ui/Img'
import { getArtistNames, formatDuration } from '../utils/helpers'

const TABS = ['all', 'songs', 'artists', 'albums', 'playlists']

function ResultItem({ item, type }) {
  const href = `/${type}s/${item.id}`
  const imageObj = type === 'artist' ? item.profile_image : item.cover_image
  const sub = {
    song: `${formatDuration(item.duration)} · ${getArtistNames(item.song_artists)}`,
    artist: 'Artist',
    album: item.artist?.name,
    playlist: item.description,
  }[type]

  return (
    <Link to={href} className="flex items-center gap-3 p-3 rounded-xl hover:bg-[#1a1a1a] transition-colors group">
      <Img imageObj={imageObj} alt={item.title || item.name} className={`w-12 h-12 flex-shrink-0 ${type === 'artist' ? 'rounded-full' : 'rounded-lg'}`} rounded={type === 'artist'} />
      <div className="min-w-0">
        <p className="text-sm font-medium text-[#f5f5f5] truncate group-hover:text-[#6366f1] transition-colors">{item.title || item.name}</p>
        {sub && <p className="text-xs text-[#a0a0a0] truncate">{sub}</p>}
      </div>
    </Link>
  )
}

export default function Search() {
  const [activeTab, setActiveTab] = useState('all')
  const { query, results, loading, search } = useSearch()

  const hasResults = Object.values(results).some(r => r.length > 0)

  const filtered = activeTab === 'all'
    ? [
        ...results.songs.map(s => ({ ...s, _type: 'song' })),
        ...results.artists.map(a => ({ ...a, _type: 'artist' })),
        ...results.albums.map(a => ({ ...a, _type: 'album' })),
        ...results.playlists.map(p => ({ ...p, _type: 'playlist' })),
      ]
    : results[activeTab]?.map(i => ({ ...i, _type: activeTab.replace(/s$/, '') })) || []

  return (
    <div className="px-4 md:px-8 pt-8 max-w-2xl mx-auto">
      <div className="relative mb-6">
        <SearchIcon size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#a0a0a0]" />
        <input
          autoFocus
          value={query}
          onChange={e => search(e.target.value)}
          placeholder="Search songs, artists, albums, playlists..."
          className="w-full bg-[#1a1a1a] border border-[#2a2a2a] rounded-2xl pl-11 pr-10 py-3.5 text-sm text-[#f5f5f5] placeholder-[#555] focus:outline-none focus:border-[#6366f1] transition-colors"
        />
        {query && (
          <button onClick={() => search('')} className="absolute right-4 top-1/2 -translate-y-1/2 text-[#a0a0a0] hover:text-white">
            <X size={16} />
          </button>
        )}
      </div>

      {query && (
        <div className="flex gap-1 mb-6 overflow-x-auto scroll-hide">
          {TABS.map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-1.5 rounded-full text-xs font-medium capitalize flex-shrink-0 transition-colors ${activeTab === tab ? 'bg-[#6366f1] text-white' : 'bg-[#1a1a1a] text-[#a0a0a0] hover:text-white'}`}
            >
              {tab}
            </button>
          ))}
        </div>
      )}

      <AnimatePresence mode="wait">
        {loading ? (
          <motion.div key="loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-2">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="flex items-center gap-3 p-3">
                <div className="skeleton w-12 h-12 rounded-lg flex-shrink-0" />
                <div className="space-y-1.5 flex-1">
                  <div className="skeleton h-3.5 w-40 rounded" />
                  <div className="skeleton h-3 w-24 rounded" />
                </div>
              </div>
            ))}
          </motion.div>
        ) : query && !hasResults ? (
          <motion.p key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center text-[#a0a0a0] text-sm py-12">
            No results for "{query}"
          </motion.p>
        ) : (
          <motion.div key="results" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-1">
            {filtered.map(item => (
              <ResultItem key={`${item._type}-${item.id}`} item={item} type={item._type} />
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {!query && (
        <div className="text-center py-20 text-[#555]">
          <SearchIcon size={48} className="mx-auto mb-4 opacity-30" />
          <p className="text-sm">Start typing to search</p>
        </div>
      )}
    </div>
  )
}
