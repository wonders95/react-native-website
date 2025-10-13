import { storage, KEYS } from './storage'

function generateId(prefix = 'id') {
  return `${prefix}_${Math.random().toString(36).slice(2, 8)}_${Date.now()}`
}

function seedSimulations() {
  const existing = storage.get(KEYS.simulations)
  if (existing && existing.length) return
  const simulations = [
    {
      id: generateId('sim'),
      title: 'Accounting Basics',
      description: 'Practice journal entries, ledgers, and trial balance.',
      tasks: [
        { id: generateId('task'), title: 'Record Journal Entry', instruction: 'Record a simple journal entry for office supplies purchase.' },
        { id: generateId('task'), title: 'Post to Ledger', instruction: 'Post the journal entry to the general ledger.' },
        { id: generateId('task'), title: 'Trial Balance', instruction: 'Prepare a trial balance after postings.' },
      ],
      pointsPerTask: 10,
      createdAt: new Date().toISOString(),
    },
    {
      id: generateId('sim'),
      title: 'Procurement Workflow',
      description: 'Simulate requisition, vendor selection, and PO issuance.',
      tasks: [
        { id: generateId('task'), title: 'Create Requisition', instruction: 'Draft a purchase requisition with items and quantities.' },
        { id: generateId('task'), title: 'Evaluate Vendors', instruction: 'Compare vendor quotes and select the best option.' },
        { id: generateId('task'), title: 'Issue PO', instruction: 'Generate a purchase order and send to vendor.' },
      ],
      pointsPerTask: 10,
      createdAt: new Date().toISOString(),
    },
  ]
  storage.set(KEYS.simulations, simulations)
}

export function getSimulations() {
  const sims = storage.get(KEYS.simulations, [])
  return sims
}

export function getSimulationById(simulationId) {
  const sims = getSimulations()
  return sims.find((s) => s.id === simulationId)
}

export function createSimulation({ title, description, tasks }) {
  const sims = getSimulations()
  const sim = {
    id: generateId('sim'),
    title,
    description,
    tasks: tasks.map((t) => ({ id: generateId('task'), title: t.title || 'Task', instruction: t.instruction || '' })),
    pointsPerTask: 10,
    createdAt: new Date().toISOString(),
  }
  storage.set(KEYS.simulations, [sim, ...sims])
  return sim
}

function getAllProgress() {
  return storage.get(KEYS.progress, {})
}

function setAllProgress(progress) {
  storage.set(KEYS.progress, progress)
}

export function getProgress(userId, simulationId) {
  const all = getAllProgress()
  const key = `${userId}__${simulationId}`
  return (
    all[key] || {
      simulationId,
      completedTaskIds: [],
      inputsByTaskId: {},
      startedAt: null,
      completedAt: null,
      score: 0,
    }
  )
}

export function saveProgress(userId, simulationId, progress) {
  const all = getAllProgress()
  const key = `${userId}__${simulationId}`
  all[key] = progress
  setAllProgress(all)
}

export function markTaskComplete(userId, simulationId, taskId, inputValue = '') {
  const sim = getSimulationById(simulationId)
  if (!sim) throw new Error('Simulation not found')
  const prev = getProgress(userId, simulationId)
  const isNew = !prev.startedAt
  const completedTaskIds = [...new Set([...(prev.completedTaskIds || []), taskId])]
  const inputsByTaskId = { ...(prev.inputsByTaskId || {}), [taskId]: inputValue }
  const totalTasks = sim.tasks.length
  const pointsPerTask = sim.pointsPerTask || 10
  const score = completedTaskIds.length * pointsPerTask
  const completedAt = completedTaskIds.length === totalTasks ? new Date().toISOString() : null
  const next = {
    simulationId,
    completedTaskIds,
    inputsByTaskId,
    startedAt: isNew ? new Date().toISOString() : prev.startedAt,
    completedAt,
    score,
  }
  saveProgress(userId, simulationId, next)
  return next
}

export function getStatus(userId, simulationId) {
  const sim = getSimulationById(simulationId)
  const progress = getProgress(userId, simulationId)
  if (!sim || !progress || !progress.completedTaskIds) return 'Not Started'
  if (progress.completedTaskIds.length === 0) return 'Not Started'
  if (progress.completedTaskIds.length < sim.tasks.length) return 'In Progress'
  return 'Completed'
}

export function getUserProgressSummary(userId) {
  const sims = getSimulations()
  return sims.map((sim) => {
    const p = getProgress(userId, sim.id)
    const totalTasks = sim.tasks.length
    const percent = totalTasks ? Math.round((p.completedTaskIds.length / totalTasks) * 100) : 0
    const status = p.completedTaskIds.length === 0 ? 'Not Started' : p.completedTaskIds.length === totalTasks ? 'Completed' : 'In Progress'
    return {
      simulationId: sim.id,
      title: sim.title,
      description: sim.description,
      totalTasks,
      completedTasks: p.completedTaskIds.length,
      percent,
      status,
      score: p.score || 0,
    }
  })
}

export function getAverageScoresPerSimulation() {
  const sims = getSimulations()
  const all = getAllProgress()
  const totals = {}
  const counts = {}
  for (const key of Object.keys(all)) {
    const entry = all[key]
    if (!totals[entry.simulationId]) {
      totals[entry.simulationId] = 0
      counts[entry.simulationId] = 0
    }
    totals[entry.simulationId] += entry.score || 0
    counts[entry.simulationId] += 1
  }
  return sims.map((s) => ({
    simulationId: s.id,
    title: s.title,
    averageScore: counts[s.id] ? Math.round(totals[s.id] / counts[s.id]) : 0,
  }))
}

export function getTotals() {
  const users = storage.get(KEYS.users, [])
  const sims = getSimulations()
  const all = storage.get(KEYS.progress, {})
  const completed = Object.values(all).filter((p) => p.completedAt).length
  return {
    totalUsers: users.length,
    totalSimulations: sims.length,
    totalCompletions: completed,
  }
}

// Seed data on module import
seedSimulations()
