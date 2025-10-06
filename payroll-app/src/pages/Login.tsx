import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      await login(email, password)
      navigate('/dashboard')
    } catch (err: any) {
      setError(err?.message || 'Failed to login')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-md mx-auto bg-purple-800/40 border border-purple-700 rounded p-6 text-white">
      <h1 className="text-2xl font-bold mb-4 text-yellow-400">Welcome back</h1>
      <form onSubmit={onSubmit} className="space-y-4">
        <div>
          <label className="block mb-1">Email</label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-3 py-2 rounded bg-purple-950 border border-purple-700 focus:outline-none focus:ring-2 focus:ring-yellow-400"
          />
        </div>
        <div>
          <label className="block mb-1">Password</label>
          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-3 py-2 rounded bg-purple-950 border border-purple-700 focus:outline-none focus:ring-2 focus:ring-yellow-400"
          />
        </div>
        {error && <div className="text-red-400 text-sm">{error}</div>}
        <button disabled={loading} className="bg-purple-600 hover:bg-purple-500 text-white font-semibold px-4 py-2 rounded w-full">{loading ? 'Signing in...' : 'Sign In'}</button>
      </form>
      <div className="mt-4 text-sm">
        New here? <Link to="/register" className="text-yellow-400">Create an account</Link>
      </div>
    </div>
  )
}
