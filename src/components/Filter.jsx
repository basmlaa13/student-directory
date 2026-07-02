const grades = ["All", "A", "B", "C"]

// small helper so the active button color matches the grade badge colors
// used elsewhere (see StudentCard)
function activeColor(grade) {
  if (grade === "A") return "bg-mustard text-ink"
  if (grade === "B") return "bg-sage text-white"
  if (grade === "C") return "bg-terracotta text-white"
  return "bg-ink text-cream"
}

export default function Filter({ selected, onSelect }) {
  return (
    <div className="flex gap-2 flex-wrap">
      {grades.map((grade) => {
        const isActive = selected === grade
        return (
          <button
            key={grade}
            onClick={() => onSelect(grade)}
            className={`px-3.5 py-1.5 rounded-full text-sm font-medium border transition-colors ${
              isActive
                ? `${activeColor(grade)} border-transparent`
                : "bg-white text-ink/70 border-ink/15 hover:border-ink/40"
            }`}
          >
            {grade === "All" ? "All" : `Grade ${grade}`}
          </button>
        )
      })}
    </div>
  )
}
