import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useDebounce } from '../hooks/useDebounce'
import { useThrottle } from '../hooks/useThrottle'
import { loadAssignments, saveAssignments } from '../data/assignments'

function Assignments() {
  const { user } = useAuth()
  const [assignments, setAssignments] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [query, setQuery] = useState('')
  const [scrollY, setScrollY] = useState(0)
  const debouncedQuery = useDebounce(query, 500)
  const throttledScroll = useThrottle(scrollY, 500)
  const [form, setForm] = useState({
    title: '',
    course: '',
    dueDate: '',
    description: '',
  })

  async function loadData() {
    setLoading(true)
    setError('')
    try {
      setAssignments(await loadAssignments())
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadData()

    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  function deleteAssignment(id) {
    const next = assignments.filter((assignment) => assignment.id !== id)
    setAssignments(next)
    saveAssignments(next)
  }

  function createAssignment(event) {
    event.preventDefault()
    if (!form.title.trim() || !form.course.trim() || !form.dueDate || !form.description.trim()) return
    const next = [
      ...assignments,
      { ...form, id: String(Date.now()).slice(-6) },
    ]
    setAssignments(next)
    saveAssignments(next)
    setForm({ title: '', course: '', dueDate: '', description: '' })
  }

  if (loading) return <p className="status-message">Loading assignments...</p>
  if (error) {
    return (
      <section className="status-message form-error">
        <p>Error: {error}</p>
        <button className="button" type="button" onClick={loadData}>Retry</button>
      </section>
    )
  }

  const filtered = assignments.filter((assignment) =>
    `${assignment.title} ${assignment.course}`
      .toLowerCase()
      .includes(debouncedQuery.toLowerCase()),
  )

  return (
    <div>
      <header className="page-header">
        <div>
          <span className="eyebrow">Work area</span>
          <h1>Assignments</h1>
        </div>
        <input
          className="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search assignments..."
        />
      </header>
      <p className="scroll-status">Scroll position: {throttledScroll}px</p>
      {user.role === 'admin' && (
        <form className="submission-form" onSubmit={createAssignment}>
          <h2>Add assignment</h2>
          <input
            placeholder="Title"
            value={form.title}
            onChange={(event) => setForm({ ...form, title: event.target.value })}
            required
          />
          <input
            placeholder="Course"
            value={form.course}
            onChange={(event) => setForm({ ...form, course: event.target.value })}
            required
          />
          <input
            type="date"
            value={form.dueDate}
            onChange={(event) => setForm({ ...form, dueDate: event.target.value })}
            required
          />
          <textarea
            placeholder="Description"
            value={form.description}
            onChange={(event) => setForm({ ...form, description: event.target.value })}
            required
          />
          <button className="button" type="submit">Create assignment</button>
        </form>
      )}
      <div className="assignment-grid">
        {filtered.map((assignment) => (
          <article className="assignment-card" key={assignment.id}>
            <span className="course-level">{assignment.course}</span>
            <h2>{assignment.title}</h2>
            <p>Due {assignment.dueDate}</p>
            <Link className="text-link" to={`/dashboard/assignments/${assignment.id}`}>
              {user.role === 'admin' ? 'Manage assignment' : 'View assignment'} →
            </Link>
            {user.role === 'admin' && (
              <button
                className="button button-small button-danger"
                type="button"
                onClick={() => deleteAssignment(assignment.id)}
              >
                Delete
              </button>
            )}
          </article>
        ))}
      </div>
      {filtered.length === 0 && <p>No assignments match your search.</p>}
    </div>
  )
}

export default Assignments
