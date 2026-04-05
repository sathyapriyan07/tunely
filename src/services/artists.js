import { supabase } from './supabase'

export const artistsService = {
  async getAll({ page = 1, limit = 20 } = {}) {
    const from = (page - 1) * limit
    const { data, error, count } = await supabase
      .from('artists')
      .select('*', { count: 'exact' })
      .range(from, from + limit - 1)
      .order('name')
    if (error) throw error
    return { data, count }
  },

  async getById(id) {
    const { data, error } = await supabase
      .from('artists')
      .select('*')
      .eq('id', id)
      .single()
    if (error) throw error
    return data
  },

  async getTopSongs(artistId, limit = 5) {
    const { data, error } = await supabase
      .from('song_artists')
      .select(`role, song:songs(*, album:albums(id, title, cover_image), song_streaming_links(url, platform:platforms(id, name, logo, color)))`)
      .eq('artist_id', artistId)
      .limit(limit)
    if (error) throw error
    return data?.map(d => d.song) || []
  },

  async getAlbums(artistId) {
    const { data, error } = await supabase
      .from('albums')
      .select('*')
      .eq('artist_id', artistId)
      .order('release_date', { ascending: false })
    if (error) throw error
    return data
  },

  async search(query) {
    const { data, error } = await supabase
      .from('artists')
      .select('id, name, profile_image')
      .ilike('name', `%${query}%`)
      .limit(10)
    if (error) throw error
    return data
  },

  async create(artist) {
    const { data, error } = await supabase.from('artists').insert(artist).select().single()
    if (error) throw error
    return data
  },

  async update(id, updates) {
    const { data, error } = await supabase.from('artists').update(updates).eq('id', id).select().single()
    if (error) throw error
    return data
  },

  async delete(id) {
    const { error } = await supabase.from('artists').delete().eq('id', id)
    if (error) throw error
  },
}
