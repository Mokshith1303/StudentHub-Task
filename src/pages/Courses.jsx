import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useDebounce } from '../hooks/useDebounce'

function Courses() {
  const [query, setQuery] = useState('')
  const debouncedQuery = useDebounce(query, 500)
  const courses = [
    { id: '101', title: 'React Fundamentals', instructor: 'Ms. Patel', category: 'Development' },
    { id: '102', title: 'JavaScript Advanced', instructor: 'Mr. Khan', category: 'Development' },
    { id: '103', title: 'CSS Mastery', instructor: 'Ms. Lee', category: 'Design' },
    { id: '104', title: 'TypeScript Essentials', instructor: 'Mr. Brown', category: 'Development' },
    { id: '105', title: 'Web Accessibility', instructor: 'Ms. Garcia', category: 'Design' },
  ]
  const filtered = courses.filter((course) =>
    `${course.title} ${course.instructor}`.toLowerCase().includes(debouncedQuery.toLowerCase()),
  )

  return (
    <main className="courses-page">
      <header className="page-header">
        <div><span className="eyebrow">Course catalog</span><h1>Explore Courses</h1></div>
        <input
          className="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search courses..."
        />
      </header>
      <div className="course-grid">
        {filtered.map((course) => (
          <article className="course-card" key={course.id}>
            <div className={`course-art course-art-${course.category.toLowerCase()}`} />
            <span className="course-level">{course.level}</span>
            <h2>{course.title}</h2>
            <p>{course.instructor}</p>
            <Link className="text-link" to={`/dashboard/courses/${course.id}`}>View course →</Link>
          </article>
        ))}
      </div>
    </main>
  )
}

export default Courses
