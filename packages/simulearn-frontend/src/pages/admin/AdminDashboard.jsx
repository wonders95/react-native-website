import Sidebar from '../../components/Sidebar'
import { Link } from 'react-router-dom'
import { getTotals } from '../../services/simulationService'

export default function AdminDashboard() {
  const totals = getTotals()
  const items = [
    { label: 'Create Simulation', to: '/admin/create' },
    { label: 'Manage Learners', to: '/admin/learners' },
    { label: 'Reports', to: '/admin/reports' },
  ]

  return (
    <div className="flex gap-6">
      <Sidebar items={items} />
      <div className="flex-1">
        <h1 className="text-2xl font-bold text-blue-700">Admin Dashboard</h1>
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded border bg-white p-4">
            <div className="text-sm text-gray-600">Total Users</div>
            <div className="text-2xl font-bold">{totals.totalUsers}</div>
          </div>
          <div className="rounded border bg-white p-4">
            <div className="text-sm text-gray-600">Simulations</div>
            <div className="text-2xl font-bold">{totals.totalSimulations}</div>
          </div>
          <div className="rounded border bg-white p-4">
            <div className="text-sm text-gray-600">Completions</div>
            <div className="text-2xl font-bold">{totals.totalCompletions}</div>
          </div>
        </div>

        <div className="mt-6">
          <Link to="/admin/create" className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700">Create Simulation</Link>
        </div>
      </div>
    </div>
  )
}
