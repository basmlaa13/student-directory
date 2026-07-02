const gradeStyles = {
  A: "bg-mustard text-ink",
  B: "bg-sage text-white",
  C: "bg-terracotta text-white",
}

export default function StudentModal({ student, onClose }) {
  if (!student) return null

  return (
    // backdrop - clicking outside the card closes it
    <div
      onClick={onClose}
      className="fixed inset-0 bg-ink/50 backdrop-blur-sm flex items-center justify-center p-4 z-50"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-card rounded-2xl max-w-sm w-full p-6 relative"
      >
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute top-4 right-4 text-ink/40 hover:text-ink text-xl leading-none"
        >
          ✕
        </button>

        <div className="flex flex-col items-center text-center pt-2">
          <h2 className="font-display text-xl font-semibold text-ink">
            {student.name}
          </h2>
          <span
            className={`mt-2 px-3 py-1 rounded-full text-xs font-semibold ${gradeStyles[student.grade]}`}
          >
            Grade {student.grade}
          </span>

          <div className="w-full mt-6 space-y-3 text-left">
            <div className="flex justify-between border-b border-ink/10 pb-2">
              <span className="text-ink/50 text-sm">Age</span>
              <span className="text-ink text-sm font-medium">{student.age}</span>
            </div>
            <div className="flex justify-between border-b border-ink/10 pb-2">
              <span className="text-ink/50 text-sm">Email</span>
              <span className="text-ink text-sm font-medium">{student.email}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
