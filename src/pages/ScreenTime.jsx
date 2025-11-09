import React from 'react'
import Select from '../components/Select'

export default function ScreenTime({go, formData, setFormData}){
  const update = (k,v) => setFormData({...formData,[k]:v})
  return (
    <div className="flex items-center justify-center p-4">
      <div className="w-3/4 max-w-5xl bg-card rounded-xl p-6 mx-auto">
        <h2 className="text-xl font-bold mb-4">Screen time + Mental load</h2>
        <div className="space-y-3">
          <div><label>Feel overwhelmed?</label><Select value={formData.overwhelmed} onChange={val=>update('overwhelmed',val)} options={['Rarely','Sometimes','Often','Always']} placeholder="Select"/></div>
          <div><label>Focus ability (1-5)</label><input type="range" min="1" max="5" onChange={e=>update('focus',e.target.value)} className="w-full mt-2"/></div>
          <div><label>Mind racing?</label><Select value={formData.mindRacing} onChange={val=>update('mindRacing',val)} options={['No','Yes']} placeholder="Select"/></div>
          <div><label>Afternoon energy (1-5)</label><input type="range" min="1" max="5" onChange={e=>update('energy',e.target.value)} className="w-full mt-2"/></div>
          <div><label>Stress reduction practice frequency</label><Select value={formData.stressPractice} onChange={val=>update('stressPractice',val)} options={['Never','Weekly','Daily','Multiple times a day']} placeholder="Select"/></div>
          <div><label>High anxiety last month?</label><Select value={formData.anxietyMonth} onChange={val=>update('anxietyMonth',val)} options={['No','Yes']} placeholder="Select"/></div>
          <div><label>Take short breaks?</label><Select value={formData.shortBreaks} onChange={val=>update('shortBreaks',val)} options={['Rarely','Hourly','Every few hours','Not Applicable']} placeholder="Select"/></div>
          <div><label>Feel irritable?</label><Select value={formData.irritable} onChange={val=>update('irritable',val)} options={['Rarely','Sometimes','Often','Always']} placeholder="Select"/></div>
          <div><label>Meeting daily goals?</label><Select value={formData.meetingGoals} onChange={val=>update('meetingGoals',val)} options={['Rarely','Sometimes','Most Days','Always']} placeholder="Select"/></div>
          <div><label>Difficult making decisions?</label><Select value={formData.decisionDifficulty} onChange={val=>update('decisionDifficulty',val)} options={['No','Yes']} placeholder="Select"/></div>
        </div>
        <div className="mt-4">
          <button onClick={()=>go('/upload')} className="w-full py-3 rounded bg-[var(--accent)] text-black font-semibold">Next</button>
        </div>
      </div>
    </div>
  )
}
