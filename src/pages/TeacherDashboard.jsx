function TeacherDashboard() {
  return (
    <main className="admin-page">
      <span className="eyebrow">Instructor tools</span>
      <h1>Teacher Dashboard</h1>
      <div className="stat-grid">
        <article className="stat-card"><span>Active classes</span><strong>6</strong></article>
        <article className="stat-card"><span>Students</span><strong>184</strong></article>
        <article className="stat-card"><span>Assignments to review</span><strong>12</strong></article>
      </div>
    </main>
  )
}

export default TeacherDashboard
