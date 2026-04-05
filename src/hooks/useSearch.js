import { useState, useCallback, useRef } from 'react'
import { songsService } from '../services/songs'
import { artistsService } from '../services/artists'
import { albumsService } from '../services/albums'
import { playlistsService } from '../services/playlists'

export function useSearch() {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState({ songs: [], artists: [], albums: [], playlists: [] })
  const [loading, setLoading] = useState(false)
  const debounceRef = useRef(null)

  const search = useCallback((q) => {
    setQuery(q)
    clearTimeout(debounceRef.current)
    if (!q.trim()) {
      setResults({ songs: [], artists: [], albums: [], playlists: [] })
      return
    }
    debounceRef.current = setTimeout(async () => {
      setLoading(true)
      try {
        const [songs, artists, albums, playlists] = await Promise.all([
          songsService.search(q),
          artistsService.search(q),
          albumsService.search(q),
          playlistsService.search(q),
        ])
        setResults({ songs: songs || [], artists: artists || [], albums: albums || [], playlists: playlists || [] })
      } catch (e) {
        console.error(e)
      } finally {
        setLoading(false)
      }
    }, 300)
  }, [])

  return { query, results, loading, search }
}
