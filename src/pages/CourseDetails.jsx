import { useParams, Link } from 'react-router-dom'

const courses = {
  '101': { title: 'React Fundamentals', instructor: 'Ms. Patel' },
  '102': { title: 'JavaScript Advanced', instructor: 'Mr. Khan' },
  '103': { title: 'CSS Mastery', instructor: 'Ms. Lee' },
  '104': { title: 'TypeScript Essentials', instructor: 'Mr. Rivera' },
  '105': { title: 'Data Analysis', instructor: 'Dr. Chen' },
}

function CourseDetails() {
  const { courseId } = useParams()
  const course = courses[courseId]

  if (!course) return (
    <main className="course-details">
      <p>Course not found.</p>
      <Link className="text-link" to="/dashboard/courses">← Back</Link>
    </main>
  )

  return (
    <main className="course-details">
      <h1>{course.title}</h1>
      <p>Instructor: {course.instructor}</p>
      <p>Course ID: {courseId}</p>
      <Link className="text-link" to="/dashboard/courses">← Back</Link>
    </main>
  )
}

export default CourseDetails
