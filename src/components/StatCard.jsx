export default function StatCard({ label, value, accent = 'navy' }) {
  const accents = {
    navy: 'text-navy-700',
    gold: 'text-gold-600',
    success: 'text-success',
    danger: 'text-danger',
  }
  return (
    <div className="card p-5">
      <p className="label-eyebrow">{label}</p>
      <p className={`font-display text-3xl mt-2 ${accents[accent]}`}>{value}</p>
    </div>
  )
}
