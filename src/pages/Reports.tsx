import { FileDown } from 'lucide-react'
import { reports } from '../data/seed'
import { exportDepartmentPerformancePdf, exportSecurityPostureePdf, exportPhishingReportPdf } from '../services/reportService'

const generators = [
  { label: 'Department performance', action: exportDepartmentPerformancePdf },
  { label: 'Security posture', action: exportSecurityPostureePdf },
  { label: 'Phishing simulation results', action: exportPhishingReportPdf },
]

export function Reports() {
  return (
    <div className="space-y-8">
      <div>
        <h3 className="mb-3 text-sm font-semibold">Generate a report</h3>
        <div className="grid gap-3 md:grid-cols-3">
          {generators.map((g) => (
            <button
              key={g.label}
              onClick={g.action}
              className="flex items-center justify-between rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--panel)] p-4 text-left hover:border-[var(--cyan)]"
            >
              <span className="text-sm font-medium">{g.label}</span>
              <FileDown size={16} className="text-[var(--cyan)]" />
            </button>
          ))}
        </div>
        <p className="mt-2 text-xs text-[var(--text-dim)]">
          These generate a real PDF from the current demo data, right in your browser — nothing is sent anywhere.
        </p>
      </div>

      <div>
        <h3 className="mb-3 text-sm font-semibold">Recent reports</h3>
        <div className="rounded-[var(--radius-md)] border border-[var(--border)] overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[var(--border)] bg-[var(--panel-alt)] text-left text-xs text-[var(--text-dim)]">
                <th className="px-3 py-2">Report</th>
                <th className="px-3 py-2">Category</th>
                <th className="px-3 py-2">Range</th>
                <th className="px-3 py-2">Generated</th>
              </tr>
            </thead>
            <tbody>
              {reports.map((r) => (
                <tr key={r.id} className="border-b border-[var(--border-soft)] last:border-none bg-[var(--panel)]">
                  <td className="px-3 py-2.5 font-medium">{r.name}</td>
                  <td className="px-3 py-2.5 text-[var(--text-dim)]">{r.category}</td>
                  <td className="px-3 py-2.5 text-[var(--text-dim)]">{r.range}</td>
                  <td className="px-3 py-2.5 text-xs text-[var(--text-dim)]">{new Date(r.generatedAt).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
