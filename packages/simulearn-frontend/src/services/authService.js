import { storage, KEYS } from './storage'

function generateId(prefix = 'id') {
  return `${prefix}_${Math.random().toString(36).slice(2, 8)}_${Date.now()}`
}

function seedAdmin() {
  const users = storage.get(KEYS.users, [])
  if (!users.find((u) => u.role === 'admin')) {
    const admin = {
      id: generateId('user'),
      name: 'Admin User',
      email: 'admin@simulearn.africa',
      password: 'admin123',
      role: 'admin',
      createdAt: new Date().toISOString(),
    }
    storage.set(KEYS.users, [...users, admin])
  }
}

export function getUsers() {
  return (storage.get(KEYS.users, []) || []).map(({ password, ...rest }) => rest)
}

export function register({ name, email, password, role = 'learner' }) {
  const users = storage.get(KEYS.users, [])
  if (users.find((u) => u.email.toLowerCase() === email.toLowerCase())) {
    throw new Error('Email already registered')
  }
  const newUser = {
    id: generateId('user'),
    name,
    email,
    password,
    role,
    createdAt: new Date().toISOString(),
  }
  const token = generateId('token')
  storage.set(KEYS.users, [...users, newUser])
  storage.set(KEYS.currentUser, { userId: newUser.id, token })
  return { user: { ...newUser, password: undefined }, token }
}

export function login({ email, password }) {
  const users = storage.get(KEYS.users, [])
  const match = users.find((u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password)
  if (!match) throw new Error('Invalid email or password')
  const token = generateId('token')
  storage.set(KEYS.currentUser, { userId: match.id, token })
  const { password: _pw, ...user } = match
  return { user, token }
}

export function logout() {
  storage.remove(KEYS.currentUser)
}

export function getCurrentAuth() {
  const session = storage.get(KEYS.currentUser)
  if (!session) return null
  const users = storage.get(KEYS.users, [])
  const match = users.find((u) => u.id === session.userId)
  if (!match) return null
  const { password: _pw, ...user } = match
  return { user, token: session.token }
}

// Seed initial admin on module load
seedAdmin()
