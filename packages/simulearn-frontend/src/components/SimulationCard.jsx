import { Link } from 'react-router-dom'
import ProgressBar from './ProgressBar'

export default function SimulationCard({ sim, status, percent }) {
  return (
    <div className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm flex flex-col">
      <div className="flex-1">
        <h3 className="text-lg font-semibold text-gray-900">{sim.title}</h3>
        <p className="mt-1 text-sm text-gray-600">{sim.description}</p>
      </div>
      <div className="mt-4 flex items-center gap-3">
        <ProgressBar value={percent} />
        <span className="text-xs text-gray-600 w-16 text-right">{percent}%</span>
      </div>
      <div className="mt-2 text-sm"><span className="rounded bg-gray-100 px-2 py-1">{status}</span></div>
      <div className="mt-4">
        <Link
          to={`/simulation/${sim.id}`}
          className="inline-block rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
        >
          {status === 'Not Started' ? 'Start Simulation' : 'Continue'}
        </Link>
      </div>
    </div>
  )
}
