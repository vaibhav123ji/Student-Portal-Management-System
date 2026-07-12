import { useState } from 'react'
import { useNavigate, Navigate } from 'react-router-dom'
import { useAuth } from '../utils/AuthContext'

export default function Login() {
  const { user, login } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState('admin@portal.edu')
  const [password, setPassword] = useState('admin123')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  if (user) return <Navigate to="/" replace />

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setSubmitting(true)
    try {
      await login(email, password)
      navigate('/')
    } catch (err) {
      setError(err.message || 'Unable to sign in')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen grid md:grid-cols-2 bg-paper">
      {/* Left: brand panel */}
      <div className="hidden md:flex flex-col justify-between bg-navy-800 text-white p-12 relative overflow-hidden">
        <div className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-gold-500/10" />
        <div className="relative">
          <p className="label-eyebrow text-gold-300">Registrar's Office</p>
          <h1 className="font-display text-4xl leading-tight mt-3 max-w-sm">
            Student Portal
            <br />Management System
          </h1>
        </div>
        <p className="relative text-sm text-white/50 max-w-xs">
          A single record of truth for enrolment, academics, and student
          contact information &mdash; maintained by the registrar's office.
        </p>
      </div>

      {/* Right: form panel */}
      <div className="flex items-center justify-center p-6 md:p-12">
        <div className="w-full max-w-sm">
          <div className="md:hidden mb-8">
            <p className="label-eyebrow">Registrar's Office</p>
            <h1 className="font-display text-2xl text-navy-800 mt-1">Student Portal</h1>
          </div>

          <h2 className="font-display text-2xl text-navy-800">Sign in</h2>
          <p className="text-sm text-ink-500 mt-1">Administrator access to the student portal.</p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-4">
            <div>
              <label className="text-xs font-medium text-ink-500" htmlFor="email">
                Email address
              </label>
              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1.5 w-full rounded-md border border-border bg-white px-3 py-2.5 text-sm focus:border-navy-500 outline-none"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-ink-500" htmlFor="password">
                Password
              </label>
              <input
                id="password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-1.5 w-full rounded-md border border-border bg-white px-3 py-2.5 text-sm focus:border-navy-500 outline-none"
              />
            </div>

            {error && (
              <p className="text-sm text-danger bg-danger/5 border border-danger/20 rounded-md px-3 py-2">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-navy-800 hover:bg-navy-700 text-white font-medium text-sm rounded-md py-2.5 transition-colors disabled:opacity-60"
            >
              {submitting ? 'Signing in…' : 'Sign in'}
            </button>
          </form>

          <p className="text-xs text-ink-300 mt-6">
            Demo credentials are pre-filled &mdash; run the mock API (<code className="font-mono">npm run server</code>) and just press Sign in.
          </p>
        </div>
      </div>
    </div>
  )
}
