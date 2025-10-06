import { useState } from 'react'
import ProtectedRoute from '../components/ProtectedRoute'
import axios from 'axios'
import jsPDF from 'jspdf'
import autoTable from 'jspdf-autotable'

export default function Payroll() {
  const [form, setForm] = useState({
    employeeName: '',
    employeeEmail: '',
    employeePhone: '',
    baseSalary: '',
    bonuses: '',
    deductions: '',
    periodFrom: '',
    periodTo: '',
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [result, setResult] = useState<any>(null)

  const update = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const url = import.meta.env.VITE_N8N_WEBHOOK_URL
      if (!url) throw new Error('Webhook not configured')
      const payload = {
        employeeName: form.employeeName,
        employeeEmail: form.employeeEmail,
        employeePhone: form.employeePhone,
        baseSalary: Number(form.baseSalary || 0),
        bonuses: Number(form.bonuses || 0),
        deductions: Number(form.deductions || 0),
        periodFrom: form.periodFrom,
        periodTo: form.periodTo,
      }
      const { data } = await axios.post(url, payload)
      setResult(data)
    } catch (err: any) {
      setError(err?.response?.data?.message || err?.message || 'Failed to submit')
    } finally {
      setLoading(false)
    }
  }

  const generatePdf = () => {
    const d = result || {}
    const doc = new jsPDF()
    doc.setFontSize(18)
    doc.text('Payslip', 14, 20)

    const header = [
      ['Employee', d.employeeName || form.employeeName],
      ['Period', `${d.periodFrom || form.periodFrom} — ${d.periodTo || form.periodTo}`],
      ['Email', d.employeeEmail || form.employeeEmail],
      ['Phone', d.employeePhone || form.employeePhone],
    ]

    autoTable(doc, {
      head: [['Field', 'Value']],
      body: header,
      startY: 28,
    })

    const rows = [
      ['Base Salary', String(d.baseSalary ?? form.baseSalary)],
      ['Bonuses', String(d.bonuses ?? form.bonuses)],
      ['Deductions', String(d.deductions ?? form.deductions)],
      ['Gross', String(d.gross ?? d.subtotal ?? '')],
      ['Net Pay', String(d.net ?? d.netPay ?? '')],
    ]

    autoTable(doc, {
      head: [['Item', 'Amount']],
      body: rows,
      startY: (doc as any).lastAutoTable.finalY + 6,
    })

    doc.save(`payslip_${(d.employeeName || 'employee').replace(/\s+/g, '_')}.pdf`)
  }

  const sendVia = async (channel: 'whatsapp' | 'email') => {
    const url = import.meta.env.VITE_N8N_WEBHOOK_URL
    if (!url) return setError('Webhook not configured')
    try {
      setLoading(true)
      await axios.post(url, {
        action: 'send',
        channel,
        employeeEmail: form.employeeEmail,
        employeePhone: form.employeePhone,
      })
    } catch (err: any) {
      setError(err?.response?.data?.message || err?.message || 'Failed to send')
    } finally {
      setLoading(false)
    }
  }

  return (
    <ProtectedRoute>
      <div className="max-w-2xl mx-auto text-white">
        <h1 className="text-2xl font-bold mb-4 text-yellow-400">Payroll Calculator</h1>
        <form onSubmit={onSubmit} className="space-y-4 bg-purple-800/40 border border-purple-700 rounded p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block mb-1">Employee name</label>
              <input name="employeeName" value={form.employeeName} onChange={update} required className="w-full px-3 py-2 rounded bg-purple-950 border border-purple-700 focus:outline-none focus:ring-2 focus:ring-yellow-400" />
            </div>
            <div>
              <label className="block mb-1">Employee email</label>
              <input type="email" name="employeeEmail" value={form.employeeEmail} onChange={update} required className="w-full px-3 py-2 rounded bg-purple-950 border border-purple-700 focus:outline-none focus:ring-2 focus:ring-yellow-400" />
            </div>
            <div>
              <label className="block mb-1">Employee phone (WhatsApp)</label>
              <input name="employeePhone" value={form.employeePhone} onChange={update} className="w-full px-3 py-2 rounded bg-purple-950 border border-purple-700 focus:outline-none focus:ring-2 focus:ring-yellow-400" />
            </div>
            <div>
              <label className="block mb-1">Base salary</label>
              <input type="number" name="baseSalary" value={form.baseSalary} onChange={update} required className="w-full px-3 py-2 rounded bg-purple-950 border border-purple-700 focus:outline-none focus:ring-2 focus:ring-yellow-400" />
            </div>
            <div>
              <label className="block mb-1">Bonuses</label>
              <input type="number" name="bonuses" value={form.bonuses} onChange={update} className="w-full px-3 py-2 rounded bg-purple-950 border border-purple-700 focus:outline-none focus:ring-2 focus:ring-yellow-400" />
            </div>
            <div>
              <label className="block mb-1">Deductions</label>
              <input type="number" name="deductions" value={form.deductions} onChange={update} className="w-full px-3 py-2 rounded bg-purple-950 border border-purple-700 focus:outline-none focus:ring-2 focus:ring-yellow-400" />
            </div>
            <div>
              <label className="block mb-1">Period from</label>
              <input type="date" name="periodFrom" value={form.periodFrom} onChange={update} className="w-full px-3 py-2 rounded bg-purple-950 border border-purple-700 focus:outline-none focus:ring-2 focus:ring-yellow-400" />
            </div>
            <div>
              <label className="block mb-1">Period to</label>
              <input type="date" name="periodTo" value={form.periodTo} onChange={update} className="w-full px-3 py-2 rounded bg-purple-950 border border-purple-700 focus:outline-none focus:ring-2 focus:ring-yellow-400" />
            </div>
          </div>

          {error && <div className="text-red-400 text-sm">{error}</div>}

          <div className="flex gap-3">
            <button disabled={loading} className="bg-purple-600 hover:bg-purple-500 text-white font-semibold px-4 py-2 rounded">{loading ? 'Submitting...' : 'Calculate'}</button>
            <button type="button" onClick={generatePdf} className="bg-yellow-500 hover:bg-yellow-400 text-black font-semibold px-4 py-2 rounded">Export PDF</button>
          </div>
        </form>

        {result && (
          <div className="mt-6 bg-purple-800/40 border border-purple-700 rounded p-6">
            <h2 className="text-xl font-semibold mb-3">Result</h2>
            <pre className="text-sm overflow-auto">{JSON.stringify(result, null, 2)}</pre>
            <div className="mt-4 flex gap-3">
              <button onClick={() => sendVia('whatsapp')} className="bg-yellow-500 hover:bg-yellow-400 text-black font-semibold px-4 py-2 rounded">Send via WhatsApp</button>
              <button onClick={() => sendVia('email')} className="bg-yellow-500 hover:bg-yellow-400 text-black font-semibold px-4 py-2 rounded">Send via Email</button>
            </div>
          </div>
        )}
      </div>
    </ProtectedRoute>
  )
}
