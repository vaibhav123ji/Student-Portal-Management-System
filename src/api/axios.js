import axios from 'axios'

// JSON Server mock API base URL.
// Run `npm run server` to start json-server on this port (reads db.json).
const api = axios.create({
  baseURL: 'http://localhost:5050',
  headers: {
    'Content-Type': 'application/json',
  },
})

export default api