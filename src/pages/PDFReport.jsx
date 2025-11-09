import React, { useEffect, useRef } from 'react'
import { Chart, registerables } from 'chart.js'
import { jsPDF } from 'jspdf'
import html2canvas from 'html2canvas'
Chart.register(...registerables)

const ACCENT = '#00C69A'
const CYAN = '#7fe3ff'
const WHITE = '#FFFFFF'
const CARD = '#1C1E26'

export default function PDFReport({ go, formData }) {
  const chartRef = useRef(null)

  useEffect(() => {
    const ctx = chartRef.current.getContext('2d')

    // destroy previous chart if present
    if (chartRef.current._chart) {
      chartRef.current._chart.destroy()
    }

    // Helper: common options with high-contrast label colors
    const commonOptions = {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: false,
          labels: { color: WHITE }
        },
        title: {
          display: false
        }
      }
    }

    if (formData && formData.eegSim) {
      // ---- Style B: EEG Upload -> Line Chart (brainwave mock)
      const lineOptions = {
        ...commonOptions,
        scales: {
          x: {
            ticks: { color: WHITE },
            grid: { color: 'rgba(255,255,255,0.06)' },
            title: { display: true, text: 'Time (s)', color: CYAN }
          },
          y: {
            ticks: { color: WHITE },
            grid: { color: 'rgba(255,255,255,0.06)' },
            title: { display: true, text: 'Power (µV²)', color: CYAN }
          }
        }
      }

      // mock series -- replace with real simulation if available
      const labels = [...Array(60).keys()].map(i => (i + 1).toString())
      const gammaSeries = labels.map((_, i) => 10 + 8 * Math.sin(i / 5) + (i % 7 === 0 ? 5 : 0))
      const alphaSeries = labels.map((_, i) => 6 + 4 * Math.cos(i / 7))

      chartRef.current._chart = new Chart(ctx, {
        type: 'line',
        data: {
          labels,
          datasets: [
            {
              label: 'Gamma Power',
              data: gammaSeries,
              borderColor: ACCENT,
              backgroundColor: 'rgba(0,198,154,0.12)',
              pointRadius: 0,
              borderWidth: 2,
              tension: 0.25
            },
            {
              label: 'Alpha Power',
              data: alphaSeries,
              borderColor: CYAN,
              backgroundColor: 'rgba(127,227,255,0.06)',
              pointRadius: 0,
              borderWidth: 1.5,
              tension: 0.3
            }
          ]
        },
        options: lineOptions
      })
    } else {
      // ---- Style A: Questionnaire -> Radar or Bar (radar chosen for compact report)
      const sleep = Number(formData?.sleepHours) || 7
      const stress = Number(formData?.stress) || 3
      const screen = Number(formData?.screenTime) || 4 // if available; fallback 4
      const caffeine = Number(formData?.caffeine) || 1
      const exercise = formData?.exercise === 'Daily' ? 5 : (formData?.exercise === '3-5 times/week' ? 4 : (formData?.exercise === '1-2 times/week' ? 2 : 1))

      chartRef.current._chart = new Chart(ctx, {
        type: 'radar',
        data: {
          labels: ['Sleep', 'Stress', 'Screen', 'Caffeine', 'Exercise'],
          datasets: [
            {
              label: 'Lifestyle',
              data: [sleep, stress, screen, caffeine, exercise],
              borderColor: ACCENT,
              backgroundColor: 'rgba(0,198,154,0.16)',
              borderWidth: 2,
              pointBackgroundColor: CYAN
            }
          ]
        },
        options: {
          ...commonOptions,
          scales: {
            r: {
              grid: { color: 'rgba(255,255,255,0.06)' },
              angleLines: { color: 'rgba(255,255,255,0.06)' },
              pointLabels: { color: WHITE, font: { weight: '600' } },
              ticks: { color: WHITE, backdropColor: CARD }
            }
          }
        }
      })
    }

    // no cleanup function needed here because we handle destroy at top of effect
  }, [formData])

  // PDF download uses html2canvas -> jsPDF (ensures immediate download per requirement)
  const downloadPDF = async () => {
    const el = document.getElementById('report-root')
    if (!el) return
    const canvas = await html2canvas(el, { scale: 2, useCORS: true, backgroundColor: null })
    const imgData = canvas.toDataURL('image/png')
    const doc = new jsPDF({ format: 'a4', unit: 'pt' })
    // fit with margins
    const pageWidth = doc.internal.pageSize.getWidth()
    const pageHeight = doc.internal.pageSize.getHeight()
    const imgProps = doc.getImageProperties(imgData)
    const ratio = Math.min((pageWidth - 40) / imgProps.width, (pageHeight - 40) / imgProps.height)
    const imgWidth = imgProps.width * ratio
    const imgHeight = imgProps.height * ratio
    doc.addImage(imgData, 'PNG', 20, 20, imgWidth, imgHeight)
    doc.save('neuro-elevate-report.pdf')
  }

  // computeStress returns high-contrast numeric value used in Stress Score box
  const computeStress = () => {
    if (formData?.eegSim) return formData.eegSim.stressScore
    if (formData && !formData.eegSim) {
      const s = Number(formData.stress) || 3
      return Math.min(100, Math.round((s / 5) * 100))
    }
    return 50
  }

  // Table rows for Questionnaire (Style A)
  const QuestionnaireRows = () => (
    <>
      <tr>
        <td className="py-2">Average Daily Sleep</td>
        <td className="py-2 text-right"><span className="text-white">{formData?.sleepHours || '7.0'}</span></td>
      </tr>
      <tr>
        <td className="py-2">Reported Stress Score</td>
        <td className="py-2 text-right"><span className="text-white">{formData?.stress || '3'}</span></td>
      </tr>
      <tr>
        <td className="py-2">Screen Time (hrs)</td>
        <td className="py-2 text-right"><span className="text-white">{formData?.screenTime || '4'}</span></td>
      </tr>
      <tr>
        <td className="py-2">Caffeine Intake (cups)</td>
        <td className="py-2 text-right"><span className="text-white">{formData?.caffeine || '1'}</span></td>
      </tr>
      <tr>
        <td className="py-2">Exercise Frequency</td>
        <td className="py-2 text-right"><span className="text-white">{formData?.exercise || '3-5 times/week'}</span></td>
      </tr>
      <tr>
        <td className="py-2">Focus Ability</td>
        <td className="py-2 text-right"><span className="text-white">{formData?.focus || '3'}</span></td>
      </tr>
    </>
  )

  // Table rows for EEG (Style B)
  const EEGRows = () => (
    <>
      <tr>
        <td className="py-2">Average Delta Power (µV²)</td>
        <td className="py-2 text-right"><span className="text-white">{formData?.eegSim?.metrics.delta ?? '-'}</span></td>
      </tr>
      <tr>
        <td className="py-2">Alpha/Theta Ratio</td>
        <td className="py-2 text-right"><span className="text-white">{formData?.eegSim?.metrics.alphaTheta ?? '-'}</span></td>
      </tr>
      <tr>
        <td className="py-2">Cognitive Variability (ms)</td>
        <td className="py-2 text-right"><span className="text-white">{formData?.eegSim?.metrics.variability ?? '-'}</span></td>
      </tr>
      <tr>
        <td className="py-2">HRV</td>
        <td className="py-2 text-right"><span className="text-white">{formData?.eegSim?.metrics.hrv ?? '-'}</span></td>
      </tr>
      <tr>
        <td className="py-2">Peak Gamma Frequency (Hz)</td>
        <td className="py-2 text-right"><span className="text-white">{formData?.eegSim?.metrics.gammaPeak ?? '-'}</span></td>
      </tr>
    </>
  )

  // Doctor's note - content slightly different for EEG vs Questionnaire
  const DoctorsNote = () => {
    if (formData?.eegSim) {
      return (
        <p className="text-sm text-white/90 mt-2">
          Simulated EEG interpretation: objective metrics suggest {formData.eegSim.stressScore > 60 ? 'elevated stress / dysregulation' : 'stable/optimal function'}. Recommend clinical correlation and follow-up neurology review for any persistent abnormalities. Lifestyle modifications (sleep hygiene, exercise, hydration) remain foundational.
        </p>
      )
    }
    return (
      <p className="text-sm text-white/90 mt-2">
        Lifestyle-focused recommendations: improve sleep regularity, reduce evening screen-time, aim for moderate exercise 3x/week, and limit caffeine after noon. Reassess in 4–6 weeks or seek clinical review if symptoms persist.
      </p>
    )
  }

  return (
    <div className="flex items-center justify-center p-6 bg-transparent">
      {/* Report container - follows the visual hierarchy of reference */}
      <div id="report-root" className="w-full max-w-3xl rounded-xl p-6" style={{ backgroundColor: 'rgba(28,30,38,0.9)' }}>
        {/* Header row */}
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-2xl font-bold" style={{ color: WHITE }}>Neuro Elevate — Report</h1>
            <div className="text-sm" style={{ color: CYAN }}>Generated report</div>
          </div>

          {/* Stress Score box - HIGH CONTRAST */}
          <div style={{ backgroundColor: CARD }} className="p-4 rounded">
            <div className="text-xs" style={{ color: 'rgba(255,255,255,0.7)' }}>Stress Score</div>
            <div className="text-3xl font-bold" style={{ color: ACCENT }}>{computeStress()}</div>
          </div>
        </div>

        {/* Main content grid */}
        <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Left: Test Results Table */}
          <div style={{ backgroundColor: CARD }} className="p-4 rounded">
            <h3 className="font-semibold" style={{ color: WHITE }}>Test Results</h3>
            <table className="w-full text-sm mt-3" style={{ color: WHITE }}>
              <tbody>
                {formData && formData.eegSim ? <EEGRows /> : <QuestionnaireRows />}
              </tbody>
            </table>
          </div>

          {/* Right: Diagnosis / Doctor's Note */}
          <div style={{ backgroundColor: CARD }} className="p-4 rounded">
            <h3 className="font-semibold" style={{ color: WHITE }}>Diagnosis / Doctor's Note</h3>
            <DoctorsNote />
          </div>
        </div>

        {/* Graph Visualization section - full width under the two columns */}
        <div className="mt-6" style={{ backgroundColor: CARD }} >
          <div className="p-4">
            <h3 className="font-semibold mb-3" style={{ color: WHITE }}>Graph Visualization</h3>
            <div style={{ height: 260, position: 'relative' }}>
              <canvas ref={chartRef} id="chart" style={{ width: '100%', height: '100%' }}></canvas>
            </div>
          </div>
        </div>

        {/* Actions - Back & Download */}
        <div className="mt-4 flex gap-3">
          <button onClick={() => go('/upload')} className="py-2 px-4 rounded" style={{ backgroundColor: CARD, border: `1px solid ${ACCENT}`, color: WHITE }}>Back</button>
          <button onClick={downloadPDF} className="py-2 px-4 rounded" style={{ backgroundColor: ACCENT, color: '#0b0b0b', fontWeight: 700 }}>Download PDF</button>
        </div>
      </div>
    </div>
  )
}
