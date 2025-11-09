import React, {useState} from 'react'

const PRESCRIPTIONS = [
  {keywords:['stress','overwhelm','anxious'],'answer':'To manage acute anxiety, practice "4-7-8 Breathing" for 5 minutes, 3 times daily. Consider Magnesium L-Threonate 500mg nightly to support nervous system regulation.'},
  {keywords:['sleep','insomnia','fall asleep'],'answer':'Implement a strict Digital Sunset—stop all screens 90 minutes before bedtime. If symptoms persist, try Melatonin 0.5mg 30 minutes before sleep, but consult a physician.'},
  {keywords:['fatigue','low energy','tired'],'answer':'Rule out deficiency. Ensure Vitamin D and B12 levels are optimal. Schedule a 20-minute power nap between 1 PM and 3 PM.'},
  {keywords:['focus','concentration','distraction'],'answer':'Apply the "Pomodoro Technique": 25 minutes focused work, 5-minute break. Limit caffeine after 12 PM.'},
  {keywords:['headache','migraine','tension'],'answer':'Track screen time. Increase water intake (min 2 liters/day) and gently stretch neck/shoulder muscles hourly.'},
  {keywords:['mood','sad','irritable'],'answer':'Increase outdoor time to 30 minutes daily. Engage in one pleasurable non-screen activity daily.'},
  {keywords:['memory','cognitive'],'answer':'Integrate Omega-3 (EPA/DHA). Practice cognitive games for 10 minutes daily.'},
  {keywords:['caffeine','coffee'],'answer':'Cap at 300mg/day (~2-3 cups). Switch to decaf or herbal tea after noon.'},
  {keywords:['exercise','physical'],'answer':'Aim for 3 sessions of moderate-intensity exercise (30+ minutes) per week. Avoid intense exercise within 3 hours of bedtime.'},
  {keywords:['smoke','alcohol','substance'],'answer':'Consult a specialist for cessation support. Limit alcohol to 1-2 units max per week.'},
];

export default function Chatbot(){
  const [open,setOpen] = useState(false)
  const [q,setQ] = useState('')
  const [response,setResponse] = useState('')

  const ask = () => {
    const text = q.toLowerCase()
    for(const rule of PRESCRIPTIONS){
      for(const kw of rule.keywords){
        if(text.includes(kw)){
          setResponse(rule.answer)
          return
        }
      }
    }
    setResponse("Sorry, I couldn't match that to a prescription. Try mentioning 'sleep', 'stress', 'focus', 'caffeine', etc.")
  }

  return (
    <div className={`fixed right-4 bottom-4 z-50 ${open ? '' : ''}`}>
      <div className="flex flex-col items-end gap-2">
        {open && (
          <div className="w-80 p-3 bg-card rounded-lg shadow-lg">
            <div className="text-sm mb-2 font-semibold">Ask anything...</div>
            <input value={q} onChange={e=>setQ(e.target.value)} className="w-full p-2 mb-2 rounded bg-transparent border border-gray-600" placeholder="e.g., I'm having trouble sleeping" />
            <div className="flex gap-2">
              <button onClick={ask} className="flex-1 py-2 rounded bg-[var(--accent)] text-black font-semibold">Ask</button>
              <button onClick={()=>{setQ('');setResponse('')}} className="px-3 py-2 rounded border">Clear</button>
            </div>
            {response && <div className="mt-2 text-sm bg-black/30 p-2 rounded">{response}</div>}
          </div>
        )}
        <button onClick={()=>setOpen(o=>!o)} className="w-14 h-14 rounded-full bg-[var(--accent)] flex items-center justify-center text-black font-bold">💬</button>
      </div>
    </div>
  )
}
