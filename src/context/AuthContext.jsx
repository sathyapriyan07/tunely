import { createContext, useContext, useEffect, useState } from 'react'
import { authService } from '../services/auth'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [isAdmin, setIsAdmin] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    authService.getSession().then(async session => {
      setUser(session?.user || null)
      if (session?.user) {
        const admin = await authService.isAdmin(session.user.id)
        setIsAdmin(admin)
      }
      setLoading(false)
    })

    const { data: { subscription } } = authService.onAuthStateChange(async (event, session) => {
      setUser(session?.user || null)
      if (session?.user) {
        const admin = await authService.isAdmin(session.user.id)
        setIsAdmin(admin)
      } else {
        setIsAdmin(false)
      }
    })

    return () => subscription.unsubscribe()
  }, [])

  return (
    <AuthContext.Provider value={{ user, isAdmin, loading }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
