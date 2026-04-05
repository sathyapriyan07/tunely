import { supabase } from './supabase'

export const songsService = {
  async getAll({ page = 1, limit = 20 } = {}) {
    const from = (page - 1) * limit
    const { data, error, count } = await supabase
      .from('songs')
      .select(`*, album:albums(id, title, cover_image), song_artists(role, artist:artists(id, name, profile_image)), song_streaming_links(url, platform:platforms(id, name, logo, color))`, { count: 'exact' })
      .range(from, from + limit - 1)
      .order('created_at', { ascending: false })
    if (error) throw error
    return { data, count }
  },

  async getById(id) {
    const { data, error } = await supabase
      .from('songs')
      .select(`*, album:albums(id, title, cover_image, artist_id, release_date), song_artists(role, artist:artists(id, name, profile_image)), song_streaming_links(url, platform:platforms(id, name, logo, color))`)
      .eq('id', id)
      .single()
    if (error) throw error
    return data
  },

  async search(query) {
    const { data, error } = await supabase
      .from('songs')
      .select(`*, album:albums(id, title, cover_image), song_artists(role, artist:artists(id, name))`)
      .ilike('title', `%${query}%`)
      .limit(10)
    if (error) throw error
    return data
  },

  async getByAlbum(albumId) {
    const { data, error } = await supabase
      .from('songs')
      .select(`*, song_artists(role, artist:artists(id, name)), song_streaming_links(url, platform:platforms(id, name, logo, color))`)
      .eq('album_id', albumId)
      .order('created_at')
    if (error) throw error
    return data
  },

  async create(song) {
    const { data, error } = await supabase.from('songs').insert(song).select().single()
    if (error) throw error
    return data
  },

  async update(id, updates) {
    const { data, error } = await supabase.from('songs').update(updates).eq('id', id).select().single()
    if (error) throw error
    return data
  },

  async delete(id) {
    const { error } = await supabase.from('songs').delete().eq('id', id)
    if (error) throw error
  },

  async upsertArtists(songId, artists) {
    await supabase.from('song_artists').delete().eq('song_id', songId)
    if (!artists.length) return
    const { error } = await supabase.from('song_artists').insert(
      artists.map(a => ({ song_id: songId, artist_id: a.artist_id, role: a.role || 'primary' }))
    )
    if (error) throw error
  },

  async upsertStreamingLinks(songId, links) {
    await supabase.from('song_streaming_links').delete().eq('song_id', songId)
    if (!links.length) return
    const { error } = await supabase.from('song_streaming_links').insert(
      links.map(l => ({ song_id: songId, platform_id: l.platform_id, url: l.url }))
    )
    if (error) throw error
  },
}
