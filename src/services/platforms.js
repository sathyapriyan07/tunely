import { supabase } from './supabase'

export const platformsService = {
  async getAll() {
    const { data, error } = await supabase.from('platforms').select('*').order('name')
    if (error) throw error
    return data
  },

  async create(platform) {
    const { data, error } = await supabase.from('platforms').insert(platform).select().single()
    if (error) throw error
    return data
  },

  async update(id, updates) {
    const { data, error } = await supabase.from('platforms').update(updates).eq('id', id).select().single()
    if (error) throw error
    return data
  },

  async delete(id) {
    const { error } = await supabase.from('platforms').delete().eq('id', id)
    if (error) throw error
  },
}
