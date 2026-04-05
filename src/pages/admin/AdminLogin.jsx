import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Music2, Eye, EyeOff } from 'lucide-react'
import { authService } from '../../services/auth'

export default function AdminLogin() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPw, setShowPw] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const { user } = await authService.signIn(email, password)
      const admin = await authService.isAdmin(user.id)
      if (!admin) { setError('Access denied. Admin only.'); return }
      navigate('/admin')
    } catch (err) {
      setError(err.message || 'Sign in failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center px-4">
      {/* Background glow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#fa2d55]/8 rounded-full blur-3xl" />
      </div>

      <div className="w-full max-w-sm relative">
        <div className="text-center mb-8">
          <div className="w-12 h-12 rounded-2xl bg-[#fa2d55] flex items-center justify-center mx-auto mb-4 shadow-xl shadow-[#fa2d55]/30">
            <Music2 size={22} className="text-white" />
          </div>
          <h1 className="text-xl font-bold text-[#f2f2f7] tracking-tight">Tunely Admin</h1>
          <p className="text-sm text-[#8e8e93] mt-1">Sign in to manage your music</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-[#161616] border border-white/[0.07] rounded-2xl p-6 space-y-4 shadow-2xl">
          {error && (
            <div className="flex items-center gap-2 text-sm text-red-400 bg-red-500/10 border border-red-500/20 px-3.5 py-2.5 rounded-xl">
              <span className="w-1.5 h-1.5 rounded-full bg-red-400 flex-shrink-0" />
              {error}
            </div>
          )}

          <div>
            <label className="text-xs font-medium text-[#8e8e93] mb-1.5 block">Email</label>
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
              placeholder="admin@example.com"
              className="w-full bg-white/5 border border-white/8 rounded-xl px-3.5 py-2.5 text-sm text-[#f2f2f7] placeholder-[#48484a] focus:outline-none focus:border-[#fa2d55]/50 focus:bg-white/8 transition-all duration-200"
            />
          </div>

          <div>
            <label className="text-xs font-medium text-[#8e8e93] mb-1.5 block">Password</label>
            <div className="relative">
              <input
                type={showPw ? 'text' : 'password'}
                value={password}
                onChange={e => setPassword(e.target.value)}
                required
                placeholder="••••••••"
                className="w-full bg-white/5 border border-white/8 rounded-xl px-3.5 py-2.5 pr-10 text-sm text-[#f2f2f7] placeholder-[#48484a] focus:outline-none focus:border-[#fa2d55]/50 focus:bg-white/8 transition-all duration-200"
              />
              <button
                type="button"
                onClick={() => setShowPw(v => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#48484a] hover:text-[#8e8e93] transition-colors"
              >
                {showPw ? <EyeOff size={15} /> : <Eye size={15} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#fa2d55] hover:bg-[#e0193f] disabled:opacity-50 text-white py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 shadow-lg shadow-[#fa2d55]/20 mt-2"
          >
            {loading ? 'Signing in…' : 'Sign In'}
          </button>
        </form>
      </div>
    </div>
  )
}
