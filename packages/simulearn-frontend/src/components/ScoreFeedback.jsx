export default function ScoreFeedback({ score = 0, total = 0 }) {
  const percent = total ? Math.round((score / total) * 100) : 0
  let message = 'Keep going!'
  let badge = 'Beginner'
  if (percent >= 80) {
    message = 'Excellent work!'
    badge = 'Pro'
  } else if (percent >= 50) {
    message = 'Good job. Review earlier steps for accuracy.'
    badge = 'Intermediate'
  }

  return (
    <div className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
      <div className="text-lg font-semibold">Your Score</div>
      <div className="mt-2 text-3xl font-bold text-blue-700">{score} / {total}</div>
      <div className="mt-1 text-sm text-gray-600">{percent}% • Level: <span className="font-medium">{badge}</span></div>
      <div className="mt-3 text-sm text-gray-700">{message}</div>
    </div>
  )
}
