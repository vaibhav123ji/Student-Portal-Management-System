import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../api/axios'
import AppLayout from '../components/AppLayout'
import StatusBadge from '../components/StatusBadge'

export default function StudentList() {
  const [students, setStudents] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [query, setQuery] = useState('')
  const [branchFilter, setBranchFilter] = useState('All')
  const [statusFilter, setStatusFilter] = useState('All')
  const [deletingId, setDeletingId] = useState(null)

  useEffect(() => {
    fetchStudents()
  }, [])

  async function fetchStudents() {
    setLoading(true)
    try {
      const { data } = await api.get('/students')
      setStudents(data)
      setError('')
    } catch {
      setError('Could not reach the mock API. Run "npm run server" in another terminal.')
    } finally {
      setLoading(false)
    }
  }

  async function handleDelete(id, name) {
    if (!window.confirm(`Remove ${name} from the portal?`)) return
    setDeletingId(id)
    try {
      await api.delete(`/students/${id}`)
      setStudents((prev) => prev.filter((s) => s.id !== id))
    } catch {
      setError('Could not delete this record. Please try again.')
    } finally {
      setDeletingId(null)
    }
  }

  const branches = useMemo(
    () => ['All', ...new Set(students.map((s) => s.branch))],
    [students]
  )

  const filtered = useMemo(() => {
    return students.filter((s) => {
      const matchesQuery =
        !query ||
        s.name.toLowerCase().includes(query.toLowerCase()) ||
        s.rollNumber.toLowerCase().includes(query.toLowerCase()) ||
        s.studentId.toLowerCase().includes(query.toLowerCase())
      const matchesBranch = branchFilter === 'All' || s.branch === branchFilter
      const matchesStatus = statusFilter === 'All' || s.status === statusFilter
      return matchesQuery && matchesBranch && matchesStatus
    })
  }, [students, query, branchFilter, statusFilter])

  return (
    <AppLayout title="Students" subtitle={`${filtered.length} of ${students.length} records`}>
      <div className="card">
        <div className="flex flex-col lg:flex-row lg:items-center gap-3 px-5 py-4 border-b border-border">
          <input
            type="text"
            placeholder="Search by name, roll no. or student ID…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="flex-1 rounded-md border border-border bg-paper px-3 py-2 text-sm outline-none focus:border-navy-500"
          />
          <select
            value={branchFilter}
            onChange={(e) => setBranchFilter(e.target.value)}
            className="rounded-md border border-border bg-paper px-3 py-2 text-sm outline-none focus:border-navy-500"
          >
            {branches.map((b) => (
              <option key={b} value={b}>{b === 'All' ? 'All branches' : b}</option>
            ))}
          </select>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="rounded-md border border-border bg-paper px-3 py-2 text-sm outline-none focus:border-navy-500"
          >
            <option value="All">All status</option>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
          <Link
            to="/students/new"
            className="bg-navy-800 hover:bg-navy-700 text-white text-sm font-medium rounded-md px-4 py-2 text-center transition-colors whitespace-nowrap"
          >
            + Add Student
          </Link>
        </div>

        {error && (
          <p className="text-sm text-danger bg-danger/5 border-b border-danger/20 px-5 py-2.5">{error}</p>
        )}

        {loading ? (
          <p className="px-5 py-10 text-sm text-ink-500">Loading students…</p>
        ) : filtered.length === 0 ? (
          <p className="px-5 py-10 text-sm text-ink-500">No matching students found.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm min-w-[760px]">
              <thead>
                <tr className="text-left text-ink-500 text-xs uppercase tracking-wide">
                  <th className="px-5 py-3 font-medium">Name</th>
                  <th className="px-5 py-3 font-medium">Roll No.</th>
                  <th className="px-5 py-3 font-medium">Course / Branch</th>
                  <th className="px-5 py-3 font-medium">Semester</th>
                  <th className="px-5 py-3 font-medium">Status</th>
                  <th className="px-5 py-3 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((s) => (
                  <tr key={s.id} className="border-t border-border hover:bg-paper/60">
                    <td className="px-5 py-3">
                      <Link to={`/students/${s.id}`} className="font-medium text-ink-900 hover:text-navy-700">
                        {s.name}
                      </Link>
                    </td>
                    <td className="px-5 py-3 font-mono text-ink-500">{s.rollNumber}</td>
                    <td className="px-5 py-3 text-ink-500">{s.course} &middot; {s.branch}</td>
                    <td className="px-5 py-3 text-ink-500">{s.semester}</td>
                    <td className="px-5 py-3"><StatusBadge status={s.status} /></td>
                    <td className="px-5 py-3">
                      <div className="flex items-center justify-end gap-3 text-sm">
                        <Link to={`/students/${s.id}`} className="text-navy-700 hover:text-gold-600 font-medium">
                          View
                        </Link>
                        <Link to={`/students/${s.id}/edit`} className="text-navy-700 hover:text-gold-600 font-medium">
                          Edit
                        </Link>
                        <button
                          onClick={() => handleDelete(s.id, s.name)}
                          disabled={deletingId === s.id}
                          className="text-danger hover:text-danger/70 font-medium disabled:opacity-50"
                        >
                          {deletingId === s.id ? 'Removing…' : 'Delete'}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </AppLayout>
  )
}
