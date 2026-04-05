import { supabase } from './supabase'

export const albumsService = {
  async getAll({ page = 1, limit = 20 } = {}) {
    const from = (page - 1) * limit
    const { data, error, count } = await supabase
      .from('albums')
      .select(`*, artist:artists(id, name, profile_image)`, { count: 'exact' })
      .range(from, from + limit - 1)
      .order('release_date', { ascending: false })
    if (error) throw error
    return { data, count }
  },

  async getById(id) {
    const { data, error } = await supabase
      .from('albums')
      .select(`*, artist:artists(id, name, profile_image)`)
      .eq('id', id)
      .single()
    if (error) throw error
    return data
  },

  async search(query) {
    const { data, error } = await supabase
      .from('albums')
      .select(`id, title, cover_image, release_date, artist:artists(id, name)`)
      .ilike('title', `%${query}%`)
      .limit(10)
    if (error) throw error
    return data
  },

  async create(album) {
    const { data, error } = await supabase.from('albums').insert(album).select().single()
    if (error) throw error
    return data
  },

  async update(id, updates) {
    const { data, error } = await supabase.from('albums').update(updates).eq('id', id).select().single()
    if (error) throw error
    return data
  },

  async delete(id) {
    const { error } = await supabase.from('albums').delete().eq('id', id)
    if (error) throw error
  },
}
