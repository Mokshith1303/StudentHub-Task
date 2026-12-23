import { createContext, useContext, useState } from 'react'

const AuthContext = createContext(null)

export function useAuth() {
  return useContext(AuthContext)
}

const DEMO_USERS = [
  { email: 'student@example.com', password: '123456', name: 'Alex', role: 'student' },
  { email: 'admin@example.com', password: 'admin123', name: 'Admin', role: 'admin' },
  { email: 'teacher@example.com', password: 'teach123', name: 'Taylor', role: 'teacher' },
]

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('studenthub_user') || localStorage.getItem('studenthub-user')
    return saved ? JSON.parse(saved) : null
  })

  function login(email, password) {
    const found = DEMO_USERS.find(
      (demoUser) => demoUser.email === email && demoUser.password === password,
    )
    if (!found) throw new Error('Invalid credentials')
    setUser(found)
    localStorage.setItem('studenthub_user', JSON.stringify(found))
  }

  function logout() {
    setUser(null)
    localStorage.removeItem('studenthub_user')
    localStorage.removeItem('studenthub-user')
  }

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}
