import Sidebar from '../../components/Sidebar'
import { getAverageScoresPerSimulation } from '../../services/simulationService'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'

export default function ReportsPage() {
  const items = [
    { label: 'Create Simulation', to: '/admin/create' },
    { label: 'Manage Learners', to: '/admin/learners' },
    { label: 'Reports', to: '/admin/reports' },
  ]

  const data = getAverageScoresPerSimulation().map((d) => ({ name: d.title, score: d.averageScore }))

  return (
    <div className="flex gap-6">
      <Sidebar items={items} />
      <div className="flex-1">
        <h1 className="text-2xl font-bold text-blue-700">Reports</h1>
        <div className="mt-6 rounded border bg-white p-4">
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="score" fill="#2563eb" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  )
}
