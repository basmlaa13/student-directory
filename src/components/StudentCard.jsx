const gradeStyles = {
  A: "bg-mustard text-ink",
  B: "bg-sage text-white",
  C: "bg-terracotta text-white",
}

export default function StudentCard({ student, onClick }) {
  return (
    <button
      onClick={onClick}
      className="text-left bg-card rounded-2xl border border-ink/10 overflow-hidden hover:-translate-y-1 hover:shadow-lg transition-all duration-200 focus-visible:-translate-y-1"
    >
      <div className="card-perforation h-3 w-full" />
      <div className="p-5 flex items-center gap-4">
        <div className="min-w-0">
          <h3 className="font-display font-semibold text-ink truncate">
            {student.name}
          </h3>
          <p className="text-sm text-ink/50">Age {student.age}</p>
        </div>
        <span
          className={`ml-auto shrink-0 w-8 h-8 rounded-full grid place-items-center text-sm font-semibold ${gradeStyles[student.grade]}`}
        >
          {student.grade}
        </span>
      </div>
    </button>
  )
}
