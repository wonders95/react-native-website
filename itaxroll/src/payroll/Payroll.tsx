import { useMemo, useState } from 'react'
import axios from 'axios'
import jsPDF from 'jspdf'
import autoTable from 'jspdf-autotable'
import { Download, Mail, MessageSquare } from 'lucide-react'

interface PayrollForm {
  employeeName: string
  employeeId: string
  grossPay: number
  taxRate: number
  deductions: number
  period: string
  email?: string
  phone?: string
}

interface Payslip {
  employeeName: string
  employeeId: string
  grossPay: number
  tax: number
  deductions: number
  netPay: number
  period: string
  reference: string
}

export default function Payroll() {
  const [form, setForm] = useState<PayrollForm>({
    employeeName: '',
    employeeId: '',
    grossPay: 0,
    taxRate: 30,
    deductions: 0,
    period: '',
    email: '',
    phone: '',
  })
  const [payslip, setPayslip] = useState<Payslip | null>(null)
  const [submitting, setSubmitting] = useState(false)
  const webhookUrl = import.meta.env.VITE_N8N_PAYROLL_WEBHOOK_URL as string
  const whatsappUrl = import.meta.env.VITE_N8N_SEND_WHATSAPP_URL as string
  const emailUrl = import.meta.env.VITE_N8N_SEND_EMAIL_URL as string

  const netPay = useMemo(() => {
    const tax = (form.grossPay * (form.taxRate || 0)) / 100
    return Math.max(0, form.grossPay - tax - (form.deductions || 0))
  }, [form])

  function update<K extends keyof PayrollForm>(key: K, value: PayrollForm[K]) {
    setForm((f) => ({ ...f, [key]: value }))
  }

  async function submitPayroll(e: React.FormEvent) {
    e.preventDefault()
    setSubmitting(true)
    try {
      const response = await axios.post(webhookUrl, form)
      const data = response.data as Payslip
      setPayslip(data)
    } catch {
      const tax = (form.grossPay * (form.taxRate || 0)) / 100
      setPayslip({
        employeeName: form.employeeName,
        employeeId: form.employeeId,
        grossPay: form.grossPay,
        tax,
        deductions: form.deductions,
        netPay: Math.max(0, form.grossPay - tax - (form.deductions || 0)),
        period: form.period,
        reference: 'LOCAL-' + Date.now(),
      })
    } finally {
      setSubmitting(false)
    }
  }

  function downloadPDF() {
    if (!payslip) return
    const doc = new jsPDF()
    doc.setFontSize(18)
    doc.text('Payslip', 14, 16)
    doc.setFontSize(12)
    autoTable(doc, {
      startY: 24,
      head: [['Field', 'Value']],
      body: [
        ['Employee Name', payslip.employeeName],
        ['Employee ID', payslip.employeeId],
        ['Period', payslip.period],
        ['Gross Pay', payslip.grossPay.toFixed(2)],
        ['Tax', payslip.tax.toFixed(2)],
        ['Deductions', payslip.deductions.toFixed(2)],
        ['Net Pay', payslip.netPay.toFixed(2)],
        ['Reference', payslip.reference],
      ],
    })
    doc.save(`payslip_${payslip.employeeId}_${payslip.period}.pdf`)
  }

  async function sendWhatsApp() {
    if (!payslip || !form.phone) return
    await axios.post(whatsappUrl, { to: form.phone, payslip })
  }

  async function sendEmail() {
    if (!payslip || !form.email) return
    await axios.post(emailUrl, { to: form.email, payslip })
  }

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-2xl font-semibold text-accent-300 mb-4">Payroll Calculator</h1>
        <form onSubmit={submitPayroll} className="grid gap-4 bg-white/5 border border-white/10 rounded-xl p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm mb-1">Employee Name</label>
              <input className="w-full rounded-md bg-white/10 border border-white/10 p-2" value={form.employeeName} onChange={(e) => update('employeeName', e.target.value)} required />
            </div>
            <div>
              <label className="block text-sm mb-1">Employee ID</label>
              <input className="w-full rounded-md bg-white/10 border border-white/10 p-2" value={form.employeeId} onChange={(e) => update('employeeId', e.target.value)} required />
            </div>
            <div>
              <label className="block text-sm mb-1">Period</label>
              <input type="month" className="w-full rounded-md bg-white/10 border border-white/10 p-2" value={form.period} onChange={(e) => update('period', e.target.value)} required />
            </div>
            <div>
              <label className="block text-sm mb-1">Gross Pay</label>
              <input type="number" className="w-full rounded-md bg-white/10 border border-white/10 p-2" value={form.grossPay} onChange={(e) => update('grossPay', Number(e.target.value))} required />
            </div>
            <div>
              <label className="block text-sm mb-1">Tax Rate (%)</label>
              <input type="number" className="w-full rounded-md bg-white/10 border border-white/10 p-2" value={form.taxRate} onChange={(e) => update('taxRate', Number(e.target.value))} required />
            </div>
            <div>
              <label className="block text-sm mb-1">Deductions</label>
              <input type="number" className="w-full rounded-md bg-white/10 border border-white/10 p-2" value={form.deductions} onChange={(e) => update('deductions', Number(e.target.value))} />
            </div>
            <div>
              <label className="block text-sm mb-1">Employee Email</label>
              <input type="email" className="w-full rounded-md bg-white/10 border border-white/10 p-2" value={form.email} onChange={(e) => update('email', e.target.value)} />
            </div>
            <div>
              <label className="block text-sm mb-1">Employee WhatsApp</label>
              <input className="w-full rounded-md bg-white/10 border border-white/10 p-2" placeholder="e.g. +2547xxxxxxx" value={form.phone} onChange={(e) => update('phone', e.target.value)} />
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button disabled={submitting} className="bg-accent-500 hover:bg-accent-600 text-black font-medium py-2 px-4 rounded-md">
              {submitting ? 'Submitting…' : 'Calculate'}
            </button>
            <div className="ml-auto flex gap-2">
              <button type="button" onClick={downloadPDF} disabled={!payslip} title="Download PDF" className="px-3 py-2 rounded-md bg-white/10 border border-white/10 disabled:opacity-50">
                <Download size={18} />
              </button>
              <button type="button" onClick={sendWhatsApp} disabled={!payslip || !form.phone} title="Send WhatsApp" className="px-3 py-2 rounded-md bg-white/10 border border-white/10 disabled:opacity-50">
                <MessageSquare size={18} />
              </button>
              <button type="button" onClick={sendEmail} disabled={!payslip || !form.email} title="Send Email" className="px-3 py-2 rounded-md bg-white/10 border border-white/10 disabled:opacity-50">
                <Mail size={18} />
              </button>
            </div>
          </div>
        </form>

        <div className="mt-6 grid gap-3">
          <div className="bg-white/5 border border-white/10 rounded-xl p-4">
            <div className="flex justify-between text-sm">
              <span>Estimated Net Pay</span>
              <span className="font-semibold text-accent-300">{netPay.toFixed(2)}</span>
            </div>
          </div>
          {payslip && (
            <div className="bg-white/5 border border-white/10 rounded-xl p-4 text-sm">
              <div className="flex justify-between">
                <span>Reference</span>
                <span className="text-accent-300">{payslip.reference}</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
