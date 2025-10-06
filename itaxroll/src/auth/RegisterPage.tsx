import { useState } from 'react'
import { createUserWithEmailAndPassword } from 'firebase/auth'
import { FirebaseError } from 'firebase/app'
import { Link, useNavigate } from 'react-router-dom'
import { auth } from './firebase'

export default function RegisterPage() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError(null)
    setLoading(true)
    try {
      await createUserWithEmailAndPassword(auth, email, password)
      navigate('/')
    } catch (err: unknown) {
      const message = err instanceof FirebaseError
        ? err.message
        : err instanceof Error
        ? err.message
        : 'Registration failed'
      setError(message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-white/5 border border-white/10 rounded-xl p-6">
        <h1 className="text-2xl font-semibold text-accent-300 mb-4">Create account</h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm mb-1">Email</label>
            <input
              type="email"
              className="w-full rounded-md bg-white/10 border border-white/10 p-2 focus:outline-none focus:ring-2 focus:ring-accent-500"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div>
            <label className="block text-sm mb-1">Password</label>
            <input
              type="password"
              className="w-full rounded-md bg-white/10 border border-white/10 p-2 focus:outline-none focus:ring-2 focus:ring-accent-500"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          {error && <p className="text-red-300 text-sm">{error}</p>}
          <button type="submit" disabled={loading} className="w-full bg-accent-500 hover:bg-accent-600 text-black font-medium py-2 rounded-md disabled:opacity-50">
            {loading ? 'Creating...' : 'Create account'}
          </button>
        </form>
        <p className="mt-4 text-sm">
          Have an account? <Link className="text-accent-300" to="/login">Sign in</Link>
        </p>
      </div>
    </div>
  )
}
