import { useState } from 'react'
import Sidebar from '../../components/Sidebar'
import { createSimulation } from '../../services/simulationService'
import { toast } from 'react-hot-toast'

export default function CreateSimulationPage() {
  const items = [
    { label: 'Create Simulation', to: '/admin/create' },
    { label: 'Manage Learners', to: '/admin/learners' },
    { label: 'Reports', to: '/admin/reports' },
  ]

  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [tasks, setTasks] = useState([{ title: '', instruction: '' }])

  const addTask = () => setTasks((t) => [...t, { title: '', instruction: '' }])
  const updateTask = (idx, field, value) => {
    setTasks((prev) => prev.map((t, i) => (i === idx ? { ...t, [field]: value } : t)))
  }
  const removeTask = (idx) => setTasks((prev) => prev.filter((_, i) => i !== idx))

  const onSubmit = (e) => {
    e.preventDefault()
    if (!title) return toast.error('Title is required')
    const sim = createSimulation({ title, description, tasks: tasks.filter((t) => t.title || t.instruction) })
    toast.success('Simulation created')
    setTitle('')
    setDescription('')
    setTasks([{ title: '', instruction: '' }])
  }

  return (
    <div className="flex gap-6">
      <Sidebar items={items} />
      <div className="flex-1">
        <h1 className="text-2xl font-bold text-blue-700">Create Simulation</h1>
        <form className="mt-6 space-y-4" onSubmit={onSubmit}>
          <div>
            <label className="block text-sm font-medium">Title</label>
            <input value={title} onChange={(e) => setTitle(e.target.value)} className="mt-1 w-full rounded border px-3 py-2" required />
          </div>
          <div>
            <label className="block text-sm font-medium">Description</label>
            <textarea value={description} onChange={(e) => setDescription(e.target.value)} className="mt-1 w-full rounded border p-2" rows={3} />
          </div>

          <div className="space-y-3">
            <div className="font-semibold">Tasks</div>
            {tasks.map((t, idx) => (
              <div key={idx} className="rounded border bg-white p-3">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-medium">Task Title</label>
                    <input value={t.title} onChange={(e) => updateTask(idx, 'title', e.target.value)} className="mt-1 w-full rounded border px-3 py-2" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium">Instruction</label>
                    <input value={t.instruction} onChange={(e) => updateTask(idx, 'instruction', e.target.value)} className="mt-1 w-full rounded border px-3 py-2" />
                  </div>
                </div>
                <div className="mt-2 text-right">
                  <button type="button" onClick={() => removeTask(idx)} className="text-sm text-red-600 hover:underline">Remove</button>
                </div>
              </div>
            ))}
            <button type="button" onClick={addTask} className="rounded bg-gray-100 px-3 py-1 text-sm hover:bg-gray-200">+ Add Task</button>
          </div>

          <button className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700">Create</button>
        </form>
      </div>
    </div>
  )
}
