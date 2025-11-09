import React, { useState, useRef } from 'react'
import { jsPDF } from 'jspdf'
import html2canvas from 'html2canvas'
import PDFReport from './PDFReport' // ✅ import Page 8 component

export default function UploadEEG({ go, formData, setFormData }) {
  const [fileName, setFileName] = useState(formData.eegFileName || '')
  const reportRef = useRef(null) // ✅ reference for hidden report

  const simulateMetricsFromName = (name) => {
    const n = name.toLowerCase()
    if (n.includes('happy') || n.includes('positive')) {
      return { reportType: 'eeg', stressScore: 18, metrics: { delta: 8.2, alphaTheta: 2.3, variability: 40, hrv: 78, gammaPeak: 40 } }
    }
    if (n.includes('sad') || n.includes('angry') || n.includes('neutral')) {
      return { reportType: 'eeg', stressScore: 85, metrics: { delta: 21.5, alphaTheta: 0.8, variability: 120, hrv: 22, gammaPeak: 32 } }
    }
    return { reportType: 'eeg', stressScore: 50, metrics: { delta: 15.2, alphaTheta: 1.6, variability: 80, hrv: 45, gammaPeak: 36 } }
  }

  const handleFile = (e) => {
    const f = e.target.files[0]
    if (f) {
      setFileName(f.name)
      const sim = simulateMetricsFromName(f.name)
      setFormData({ ...formData, eegFileName: f.name, eegSim: sim })
    }
  }

  // ✅ FIXED PDF GENERATION TARGET (now points to hidden PDFReport)
  const generateAndDownload = async () => {
    let sim = formData.eegSim
    if (!sim && fileName) {
      sim = simulateMetricsFromName(fileName)
      setFormData({ ...formData, eegFileName: fileName, eegSim: sim })
    }

    // Target the hidden PDFReport component instead of current page
    const el = reportRef.current
    if (!el) {
      alert('Error: Report component not found!')
      return
    }

    const canvas = await html2canvas(el, { scale: 2 })
    const imgData = canvas.toDataURL('image/png')
    const doc = new jsPDF({ format: 'a4', unit: 'pt' })
    doc.addImage(imgData, 'PNG', 20, 20, 560, 770)
    doc.save('neuro-elevate-report.pdf')

    // ✅ Navigate to report page after download
    go('/report')
  }

  return (
    <div className="flex items-center justify-center p-4">
      <div className="w-3/4 max-w-5xl bg-card rounded-xl p-6 mx-auto">
        <h2 className="text-xl font-bold mb-4">Upload EEG Data</h2>
        <div className="space-y-4">
          <label className="flex items-center gap-2 cursor-pointer">
            <div className="px-3 py-2 rounded bg-[var(--accent)] text-black">⬆ CSV</div>
            <input type="file" accept=".csv" onChange={handleFile} className="hidden" />
            <span className="text-[var(--placeholder)]">{fileName || 'No file selected'}</span>
          </label>
          <div className="flex gap-2">
            <button
              onClick={() => alert('EEG submitted (simulated)')}
              className="px-4 py-2 rounded bg-[var(--accent)] text-black font-semibold"
            >
              Submit EEG Data
            </button>
            <button
              onClick={generateAndDownload}
              className="px-4 py-2 rounded bg-card border border-[var(--accent)] text-[var(--link)]"
            >
              Generate PDF report
            </button>
          </div>
        </div>
      </div>

      {/* ✅ Hidden PDFReport target for PDF generation */}
      <div style={{ position: 'absolute', left: '-9999px', top: 0 }}>
        <div ref={reportRef}>
          <PDFReport formData={formData} />
        </div>
      </div>
    </div>
  )
}
