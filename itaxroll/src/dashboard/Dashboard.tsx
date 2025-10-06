import { Link } from 'react-router-dom'
import { signOut } from 'firebase/auth'
import { auth } from '../auth/firebase'

export default function Dashboard() {
  return (
    <div className="min-h-screen p-6">
      <div className="max-w-3xl mx-auto">
        <header className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-accent-300">iTaxRoll</h1>
          <button onClick={() => signOut(auth)} className="text-sm text-accent-300 underline">
            Sign out
          </button>
        </header>
        <div className="grid gap-4">
          <Link to="/payroll" className="block bg-white/5 border border-white/10 rounded-xl p-6 hover:bg-white/10">
            <h2 className="text-xl font-semibold">Run Payroll</h2>
            <p className="text-white/70">Calculate net pay, generate and send payslips</p>
          </Link>
        </div>
      </div>
    </div>
  )
}
