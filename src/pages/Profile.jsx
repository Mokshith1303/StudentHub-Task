import { useAuth } from '../context/AuthContext'

function Profile() {
  const { user } = useAuth()
  return (
    <div className="profile-page">
      <div className="avatar">{user?.name?.charAt(0)?.toUpperCase() || 'S'}</div>
      <div>
        <span className="eyebrow">My profile</span>
        <h1>{user?.name || 'Student'}</h1>
        <p>{user?.email}</p>
        <span className="role-badge">{user?.role}</span>
      </div>
    </div>
  )
}

export default Profile
