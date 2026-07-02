export default function SearchBar({ value, onChange }) {
  return (
    <div className="relative w-full sm:w-72">
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search by name..."
        className="w-full rounded-full border border-ink/15 bg-white px-4 py-2.5 pl-10 text-sm text-ink placeholder:text-ink/40 focus:border-ink/40 focus:outline-none"
      />
      <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink/40 text-sm">
        🔍
      </span>
    </div>
  )
}
