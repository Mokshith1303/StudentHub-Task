import { Link } from 'react-router-dom'

function Home() {
  return (
    <main className="home">
      <h1>Home</h1>
      <section className="hero-section">
        <div>
          <span className="eyebrow">Learn. Build. Grow.</span>
          <h1>Your learning journey,<br />all in one place.</h1>
          <p>Discover courses, track progress, and build skills with a community designed for your success.</p>
          <div className="hero-actions">
            <Link className="button" to="/courses">Explore Courses</Link>
            <Link className="button button-secondary" to="/register">Start Learning</Link>
          </div>
        </div>
        <div className="hero-card">
          <div className="progress-ring"><span>72%</span></div>
          <div>
            <strong>Weekly Progress</strong>
            <p>Keep going — you are ahead of 68% of learners.</p>
          </div>
        </div>
      </section>
    </main>
  )
}

export default Home
