import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { loadAssignments } from '../data/assignments'

function AssignmentDetails() {
  const { assignmentId } = useParams()
  const { user } = useAuth()
  const [assignment, setAssignment] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [answer, setAnswer] = useState('')
  const [validationError, setValidationError] = useState('')
  const [submitted, setSubmitted] = useState('')

  useEffect(() => {
    async function fetchAssignment() {
      try {
        setLoading(true)
        setError('')
        const assignments = await loadAssignments()
        const found = assignments.find((item) => item.id === assignmentId)
        if (!found) throw new Error('Assignment not found')
        setAssignment(found)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }
    fetchAssignment()
  }, [assignmentId])

  function submitAssignment(event) {
    event.preventDefault()
    setSubmitted('')
    if (answer.trim().length < 20) {
      setValidationError('Submission must be at least 20 characters.')
      return
    }
    setValidationError('')
    localStorage.setItem(
      `studenthub_submission_${assignmentId}`,
      JSON.stringify({ answer: answer.trim(), student: user.name }),
    )
    setSubmitted('Assignment submitted successfully.')
  }

  if (loading) return <p className="status-message">Loading assignment...</p>
  if (error) return <p className="status-message form-error">Error: {error}</p>
  if (!assignment) return null

  return (
    <main>
      <Link className="text-link" to="/dashboard/assignments">← Back to assignments</Link>
      <span className="eyebrow">{assignment.course}</span>
      <h1>{assignment.title}</h1>
      <p>Due: {assignment.dueDate}</p>
      <p>{assignment.description}</p>

      {user.role === 'student' && (
        <form className="submission-form" onSubmit={submitAssignment}>
          <h2>Submit assignment</h2>
          {submitted && <p className="success-message" role="status">{submitted}</p>}
          <label>
            Your answer
            <textarea
              value={answer}
              onChange={(event) => setAnswer(event.target.value)}
              placeholder="Enter your submission..."
              rows="8"
            />
            {validationError && <span className="field-error">{validationError}</span>}
          </label>
          <button className="button" type="submit">Submit</button>
        </form>
      )}

      {user.role === 'admin' && (
        <div className="assignment-management">
          <h2>Admin controls</h2>
          <p>This assignment can be deleted or created from the assignments list.</p>
        </div>
      )}
    </main>
  )
}

export default AssignmentDetails
