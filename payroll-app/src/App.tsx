import { BrowserRouter, Routes, Route, Link, Navigate } from 'react-router-dom'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import Payroll from './pages/Payroll'

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col bg-purple-950 text-white">
        <header className="bg-purple-900 text-white px-4 py-3 shadow">
          <div className="max-w-5xl mx-auto flex items-center justify-between">
            <Link to="/" className="font-bold text-xl text-yellow-400">iTaxRoll</Link>
            <nav className="space-x-4">
              <Link to="/login" className="hover:text-yellow-400">Login</Link>
              <Link to="/register" className="hover:text-yellow-400">Register</Link>
            </nav>
          </div>
        </header>
        <main className="flex-1 max-w-5xl mx-auto w-full px-4 py-6">
          <Routes>
            <Route path="/" element={<Navigate to="/login" replace />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/payroll" element={<Payroll />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  )
}

export default App
