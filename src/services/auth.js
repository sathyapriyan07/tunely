import { supabase } from './supabase'

export const authService = {
  async signIn(email, password) {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) throw error
    return data
  },

  async signOut() {
    const { error } = await supabase.auth.signOut()
    if (error) throw error
  },

  async getSession() {
    const { data: { session } } = await supabase.auth.getSession()
    return session
  },

  async isAdmin(userId) {
    const { data, error } = await supabase
      .from('user_roles')
      .select('is_admin')
      .eq('user_id', userId)
      .single()
    if (error) return false
    return data?.is_admin || false
  },

  onAuthStateChange(callback) {
    return supabase.auth.onAuthStateChange(callback)
  },
}
