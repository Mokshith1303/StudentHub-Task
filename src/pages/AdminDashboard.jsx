function AdminDashboard() {
  return (
    <main className="admin-page">
      <span className="eyebrow">Administration</span>
      <h1>Admin Dashboard</h1>
      <div className="stat-grid">
        <article className="stat-card"><span>Total students</span><strong>1,248</strong></article>
        <article className="stat-card"><span>Published courses</span><strong>36</strong></article>
        <article className="stat-card"><span>Active instructors</span><strong>18</strong></article>
      </div>
    </main>
  )
}

export default AdminDashboard
