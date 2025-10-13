import Sidebar from '../../components/Sidebar'
import { getUsers } from '../../services/authService'
import { getUserProgressSummary } from '../../services/simulationService'

export default function ManageLearnersPage() {
  const items = [
    { label: 'Create Simulation', to: '/admin/create' },
    { label: 'Manage Learners', to: '/admin/learners' },
    { label: 'Reports', to: '/admin/reports' },
  ]

  const users = getUsers()

  return (
    <div className="flex gap-6">
      <Sidebar items={items} />
      <div className="flex-1">
        <h1 className="text-2xl font-bold text-blue-700">Manage Learners</h1>
        <div className="mt-6 overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200 bg-white">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
                <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Role</th>
                <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Simulations</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {users.map((u) => {
                const summary = getUserProgressSummary(u.id)
                return (
                  <tr key={u.id}>
                    <td className="px-4 py-2 text-sm">{u.name}</td>
                    <td className="px-4 py-2 text-sm">{u.email}</td>
                    <td className="px-4 py-2 text-sm">{u.role}</td>
                    <td className="px-4 py-2 text-sm">
                      <ul className="list-disc pl-5">
                        {summary.map((s) => (
                          <li key={s.simulationId}>{s.title}: {s.status} ({s.percent}%)</li>
                        ))}
                      </ul>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
