import React from 'react'
import Select from '../components/Select'

export default function PersonalDetails({go, formData, setFormData}){
  const update = (k,v) => setFormData({...formData,[k]:v})
  return (
    <div className="flex items-center justify-center p-4">
      <div className="w-3/4 max-w-5xl bg-card rounded-xl p-6 mx-auto">
        <h2 className="text-xl font-bold mb-4">Personal details</h2>
        <div className="space-y-3">
          <div>
            <label>Date of Birth</label>
            <input type="date" onChange={e=>update('dob',e.target.value)} className="w-full p-2 mt-1 rounded border border-[var(--accent)] bg-transparent" placeholder="dd-mm-yyyy"/>
          </div>
          <div>
            <label>Gender</label>
            <Select value={formData.gender} onChange={val=>update('gender',val)} options={['Male','Female','Other','Prefer not to say']} placeholder="Gender"/>
          </div>
          <div>
            <label>Occupation</label>
            <input onChange={e=>update('occupation',e.target.value)} placeholder="e.g., Software Engineer" className="w-full p-2 mt-1 rounded border border-[var(--accent)] bg-transparent"/>
          </div>
          <div>
            <label>Highest Education</label>
            <Select value={formData.education} onChange={val=>update('education',val)} options={['High School','Bachelor\'s','Master\'s','PhD','Other']} placeholder="Highest Level"/>
          </div>
          <div>
            <label>Pre-existing neurological conditions</label>
            <Select value={formData.neuroCondition} onChange={val=>update('neuroCondition',val)} options={['No','Yes']} placeholder="Select"/>
          </div>
          <div>
            <label>Taking prescription medication?</label>
            <Select value={formData.meds} onChange={val=>update('meds',val)} options={['No','Yes']} placeholder="Select"/>
          </div>
          <div>
            <label>History of major head trauma?</label>
            <Select value={formData.headTrauma} onChange={val=>update('headTrauma',val)} options={['No','Yes']} placeholder="Select"/>
          </div>
          <div>
            <label>Stress level (1-5)</label>
            <input type="range" min="1" max="5" onChange={e=>update('stress',e.target.value)} className="w-full mt-2"/>
          </div>
          <div>
            <label>Alcohol consumption</label>
            <Select value={formData.alcohol} onChange={val=>update('alcohol',val)} options={['Never','Rarely','1-2 times/week','Daily']} placeholder="Select"/>
          </div>
          <div>
            <label>Do you currently smoke?</label>
            <Select value={formData.smoke} onChange={val=>update('smoke',val)} options={['No','Yes']} placeholder="Select"/>
          </div>
        </div>
        <div className="mt-4">
          <button onClick={()=>go('/daily')} className="w-full py-3 rounded bg-[var(--accent)] text-black font-semibold">Next</button>
        </div>
      </div>
    </div>
  )
}
