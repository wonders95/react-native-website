// Simple JSON storage helpers for localStorage
export const storage = {
  get(key, defaultValue = null) {
    try {
      if (typeof window === 'undefined') return defaultValue
      const raw = window.localStorage.getItem(key)
      return raw ? JSON.parse(raw) : defaultValue
    } catch {
      return defaultValue
    }
  },
  set(key, value) {
    try {
      if (typeof window === 'undefined') return
      window.localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // ignore write errors in mock storage
    }
  },
  remove(key) {
    try {
      if (typeof window === 'undefined') return
      window.localStorage.removeItem(key)
    } catch {
      // ignore
    }
  },
}

export const KEYS = {
  users: 'sl_users',
  currentUser: 'sl_current_user',
  simulations: 'sl_simulations',
  progress: 'sl_progress',
}
