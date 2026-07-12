# Student Portal Management System — Frontend

React (Vite) + React Router + Axios + Tailwind CSS frontend, JSON Server ke saath mock API ke liye.

## Setup (apne computer par)

1. Project folder mein jaakar dependencies install karo:
   ```
   npm install
   ```

2. **Do terminals** open karo:

   **Terminal 1** — Mock API (JSON Server) start karo:
   ```
   npm run server
   ```
   Ye `db.json` ko read karke `http://localhost:5000` par API serve karega.

   **Terminal 2** — React app start karo:
   ```
   npm run dev
   ```
   Ye `http://localhost:5173` par khulega.

3. Login page par demo credentials pehle se bhare hue hain:
   - Email: `admin@portal.edu`
   - Password: `admin123`

## Project Structure

```
src/
  api/axios.js          — Axios instance (baseURL: localhost:5000)
  components/           — Sidebar, Navbar, StudentIDCard, StatCard, etc.
  pages/
    Login.jsx
    Dashboard.jsx        — stats overview
    StudentList.jsx       — search + filter + delete
    StudentForm.jsx       — multi-step add/edit form
    StudentDetails.jsx    — full record + ID card
  utils/AuthContext.jsx  — useState/useEffect based auth (hooks)
db.json                 — mock students + admin user data
```

## Features

- Login (mock authentication via JSON Server `/users`)
- Dashboard with live stats (total/active/inactive/branches)
- Student list with search, branch/status filters, delete
- Add/Edit student — 4-step form (Personal → Academic → Contact → Review)
- Student details page with a printable-style digital ID card
- Fully responsive, keyboard-accessible, built with Tailwind CSS

## Notes

- Ye **frontend-only** hai — backend/database ka kaam JSON Server (mock API) se simulate ho raha hai. Jab real backend ready ho, bas `src/api/axios.js` mein `baseURL` change kar dena — baaki sab code (Axios calls, hooks) waise hi kaam karega.
- Fields: Student Name, Student ID, Roll Number, Course, Branch, Semester, Email, Phone, Address, Gender, Date of Birth, Status (Active/Inactive). Profile Image field db.json mein hai, upload UI abhi nahi hai — chaho to bata dena, add kar dunga.
