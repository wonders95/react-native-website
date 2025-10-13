export default function ProgressBar({ value = 0 }) {
  const clamped = Math.max(0, Math.min(100, value))
  return (
    <div className="w-full bg-gray-200 rounded-full h-3">
      <div className="bg-blue-600 h-3 rounded-full" style={{ width: `${clamped}%` }} />
    </div>
  )
}
