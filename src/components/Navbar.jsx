import { Link, NavLink } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function Navbar() {
  const { user, logout } = useAuth()

  return (
    <nav className="navbar">
      <Link className="brand" to="/">
        <span className="brand-mark">S</span>
        StudentHub
      </Link>
      <div className="nav-links">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/about">About</NavLink>
        {user ? (
          <>
            <NavLink to="/dashboard">Dashboard</NavLink>
            {user.role === 'admin' && <NavLink to="/admin">Admin</NavLink>}
            {user.role === 'teacher' && <NavLink to="/teacher">Teacher</NavLink>}
            <button className="button button-small button-ghost" onClick={logout}>Logout</button>
          </>
        ) : (
          <>
            <NavLink to="/login">Login</NavLink>
            <NavLink className="button button-small" to="/register">Get Started</NavLink>
          </>
        )}
      </div>
    </nav>
  )
}

export default Navbar
