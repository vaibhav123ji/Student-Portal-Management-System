import StatusBadge from './StatusBadge'

function initials(name = '') {
  return name
    .split(' ')
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()
}

export default function StudentIDCard({ student, size = 'full' }) {
  const compact = size === 'compact'

  return (
    <div
      className={`relative overflow-hidden rounded-lg bg-navy-800 text-white shadow-card ${
        compact ? 'w-full max-w-[280px] p-4' : 'w-full max-w-sm p-6'
      }`}
    >
      {/* gold foil corner accent */}
      <div className="absolute -top-8 -right-8 w-24 h-24 rounded-full bg-gold-500/20" />
      <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-gold-300 via-gold-500 to-gold-600" />

      <div className="relative flex items-center justify-between">
        <p className="label-eyebrow text-gold-300">Official Student ID</p>
        <StatusBadge status={student.status} dark />
      </div>

      <div className={`relative flex items-center gap-4 ${compact ? 'mt-3' : 'mt-5'}`}>
        <div
          className={`rounded-md bg-navy-500 border border-white/15 flex items-center justify-center font-display text-gold-300 shrink-0 ${
            compact ? 'w-12 h-12 text-base' : 'w-16 h-16 text-xl'
          }`}
        >
          {initials(student.name)}
        </div>
        <div className="min-w-0">
          <p className={`font-display leading-tight truncate ${compact ? 'text-base' : 'text-lg'}`}>
            {student.name}
          </p>
          <p className="text-xs text-white/60 mt-0.5">{student.course} &middot; {student.branch}</p>
        </div>
      </div>

      <div className={`relative grid grid-cols-2 gap-x-4 gap-y-2 ${compact ? 'mt-3' : 'mt-5'} text-xs`}>
        <div>
          <p className="text-white/45 uppercase tracking-wide text-[10px]">Roll No.</p>
          <p className="font-mono text-gold-300 mt-0.5">{student.rollNumber}</p>
        </div>
        <div>
          <p className="text-white/45 uppercase tracking-wide text-[10px]">Semester</p>
          <p className="font-mono mt-0.5">{student.semester}</p>
        </div>
        {!compact && (
          <div className="col-span-2">
            <p className="text-white/45 uppercase tracking-wide text-[10px]">Student ID</p>
            <p className="font-mono mt-0.5 tracking-wide">{student.studentId}</p>
          </div>
        )}
      </div>
    </div>
  )
}
