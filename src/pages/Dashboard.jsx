import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../api/axios'
import AppLayout from '../components/AppLayout'
import StatCard from '../components/StatCard'
import StatusBadge from '../components/StatusBadge'

export default function Dashboard() {
  const [students, setStudents] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let ignore = false
    async function fetchStudents() {
      try {
        const { data } = await api.get('/students')
        if (!ignore) setStudents(data)
      } catch {
        if (!ignore) setError('Could not reach the mock API. Run "npm run server" in another terminal.')
      } finally {
        if (!ignore) setLoading(false)
      }
    }
    fetchStudents()
    return () => { ignore = true }
  }, [])

  const stats = useMemo(() => {
    const total = students.length
    const active = students.filter((s) => s.status === 'Active').length
    const branches = new Set(students.map((s) => s.branch)).size
    return { total, active, inactive: total - active, branches }
  }, [students])

  const recent = students.slice(-5).reverse()

  return (
    <AppLayout title="Dashboard" subtitle="Overview">
      {error && (
        <p className="text-sm text-danger bg-danger/5 border border-danger/20 rounded-md px-4 py-2.5 mb-6">
          {error}
        </p>
      )}

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Total Students" value={loading ? '—' : stats.total} accent="navy" />
        <StatCard label="Active" value={loading ? '—' : stats.active} accent="success" />
        <StatCard label="Inactive" value={loading ? '—' : stats.inactive} accent="danger" />
        <StatCard label="Branches" value={loading ? '—' : stats.branches} accent="gold" />
      </div>

      <div className="card mt-8">
        <div className="flex items-center justify-between px-5 py-4 border-b border-border">
          <div>
            <p className="label-eyebrow">Latest Entries</p>
            <h3 className="font-display text-lg text-navy-800 mt-0.5">Recently Added Students</h3>
          </div>
          <Link to="/students" className="text-sm font-medium text-navy-700 hover:text-gold-600">
            View all &rarr;
          </Link>
        </div>

        {loading ? (
          <p className="px-5 py-8 text-sm text-ink-500">Loading students…</p>
        ) : recent.length === 0 ? (
          <p className="px-5 py-8 text-sm text-ink-500">
            No students yet. <Link to="/students/new" className="text-navy-700 underline">Add the first one.</Link>
          </p>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-ink-500 text-xs uppercase tracking-wide">
                <th className="px-5 py-3 font-medium">Name</th>
                <th className="px-5 py-3 font-medium">Roll No.</th>
                <th className="px-5 py-3 font-medium">Branch</th>
                <th className="px-5 py-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {recent.map((s) => (
                <tr key={s.id} className="border-t border-border hover:bg-paper/60">
                  <td className="px-5 py-3">
                    <Link to={`/students/${s.id}`} className="font-medium text-ink-900 hover:text-navy-700">
                      {s.name}
                    </Link>
                  </td>
                  <td className="px-5 py-3 font-mono text-ink-500">{s.rollNumber}</td>
                  <td className="px-5 py-3 text-ink-500">{s.branch}</td>
                  <td className="px-5 py-3"><StatusBadge status={s.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </AppLayout>
  )
}
