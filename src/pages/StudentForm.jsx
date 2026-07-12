import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { fakeApi } from "../api/fakeApi";
import AppLayout from '../components/AppLayout'

const emptyForm = {
  name: '',
  rollNumber: '',
  studentId: '',
  course: '',
  branch: '',
  semester: '',
  email: '',
  phone: '',
  address: '',
  gender: '',
  dob: '',
  status: 'Active',
}

const steps = [
  { key: 'personal', label: 'Personal Details' },
  { key: 'academic', label: 'Academic Details' },
  { key: 'contact', label: 'Contact Details' },
  { key: 'review', label: 'Review & Save' },
]

export default function StudentForm() {
  const { id } = useParams()
  const isEdit = Boolean(id)
  const navigate = useNavigate()

  const [step, setStep] = useState(0)
  const [form, setForm] = useState(emptyForm)
  const [loading, setLoading] = useState(isEdit)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
  if (!isEdit) return;

  async function loadStudent() {
    try {
      const data = await fakeApi.getStudent(id);
      setForm({ ...emptyForm, ...data });
    } catch (err) {
      setError("Could not load this student record.");
    } finally {
      setLoading(false);
    }
  }

  loadStudent();
}, [id, isEdit]);

  function update(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  function validateStep() {
    if (step === 0) return form.name && form.gender && form.dob
    if (step === 1) return form.rollNumber && form.studentId && form.course && form.branch && form.semester
    if (step === 2) return form.email && form.phone && form.address
    return true
  }

  function next() {
    if (!validateStep()) {
      setError('Please fill in all fields before continuing.')
      return
    }
    setError('')
    setStep((s) => Math.min(s + 1, steps.length - 1))
  }
  function back() {
    setError('')
    setStep((s) => Math.max(s - 1, 0))
  }

  async function handleSave() {
  setSaving(true);
  setError("");

  try {
    if (isEdit) {
      await fakeApi.updateStudent(id, form);
    } else {
      await fakeApi.addStudent(form);
    }

    navigate("/students");
  } catch (err) {
    setError("Could not save this record.");
  } finally {
    setSaving(false);
  }
}

  if (loading) {
    return (
      <AppLayout title={isEdit ? 'Edit Student' : 'Add Student'} subtitle="Loading…">
        <p className="text-sm text-ink-500">Loading student record…</p>
      </AppLayout>
    )
  }

  return (
    <AppLayout
      title={isEdit ? 'Edit Student' : 'Add Student'}
      subtitle={isEdit ? `Editing ${form.name}` : 'New enrolment'}
    >
      <div className="max-w-2xl">
        {/* step indicator - legitimate here since form entry is sequential */}
        <ol className="flex items-center gap-2 mb-8">
          {steps.map((s, i) => (
            <li key={s.key} className="flex items-center gap-2 flex-1">
              <div
                className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-mono shrink-0 ${
                  i < step
                    ? 'bg-success text-white'
                    : i === step
                    ? 'bg-navy-800 text-gold-300'
                    : 'bg-white border border-border text-ink-300'
                }`}
              >
                {i < step ? '✓' : i + 1}
              </div>
              <span className={`text-xs hidden sm:block ${i === step ? 'text-navy-800 font-medium' : 'text-ink-300'}`}>
                {s.label}
              </span>
              {i < steps.length - 1 && <div className="flex-1 h-px bg-border" />}
            </li>
          ))}
        </ol>

        <div className="card p-6">
          {error && (
            <p className="text-sm text-danger bg-danger/5 border border-danger/20 rounded-md px-3 py-2 mb-5">
              {error}
            </p>
          )}

          {step === 0 && (
            <div className="space-y-4">
              <Field label="Full Name">
                <input className="input" value={form.name} onChange={(e) => update('name', e.target.value)} />
              </Field>
              <div className="grid grid-cols-2 gap-4">
                <Field label="Gender">
                  <select className="input" value={form.gender} onChange={(e) => update('gender', e.target.value)}>
                    <option value="">Select</option>
                    <option>Male</option>
                    <option>Female</option>
                    <option>Other</option>
                  </select>
                </Field>
                <Field label="Date of Birth">
                  <input type="date" className="input" value={form.dob} onChange={(e) => update('dob', e.target.value)} />
                </Field>
              </div>
              <Field label="Status">
                <select className="input" value={form.status} onChange={(e) => update('status', e.target.value)}>
                  <option>Active</option>
                  <option>Inactive</option>
                </select>
              </Field>
            </div>
          )}

          {step === 1 && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <Field label="Student ID">
                  <input className="input font-mono" value={form.studentId} onChange={(e) => update('studentId', e.target.value)} placeholder="STU-2026-0005" />
                </Field>
                <Field label="Roll Number">
                  <input className="input font-mono" value={form.rollNumber} onChange={(e) => update('rollNumber', e.target.value)} placeholder="CS21B050" />
                </Field>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <Field label="Course">
                  <input className="input" value={form.course} onChange={(e) => update('course', e.target.value)} placeholder="B.Tech" />
                </Field>
                <Field label="Branch">
                  <input className="input" value={form.branch} onChange={(e) => update('branch', e.target.value)} placeholder="Computer Science" />
                </Field>
              </div>
              <Field label="Semester">
                <input type="number" min="1" max="8" className="input" value={form.semester} onChange={(e) => update('semester', e.target.value)} />
              </Field>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <Field label="Email">
                <input type="email" className="input" value={form.email} onChange={(e) => update('email', e.target.value)} />
              </Field>
              <Field label="Phone">
                <input className="input" value={form.phone} onChange={(e) => update('phone', e.target.value)} />
              </Field>
              <Field label="Address">
                <textarea className="input min-h-[80px]" value={form.address} onChange={(e) => update('address', e.target.value)} />
              </Field>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-3">
              <p className="text-sm text-ink-500 mb-3">Review the details below before saving.</p>
              {Object.entries({
                Name: form.name,
                Gender: form.gender,
                'Date of Birth': form.dob,
                'Student ID': form.studentId,
                'Roll Number': form.rollNumber,
                Course: form.course,
                Branch: form.branch,
                Semester: form.semester,
                Email: form.email,
                Phone: form.phone,
                Address: form.address,
                Status: form.status,
              }).map(([k, v]) => (
                <div key={k} className="flex justify-between text-sm border-b border-border py-2 last:border-0">
                  <span className="text-ink-500">{k}</span>
                  <span className="font-medium text-ink-900 text-right">{v || '—'}</span>
                </div>
              ))}
            </div>
          )}

          <div className="flex justify-between mt-8">
            <button
              onClick={back}
              disabled={step === 0}
              className="text-sm font-medium text-ink-500 hover:text-navy-800 disabled:opacity-0 px-4 py-2"
            >
              &larr; Back
            </button>
            {step < steps.length - 1 ? (
              <button
                onClick={next}
                className="bg-navy-800 hover:bg-navy-700 text-white text-sm font-medium rounded-md px-5 py-2.5 transition-colors"
              >
                Continue &rarr;
              </button>
            ) : (
              <button
                onClick={handleSave}
                disabled={saving}
                className="bg-gold-500 hover:bg-gold-600 text-navy-900 text-sm font-semibold rounded-md px-5 py-2.5 transition-colors disabled:opacity-60"
              >
                {saving ? 'Saving…' : isEdit ? 'Save Changes' : 'Enrol Student'}
              </button>
            )}
          </div>
        </div>
      </div>
    </AppLayout>
  )
}

function Field({ label, children }) {
  return (
    <label className="block">
      <span className="text-xs font-medium text-ink-500">{label}</span>
      <div className="mt-1.5">{children}</div>
    </label>
  )
}
