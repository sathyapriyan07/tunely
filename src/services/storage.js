import { supabase } from './supabase'

const BUCKET = 'music-images'

export const storageService = {
  async upload(file, folder = 'general') {
    const ext = file.name.split('.').pop()
    const path = `${folder}/${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`
    const { error } = await supabase.storage.from(BUCKET).upload(path, file, { upsert: false })
    if (error) throw error
    return path
  },

  getPublicUrl(filePath) {
    const { data } = supabase.storage.from(BUCKET).getPublicUrl(filePath)
    return data.publicUrl
  },

  async remove(filePath) {
    const { error } = await supabase.storage.from(BUCKET).remove([filePath])
    if (error) throw error
  },
}
