import { useMemo, useState } from 'react'
import { useParams } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useSimulation } from '../context/SimulationContext'
import { getSimulationById } from '../services/simulationService'
import ProgressBar from '../components/ProgressBar'
import ScoreFeedback from '../components/ScoreFeedback'
import { generateCertificate } from '../services/certificateService'

export default function SimulationPage() {
  const { id } = useParams()
  const { user } = useAuth()
  const { getUserProgress, completeTask } = useSimulation()

  const [activeTaskIndex, setActiveTaskIndex] = useState(0)
  const sim = useMemo(() => getSimulationById(id), [id])
  const progress = useMemo(() => (user ? getUserProgress(id) : null), [user, id, getUserProgress])

  if (!sim) return <div>Simulation not found.</div>

  const totalTasks = sim.tasks.length
  const completed = progress?.completedTaskIds?.length || 0
  const percent = totalTasks ? Math.round((completed / totalTasks) * 100) : 0

  const activeTask = sim.tasks[activeTaskIndex]
  const isCompleted = progress?.completedTaskIds?.includes(activeTask.id)
  const [inputValue, setInputValue] = useState(progress?.inputsByTaskId?.[activeTask.id] || '')

  const onCompleteTask = () => {
    completeTask(id, activeTask.id, inputValue)
  }

  const onFinish = () => {
    generateCertificate({ learnerName: user?.name || 'Learner', simulationTitle: sim.title })
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-blue-700">{sim.title}</h1>
        <p className="text-gray-600">{sim.description}</p>
      </div>

      <ProgressBar value={percent} />
      <div className="text-sm text-gray-700">{completed} of {totalTasks} tasks completed</div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="md:col-span-1 space-y-2">
          {sim.tasks.map((t, idx) => (
            <button
              key={t.id}
              onClick={() => setActiveTaskIndex(idx)}
              className={`w-full text-left rounded px-3 py-2 border ${idx === activeTaskIndex ? 'bg-blue-50 border-blue-200' : 'bg-white hover:bg-gray-50'}`}
            >
              <div className="font-medium">Step {idx + 1}: {t.title}</div>
              {progress?.completedTaskIds?.includes(t.id) && <div className="text-xs text-green-600">Completed</div>}
            </button>
          ))}
        </div>
        <div className="md:col-span-3">
          <div className="rounded border bg-white p-4">
            <div className="text-lg font-semibold">{activeTask.title}</div>
            <p className="text-sm text-gray-700 mt-1">{activeTask.instruction}</p>
            <div className="mt-4">
              <label className="block text-sm font-medium">Your input/answer</label>
              <textarea value={inputValue} onChange={(e) => setInputValue(e.target.value)} className="mt-1 w-full rounded border p-2" rows={4} />
            </div>
            <div className="mt-4 flex gap-2">
              <button onClick={onCompleteTask} className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700">Mark Completed</button>
              {isCompleted && <span className="text-green-700 self-center text-sm">Saved</span>}
            </div>
          </div>

          {percent === 100 && (
            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
              <ScoreFeedback score={progress?.score || 0} total={(sim.pointsPerTask || 10) * totalTasks} />
              <div className="rounded-lg border bg-white p-4">
                <div className="font-semibold">Completion</div>
                <p className="text-sm text-gray-700 mt-1">Great job completing this simulation. You can download your certificate.</p>
                <button onClick={onFinish} className="mt-3 rounded bg-green-600 px-4 py-2 text-white hover:bg-green-700">Download Certificate</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
