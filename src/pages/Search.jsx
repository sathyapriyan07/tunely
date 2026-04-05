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
    <Link
      to={href}
      className="flex items-center gap-3.5 px-4 py-3 rounded-2xl hover:bg-white/5 transition-all duration-200 group"
    >
      <Img
        imageObj={imageObj}
        alt={item.title || item.name}
        className={`w-11 h-11 flex-shrink-0 ${type === 'artist' ? 'rounded-full' : 'rounded-xl'}`}
        rounded={type === 'artist'}
      />
      <div className="min-w-0 flex-1">
        <p className="text-[13px] font-semibold text-[#f2f2f7] truncate group-hover:text-[#fa2d55] transition-colors duration-200">
          {item.title || item.name}
        </p>
        {sub && <p className="text-[11px] text-[#8e8e93] truncate mt-0.5">{sub}</p>}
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
    <div className="px-4 md:px-10 pt-6 max-w-2xl mx-auto">
      {/* Search bar */}
      <div className="relative mb-5">
        <SearchIcon size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8e8e93]" />
        <input
          autoFocus
          value={query}
          onChange={e => search(e.target.value)}
          placeholder="Songs, artists, albums, playlists…"
          className="w-full bg-white/6 border border-white/8 rounded-2xl pl-10 pr-10 py-3 text-sm text-[#f2f2f7] placeholder-[#48484a] focus:outline-none focus:border-[#fa2d55]/50 focus:bg-white/8 transition-all duration-200"
        />
        {query && (
          <button
            onClick={() => search('')}
            className="absolute right-3.5 top-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center transition-colors"
          >
            <X size={11} className="text-[#f2f2f7]" />
          </button>
        )}
      </div>

      {/* Tabs */}
      {query && (
        <div className="flex gap-1.5 mb-5 overflow-x-auto scroll-hide">
          {TABS.map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold capitalize flex-shrink-0 transition-all duration-200 ${
                activeTab === tab
                  ? 'bg-[#fa2d55] text-white shadow-md shadow-[#fa2d55]/25'
                  : 'bg-white/6 text-[#8e8e93] hover:text-[#f2f2f7] hover:bg-white/10'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      )}

      <AnimatePresence mode="wait">
        {loading ? (
          <motion.div key="loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-1">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="flex items-center gap-3.5 px-4 py-3">
                <div className="skeleton w-11 h-11 rounded-xl flex-shrink-0" />
                <div className="space-y-1.5 flex-1">
                  <div className="skeleton h-3 w-36 rounded-full" />
                  <div className="skeleton h-2.5 w-24 rounded-full" />
                </div>
              </div>
            ))}
          </motion.div>
        ) : query && !hasResults ? (
          <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-16">
            <p className="text-[#8e8e93] text-sm">No results for <span className="text-[#f2f2f7] font-medium">"{query}"</span></p>
          </motion.div>
        ) : (
          <motion.div key="results" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-0.5">
            {filtered.map(item => (
              <ResultItem key={`${item._type}-${item.id}`} item={item} type={item._type} />
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {!query && (
        <div className="text-center py-20 text-[#48484a]">
          <div className="w-16 h-16 rounded-full bg-white/4 flex items-center justify-center mx-auto mb-4">
            <SearchIcon size={28} className="opacity-40" />
          </div>
          <p className="text-sm text-[#8e8e93]">Start typing to search</p>
        </div>
      )}
    </div>
  )
}
