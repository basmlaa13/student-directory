import { useState, useEffect } from "react"
import Navbar from "./components/Navbar"
import SearchBar from "./components/SearchBar"
import Filter from "./components/Filter"
import StudentList from "./components/StudentList"
import StudentModal from "./components/StudentModal"
import allStudents from "./data/students"

export default function App() {
  const [students, setStudents] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [gradeFilter, setGradeFilter] = useState("All")
  const [selectedStudent, setSelectedStudent] = useState(null)

  // pretending this is coming from an API call
  useEffect(() => {
    const timer = setTimeout(() => {
      setStudents(allStudents)
      setLoading(false)
    }, 400)
    return () => clearTimeout(timer)
  }, [])

  const filteredStudents = students
    .filter((s) => s.name.toLowerCase().includes(searchTerm.toLowerCase()))
    .filter((s) => gradeFilter === "All" || s.grade === gradeFilter)

  return (
    <div className="min-h-screen bg-cream">
      <Navbar />

      <main className="max-w-5xl mx-auto px-5 py-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
          <SearchBar value={searchTerm} onChange={setSearchTerm} />
          <Filter selected={gradeFilter} onSelect={setGradeFilter} />
        </div>

        <p className="text-sm text-ink/40 mb-4">
          {loading
            ? "Loading students..."
            : `${filteredStudents.length} student${filteredStudents.length === 1 ? "" : "s"}`}
        </p>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="h-24 rounded-2xl bg-ink/5 animate-pulse"
              />
            ))}
          </div>
        ) : (
          <StudentList
            students={filteredStudents}
            onSelectStudent={setSelectedStudent}
          />
        )}
      </main>

      <StudentModal
        student={selectedStudent}
        onClose={() => setSelectedStudent(null)}
      />
    </div>
  )
}
