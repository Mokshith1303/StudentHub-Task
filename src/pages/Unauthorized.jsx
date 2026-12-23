import { Link } from 'react-router-dom'

function Unauthorized() {
  return (
    <main className="error-page">
      <span className="eyebrow">403</span>
      <h1>Unauthorized</h1>
      <p>You do not have permission to view this page.</p>
      <Link className="button" to="/dashboard">Go to dashboard</Link>
    </main>
  )
}

export default Unauthorized
