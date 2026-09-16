import { jsPDF } from 'jspdf'
import autoTable from 'jspdf-autotable'
import { departments, securityAlerts, phishingCampaigns } from '../data/seed'

/** Real, working PDF export — this genuinely generates a file, it isn't a stub. */
export function exportDepartmentPerformancePdf() {
  const doc = new jsPDF()
  doc.setFontSize(16)
  doc.text('OmniSec — Department Performance Report', 14, 18)
  doc.setFontSize(10)
  doc.setTextColor(120)
  doc.text(`Generated ${new Date().toLocaleString()} · Demo data`, 14, 24)

  autoTable(doc, {
    startY: 32,
    head: [['Department', 'Security score', 'Training completion', 'Phishing pass rate']],
    body: departments.map((d) => [d.name, String(d.securityScore), `${d.trainingCompletion}%`, `${d.phishingPassRate}%`]),
    headStyles: { fillColor: [16, 27, 46] },
  })

  doc.save('omnisec-department-performance.pdf')
}

export function exportSecurityPostureePdf() {
  const doc = new jsPDF()
  doc.setFontSize(16)
  doc.text('OmniSec — Security Posture Report', 14, 18)
  doc.setFontSize(10)
  doc.setTextColor(120)
  doc.text(`Generated ${new Date().toLocaleString()} · Demo data`, 14, 24)

  autoTable(doc, {
    startY: 32,
    head: [['Alert', 'Source', 'Severity', 'Status']],
    body: securityAlerts.map((a) => [a.title, a.source, a.severity, a.status]),
    headStyles: { fillColor: [16, 27, 46] },
  })

  doc.save('omnisec-security-posture.pdf')
}

export function exportPhishingReportPdf() {
  const doc = new jsPDF()
  doc.setFontSize(16)
  doc.text('OmniSec — Phishing Simulation Report', 14, 18)
  doc.setFontSize(10)
  doc.setTextColor(120)
  doc.text(`Generated ${new Date().toLocaleString()} · Demo data`, 14, 24)

  autoTable(doc, {
    startY: 32,
    head: [['Campaign', 'Sent', 'Opened', 'Clicked', 'Reported']],
    body: phishingCampaigns.map((c) => [c.name, String(c.sent), String(c.opened), String(c.clicked), String(c.reported)]),
    headStyles: { fillColor: [16, 27, 46] },
  })

  doc.save('omnisec-phishing-report.pdf')
}
