import './App.css'
import { Routes, Route, Navigate } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import Navbar from './components/Navbar'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import DashboardPage from './pages/DashboardPage'
import SimulationPage from './pages/SimulationPage'
import AdminDashboard from './pages/admin/AdminDashboard'
import CreateSimulationPage from './pages/admin/CreateSimulationPage'
import ManageLearnersPage from './pages/admin/ManageLearnersPage'
import ReportsPage from './pages/admin/ReportsPage'
import { AuthProvider, useAuth } from './context/AuthContext'
import { SimulationProvider } from './context/SimulationContext'

function PrivateRoute({ children, roles }) {
  const { user } = useAuth()
  if (!user) return <Navigate to="/login" replace />
  if (roles && !roles.includes(user.role)) return <Navigate to="/" replace />
  return children
}

function App() {
  return (
    <AuthProvider>
      <SimulationProvider>
        <div className="min-h-screen bg-gray-50 text-gray-900">
          <Navbar />
          <main className="mx-auto max-w-7xl px-4 py-6">
            <Routes>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route
              path="/simulation/:id"
              element={
                <PrivateRoute roles={["learner", "admin"]}>
                  <SimulationPage />
                </PrivateRoute>
              }
            />
            <Route
              path="/admin"
              element={
                <PrivateRoute roles={["admin"]}>
                  <AdminDashboard />
                </PrivateRoute>
              }
            />
            <Route
              path="/admin/create"
              element={
                <PrivateRoute roles={["admin"]}>
                  <CreateSimulationPage />
                </PrivateRoute>
              }
            />
            <Route
              path="/admin/learners"
              element={
                <PrivateRoute roles={["admin"]}>
                  <ManageLearnersPage />
                </PrivateRoute>
              }
            />
            <Route
              path="/admin/reports"
              element={
                <PrivateRoute roles={["admin"]}>
                  <ReportsPage />
                </PrivateRoute>
              }
            />
          </Routes>
        </main>
        <Toaster position="top-right" />
      </div>
      </SimulationProvider>
    </AuthProvider>
  )
}

export default App
