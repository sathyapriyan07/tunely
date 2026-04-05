import { supabase } from './supabase'

export const sectionsService = {
  async getActive() {
    const { data, error } = await supabase
      .from('sections')
      .select(`*, section_items(id, item_id, position)`)
      .eq('is_active', true)
      .order('position')
    if (error) throw error
    return data
  },

  async getAll() {
    const { data, error } = await supabase
      .from('sections')
      .select(`*, section_items(id, item_id, position)`)
      .order('position')
    if (error) throw error
    return data
  },

  async create(section) {
    const { data, error } = await supabase.from('sections').insert(section).select().single()
    if (error) throw error
    return data
  },

  async update(id, updates) {
    const { data, error } = await supabase.from('sections').update(updates).eq('id', id).select().single()
    if (error) throw error
    return data
  },

  async delete(id) {
    const { error } = await supabase.from('sections').delete().eq('id', id)
    if (error) throw error
  },

  async upsertItems(sectionId, items) {
    await supabase.from('section_items').delete().eq('section_id', sectionId)
    if (!items.length) return
    const { error } = await supabase.from('section_items').insert(
      items.map((item, i) => ({ section_id: sectionId, item_id: item.id || item, position: i }))
    )
    if (error) throw error
  },

  async reorderSections(orderedIds) {
    const updates = orderedIds.map((id, i) =>
      supabase.from('sections').update({ position: i }).eq('id', id)
    )
    await Promise.all(updates)
  },
}
