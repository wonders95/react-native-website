import { createContext, useContext, useMemo, useState } from 'react'
import { getProgress, markTaskComplete } from '../services/simulationService'
import { useAuth } from './AuthContext'

const SimulationContext = createContext(null)

export function SimulationProvider({ children }) {
  const { user } = useAuth()
  const [version, setVersion] = useState(0)

  const refresh = () => setVersion((v) => v + 1)

  const getUserProgress = (simulationId) => {
    if (!user) return null
    return getProgress(user.id, simulationId)
  }

  const completeTask = (simulationId, taskId, inputValue) => {
    if (!user) return
    markTaskComplete(user.id, simulationId, taskId, inputValue)
    refresh()
  }

  const value = useMemo(
    () => ({ version, getUserProgress, completeTask }),
    [version]
  )

  return <SimulationContext.Provider value={value}>{children}</SimulationContext.Provider>
}

export function useSimulation() {
  const ctx = useContext(SimulationContext)
  if (!ctx) throw new Error('useSimulation must be used within SimulationProvider')
  return ctx
}
