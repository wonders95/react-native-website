import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { SimulationProvider } from '../context/SimulationContext'

export default function Navbar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <header className="bg-white shadow">
      <div className="mx-auto max-w-7xl px-4 py-4 flex items-center justify-between">
        <Link to="/" className="font-bold text-xl text-blue-700">SimuLearn Africa</Link>
        <nav className="flex items-center gap-4 text-sm">
          <NavLink to="/" className={({ isActive }) => (isActive ? 'text-blue-700' : 'text-gray-600 hover:text-blue-700')}>Dashboard</NavLink>
          {user?.role === 'admin' && (
            <>
              <NavLink to="/admin" className={({ isActive }) => (isActive ? 'text-blue-700' : 'text-gray-600 hover:text-blue-700')}>Admin</NavLink>
              <NavLink to="/admin/create" className={({ isActive }) => (isActive ? 'text-blue-700' : 'text-gray-600 hover:text-blue-700')}>Create Simulation</NavLink>
              <NavLink to="/admin/learners" className={({ isActive }) => (isActive ? 'text-blue-700' : 'text-gray-600 hover:text-blue-700')}>Learners</NavLink>
              <NavLink to="/admin/reports" className={({ isActive }) => (isActive ? 'text-blue-700' : 'text-gray-600 hover:text-blue-700')}>Reports</NavLink>
            </>
          )}
          {!user && <NavLink to="/login" className={({ isActive }) => (isActive ? 'text-blue-700' : 'text-gray-600 hover:text-blue-700')}>Login</NavLink>}
          {!user && <NavLink to="/register" className={({ isActive }) => (isActive ? 'text-blue-700' : 'text-gray-600 hover:text-blue-700')}>Register</NavLink>}
          {user && (
            <button onClick={handleLogout} className="ml-2 rounded bg-blue-600 px-3 py-1 text-white hover:bg-blue-700">Logout</button>
          )}
        </nav>
      </div>
    </header>
  )
}
