import React from 'react'
import Select from '../components/Select'

export default function DailyRoutine({go, formData, setFormData}){
  const update = (k,v) => setFormData({...formData,[k]:v})
  return (
    <div className="flex items-center justify-center p-4">
      <div className="w-3/4 max-w-5xl bg-card rounded-xl p-6 mx-auto">
        <h2 className="text-xl font-bold mb-4">Daily Routine</h2>
        <div className="space-y-3">
          <div><label>Hours of sleep</label><input onChange={e=>update('sleepHours',e.target.value)} placeholder="e.g., 7.5 hours" className="w-full p-2 mt-1 rounded border border-[var(--accent)] bg-transparent"/></div>
          <div><label>Sleep latency</label><Select value={formData.latency} onChange={val=>update('latency',val)} options={['<15 min','15-30 min','30-60 min','>60 min']} placeholder="Select"/></div>
          <div><label>Wake up well-rested</label><Select value={formData.wellRested} onChange={val=>update('wellRested',val)} options={['Rarely','Sometimes','Most Days','Always']} placeholder="Select"/></div>
          <div><label>Times woken per night</label><input type="number" onChange={e=>update('wakeTimes',e.target.value)} className="w-full p-2 mt-1 rounded border border-[var(--accent)] bg-transparent"/></div>
          <div><label>Regular schedule?</label><Select value={formData.schedule} onChange={val=>update('schedule',val)} options={['No','Yes']} placeholder="Select"/></div>
          <div><label>Exercise frequency</label><Select value={formData.exercise} onChange={val=>update('exercise',val)} options={['Never','1-2 times/week','3-5 times/week','Daily']} placeholder="Select"/></div>
          <div><label>Caffeinated cups/day</label><input type="number" onChange={e=>update('caffeine',e.target.value)} className="w-full p-2 mt-1 rounded border border-[var(--accent)] bg-transparent"/></div>
          <div><label>Nap during day?</label><Select value={formData.nap} onChange={val=>update('nap',val)} options={['No','Yes']} placeholder="Select"/></div>
          <div><label>Use media to fall asleep?</label><Select value={formData.mediaSleep} onChange={val=>update('mediaSleep',val)} options={['No','Yes']} placeholder="Select"/></div>
          <div><label>Use sleeping aids?</label><Select value={formData.sleepAids} onChange={val=>update('sleepAids',val)} options={['No','Yes']} placeholder="Select"/></div>
        </div>
        <div className="mt-4">
          <button onClick={()=>go('/screentime')} className="w-full py-3 rounded bg-[var(--accent)] text-black font-semibold">Next</button>
        </div>
      </div>
    </div>
  )
}
