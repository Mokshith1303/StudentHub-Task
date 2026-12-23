import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function Dashboard() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate('/login', { replace: true })
  }

  return (
    <main className="home">
      <h1>Dashboard Page</h1>
      {user && <p>Signed in as {user.name} ({user.role})</p>}
      <button className="button" type="button" onClick={handleLogout}>Logout</button>
    </main>
  )
}

export default Dashboard
