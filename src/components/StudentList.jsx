import StudentCard from "./StudentCard"

export default function StudentList({ students, onSelectStudent }) {
  if (students.length === 0) {
    return (
      <div className="text-center py-16 text-ink/50">
        <p className="text-3xl mb-2">🗂️</p>
        <p>No students match your search — try a different name or filter.</p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {students.map((student) => (
        <StudentCard
          key={student.id}
          student={student}
          onClick={() => onSelectStudent(student)}
        />
      ))}
    </div>
  )
}
