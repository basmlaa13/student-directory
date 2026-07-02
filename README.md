# Student Directory

Final project — a small React app that shows a list of students with search and grade filtering.

## Stack
- React + Vite
- Tailwind CSS
- React Hooks (useState, useEffect)

## Structure
```
App
│
├── Navbar
├── SearchBar
├── Filter
├── StudentList
│   └── StudentCard
└── StudentModal
```

## Features
- Navbar with the project name
- Grid of student cards (name, photo, age, grade)
- Live search by name
- Filter by grade (A / B / C / All)
- Click a card to open a modal with full details (name, image, age, grade, email)
- Responsive layout (mobile → desktop)

## Running it locally
```bash
npm install
npm run dev
```
Then open the local URL Vite prints (usually http://localhost:5173).

To build for production:
```bash
npm run build
```

## Notes
- Student data is mocked in `src/data/students.js` — in a real app this would come from an API.
- `useEffect` in `App.jsx` simulates a network fetch with a short delay + skeleton loading state.
