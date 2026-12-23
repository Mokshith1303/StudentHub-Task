import { useState } from 'react'
import { Link } from 'react-router-dom'
import { validateRegistration } from '../utils/validation'

export default function Register() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirm: '',
  })
  const [errors, setErrors] = useState({})
  const [success, setSuccess] = useState('')

  function handleChange(event) {
    setForm({ ...form, [event.target.name]: event.target.value })
  }

  function handleSubmit(event) {
    event.preventDefault()
    setSuccess('')
    const errs = validateRegistration(form)
    if (Object.keys(errs).length > 0) {
      setErrors(errs)
      return
    }

    setErrors({})
    setSuccess('Registration details are valid.')
  }

  return (
    <main className="auth-page">
      <form className="auth-card" onSubmit={handleSubmit}>
        <h1>Register Page</h1>
        {success && <p className="success-message" role="status">{success}</p>}
        <label>
          Full Name
          <input name="name" value={form.name} onChange={handleChange} placeholder="Full Name" />
        </label>
        {errors.name && <span style={{ color: 'red' }}>{errors.name}</span>}

        <label>
          Email
          <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="Email" />
        </label>
        {errors.email && <span style={{ color: 'red' }}>{errors.email}</span>}

        <label>
          Phone
          <input name="phone" value={form.phone} onChange={handleChange} placeholder="10-digit phone number" />
        </label>
        {errors.phone && <span style={{ color: 'red' }}>{errors.phone}</span>}

        <label>
          Password
          <input name="password" type="password" value={form.password} onChange={handleChange} placeholder="Password" />
        </label>
        {errors.password && <span style={{ color: 'red' }}>{errors.password}</span>}

        <label>
          Confirm Password
          <input name="confirm" type="password" value={form.confirm} onChange={handleChange} placeholder="Confirm Password" />
        </label>
        {errors.confirm && <span style={{ color: 'red' }}>{errors.confirm}</span>}

        <button className="button" type="submit">Register</button>
        <Link className="text-link" to="/">Back to Home</Link>
      </form>
    </main>
  )
}
