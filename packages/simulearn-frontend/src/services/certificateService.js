import jsPDF from 'jspdf'
import dayjs from 'dayjs'

export function generateCertificate({ learnerName, simulationTitle }) {
  const doc = new jsPDF({ orientation: 'landscape', unit: 'pt', format: 'a4' })
  const width = doc.internal.pageSize.getWidth()
  const height = doc.internal.pageSize.getHeight()

  // Background
  doc.setFillColor('#f1f5f9')
  doc.rect(0, 0, width, height, 'F')

  // Border
  doc.setDrawColor('#1e3a8a')
  doc.setLineWidth(6)
  doc.rect(24, 24, width - 48, height - 48)

  // Title
  doc.setTextColor('#1e3a8a')
  doc.setFont('helvetica', 'bold')
  doc.setFontSize(36)
  doc.text('Certificate of Completion', width / 2, 140, { align: 'center' })

  // Body
  doc.setTextColor('#0f172a')
  doc.setFontSize(18)
  doc.setFont('helvetica', 'normal')
  doc.text('This certifies that', width / 2, 190, { align: 'center' })

  doc.setFont('helvetica', 'bold')
  doc.setFontSize(28)
  doc.text(learnerName, width / 2, 230, { align: 'center' })

  doc.setFont('helvetica', 'normal')
  doc.setFontSize(18)
  doc.text('has successfully completed the simulation', width / 2, 270, { align: 'center' })

  doc.setFont('helvetica', 'bold')
  doc.setFontSize(24)
  doc.text(simulationTitle, width / 2, 310, { align: 'center' })

  const dateStr = dayjs().format('MMMM D, YYYY')
  doc.setFont('helvetica', 'normal')
  doc.setFontSize(14)
  doc.text(`Date: ${dateStr}`, width / 2, 360, { align: 'center' })

  // Footer
  doc.setFont('helvetica', 'bold')
  doc.setFontSize(16)
  doc.setTextColor('#1e3a8a')
  doc.text('SimuLearn Africa', width / 2, height - 80, { align: 'center' })

  doc.save(`certificate_${learnerName.replace(/\s+/g, '_')}.pdf`)
}
