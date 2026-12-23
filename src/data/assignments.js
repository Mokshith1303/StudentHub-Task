export const INITIAL_ASSIGNMENTS = [
  {
    id: '101',
    title: 'React Component Design',
    course: 'React Fundamentals',
    dueDate: '2026-08-20',
    description: 'Build reusable components and demonstrate props and state.',
  },
  {
    id: '102',
    title: 'JavaScript Array Methods',
    course: 'JavaScript Advanced',
    dueDate: '2026-08-24',
    description: 'Use map, filter, reduce, and find in a small data-processing exercise.',
  },
  {
    id: '103',
    title: 'Responsive Layout',
    course: 'CSS Mastery',
    dueDate: '2026-08-28',
    description: 'Create a responsive page using Flexbox and Grid.',
  },
]

export function loadAssignments() {
  return new Promise((resolve) => {
    setTimeout(() => {
      const saved = localStorage.getItem('studenthub_assignments')
      resolve(saved ? JSON.parse(saved) : INITIAL_ASSIGNMENTS)
    }, 350)
  })
}

export function saveAssignments(assignments) {
  localStorage.setItem('studenthub_assignments', JSON.stringify(assignments))
}
