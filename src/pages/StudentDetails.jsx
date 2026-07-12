import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { fakeApi } from "../api/fakeApi";
import AppLayout from '../components/AppLayout'
import StudentIDCard from '../components/StudentIDCard'

export default function StudentDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [student, setStudent] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
  async function loadStudent() {
    try {
      const data = await fakeApi.getStudent(id);
      setStudent(data);
    } catch {
      setError("Could not load this student record.");
    } finally {
      setLoading(false);
    }
  }

  loadStudent();
}, [id]);

 async function handleDelete() {
  if (!window.confirm(`Remove ${student.name} from the portal?`)) return;

  await fakeApi.deleteStudent(id);

  navigate("/students");
}

  if (loading) {
    return (
      <AppLayout title="Student Details" subtitle="Loading">
        <p className="text-sm text-ink-500">Loading student record…</p>
      </AppLayout>
    )
  }

  if (error || !student) {
    return (
      <AppLayout title="Student Details" subtitle="Not found">
        <p className="text-sm text-danger">{error || 'Student not found.'}</p>
        <Link to="/students" className="text-sm text-navy-700 underline mt-3 inline-block">
          &larr; Back to students
        </Link>
      </AppLayout>
    )
  }

  return (
    <AppLayout title={student.name} subtitle={student.rollNumber}>
      <Link to="/students" className="text-sm text-ink-500 hover:text-navy-800 mb-6 inline-block">
        &larr; Back to students
      </Link>

      <div className="grid lg:grid-cols-[minmax(0,1fr)_320px] gap-6">
        <div className="card p-6">
          <div className="flex items-center justify-between mb-5">
            <p className="label-eyebrow">Student Record</p>
            <div className="flex gap-3">
              <Link
                to={`/students/${id}/edit`}
                className="text-sm font-medium text-navy-700 hover:text-gold-600 border border-border rounded-md px-3 py-1.5"
              >
                Edit
              </Link>
              <button
                onClick={handleDelete}
                className="text-sm font-medium text-danger hover:text-danger/70 border border-danger/30 rounded-md px-3 py-1.5"
              >
                Delete
              </button>
            </div>
          </div>

          <dl className="grid sm:grid-cols-2 gap-x-6 gap-y-5">
            <Detail label="Full Name" value={student.name} />
            <Detail label="Gender" value={student.gender} />
            <Detail label="Date of Birth" value={student.dob} />
            <Detail label="Status" value={student.status} />
            <Detail label="Course" value={student.course} />
            <Detail label="Branch" value={student.branch} />
            <Detail label="Semester" value={student.semester} mono />
            <Detail label="Student ID" value={student.studentId} mono />
            <Detail label="Roll Number" value={student.rollNumber} mono />
            <Detail label="Email" value={student.email} />
            <Detail label="Phone" value={student.phone} />
            <Detail label="Address" value={student.address} full />
          </dl>
        </div>

        <div className="flex justify-center lg:justify-start">
          <StudentIDCard student={student} />
        </div>
      </div>
    </AppLayout>
  )
}

function Detail({ label, value, mono, full }) {
  return (
    <div className={full ? 'sm:col-span-2' : ''}>
      <dt className="text-xs text-ink-500">{label}</dt>
      <dd className={`text-sm text-ink-900 mt-0.5 ${mono ? 'font-mono' : 'font-medium'}`}>{value || '—'}</dd>
    </div>
  )
}
