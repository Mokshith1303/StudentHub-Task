export function validateRegistration({ name, email, password, confirm, phone }) {
  const errors = {}

  if (!name.trim()) {
    errors.name = 'Name is required'
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'Enter a valid email address'
  }
  if (!/^\d{10}$/.test(phone)) {
    errors.phone = 'Phone number must contain exactly 10 digits'
  }
  if (password.length < 6) {
    errors.password = 'Password must be at least 6 characters'
  }
  if (password !== confirm) {
    errors.confirm = 'Passwords do not match'
  }

  return errors
}

export function validateAssignmentSubmission({ title, response }) {
  const errors = {}
  if (!title.trim()) errors.title = 'Submission title is required'
  if (response.trim().length < 20) {
    errors.response = 'Response must be at least 20 characters'
  }
  return errors
}
