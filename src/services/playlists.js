import { supabase } from './supabase'

export const playlistsService = {
  async getAll({ page = 1, limit = 20 } = {}) {
    const from = (page - 1) * limit
    const { data, error, count } = await supabase
      .from('playlists')
      .select('*', { count: 'exact' })
      .range(from, from + limit - 1)
      .order('created_at', { ascending: false })
    if (error) throw error
    return { data, count }
  },

  async getById(id) {
    const { data, error } = await supabase
      .from('playlists')
      .select('*')
      .eq('id', id)
      .single()
    if (error) throw error
    return data
  },

  async getSongs(playlistId) {
    const { data, error } = await supabase
      .from('playlist_songs')
      .select(`position, song:songs(*, album:albums(id, title, cover_image), song_artists(role, artist:artists(id, name)), song_streaming_links(url, platform:platforms(id, name, logo, color)))`)
      .eq('playlist_id', playlistId)
      .order('position')
    if (error) throw error
    return data?.map(d => ({ ...d.song, position: d.position })) || []
  },

  async search(query) {
    const { data, error } = await supabase
      .from('playlists')
      .select('id, title, description, cover_image')
      .ilike('title', `%${query}%`)
      .limit(10)
    if (error) throw error
    return data
  },

  async create(playlist) {
    const { data, error } = await supabase.from('playlists').insert(playlist).select().single()
    if (error) throw error
    return data
  },

  async update(id, updates) {
    const { data, error } = await supabase.from('playlists').update(updates).eq('id', id).select().single()
    if (error) throw error
    return data
  },

  async delete(id) {
    const { error } = await supabase.from('playlists').delete().eq('id', id)
    if (error) throw error
  },

  async upsertSongs(playlistId, songs) {
    await supabase.from('playlist_songs').delete().eq('playlist_id', playlistId)
    if (!songs.length) return
    const { error } = await supabase.from('playlist_songs').insert(
      songs.map((s, i) => ({ playlist_id: playlistId, song_id: s.song_id || s.id, position: i }))
    )
    if (error) throw error
  },
}
