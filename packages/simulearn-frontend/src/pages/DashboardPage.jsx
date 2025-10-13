import { useMemo } from 'react'
import Sidebar from '../components/Sidebar'
import SimulationCard from '../components/SimulationCard'
import { useAuth } from '../context/AuthContext'
import { getSimulations, getUserProgressSummary } from '../services/simulationService'

export default function DashboardPage() {
  const { user } = useAuth()
  const simulations = useMemo(() => getSimulations(), [])
  const summary = useMemo(() => (user ? getUserProgressSummary(user.id) : []), [user])

  const sidebarItems = [
    { label: 'Dashboard', to: '/' },
    { label: 'My Simulations', to: '/' },
    { label: 'Progress', to: '/' },
    { label: 'Certificates', to: '/' },
  ]

  const progressById = Object.fromEntries(summary.map((s) => [s.simulationId, s]))

  return (
    <div className="flex gap-6">
      <Sidebar items={sidebarItems} />
      <div className="flex-1">
        <h1 className="text-2xl font-bold text-blue-700">Learner Dashboard</h1>
        <p className="text-sm text-gray-600">Welcome {user ? user.name : 'Guest'}. Explore available simulations below.</p>
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {simulations.map((sim) => {
            const p = progressById[sim.id] || { percent: 0, status: 'Not Started' }
            return <SimulationCard key={sim.id} sim={sim} percent={p.percent || 0} status={p.status || 'Not Started'} />
          })}
        </div>
      </div>
    </div>
  )
}
