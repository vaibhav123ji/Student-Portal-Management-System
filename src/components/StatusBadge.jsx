export default function StatusBadge({ status, dark = false }) {
  const isActive = status === 'Active'

  if (dark) {
    return (
      <span
        className={`inline-flex items-center gap-1.5 text-[11px] font-medium px-2 py-0.5 rounded-full border ${
          isActive
            ? 'border-success/40 text-emerald-300 bg-success/10'
            : 'border-danger/40 text-red-300 bg-danger/10'
        }`}
      >
        <span className={`w-1.5 h-1.5 rounded-full ${isActive ? 'bg-emerald-300' : 'bg-red-300'}`} />
        {status}
      </span>
    )
  }

  return (
    <span
      className={`inline-flex items-center gap-1.5 text-[11px] font-medium px-2 py-0.5 rounded-full border ${
        isActive
          ? 'border-success/30 text-success bg-success/10'
          : 'border-danger/30 text-danger bg-danger/10'
      }`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${isActive ? 'bg-success' : 'bg-danger'}`} />
      {status}
    </span>
  )
}
