import React, {useState, useRef, useEffect} from 'react'

export default function Select({value, onChange, options, placeholder}){
  const [open,setOpen] = useState(false)
  const ref = useRef(null)

  useEffect(()=>{
    const listener = (e)=>{ if(ref.current && !ref.current.contains(e.target)) setOpen(false) }
    window.addEventListener('click', listener)
    return ()=> window.removeEventListener('click', listener)
  },[])

  return (
    <div ref={ref} className="relative">
      <button type="button" onClick={()=>setOpen(o=>!o)} className="w-full flex justify-between items-center p-2 rounded border border-[var(--accent)] bg-transparent text-left">
        <span className={value ? 'text-white' : 'text-[var(--placeholder)]'}>{value || placeholder}</span>
        <span className="ml-2">▾</span>
      </button>
      {open && (
        <ul className="absolute left-0 right-0 mt-1 bg-card rounded shadow max-h-48 overflow-auto z-50">
          {options.map((opt,idx)=> (
            <li key={idx} className="p-2 hover:bg-black/20 cursor-pointer" onClick={()=>{ onChange(opt); setOpen(false) }}>{opt}</li>
          ))}
        </ul>
      )}
    </div>
  )
}
