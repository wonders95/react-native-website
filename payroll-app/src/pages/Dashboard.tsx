import ProtectedRoute from '../components/ProtectedRoute'
import { useAuth } from '../context/AuthContext'
import { Link } from 'react-router-dom'

export default function Dashboard() {
  const { user, logout } = useAuth()
  return (
    <ProtectedRoute>
      <div className="text-white">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-yellow-400">Dashboard</h1>
          <button onClick={logout} className="bg-yellow-500 hover:bg-yellow-400 text-black font-semibold px-4 py-2 rounded">Sign out</button>
        </div>
        <div className="space-y-3">
          <div>Signed in as <span className="text-yellow-400 font-medium">{user?.email}</span></div>
          <Link to="/payroll" className="bg-purple-600 hover:bg-purple-500 text-white font-semibold px-4 py-2 rounded inline-block">Go to Payroll</Link>
        </div>
      </div>
    </ProtectedRoute>
  )
}
