import React from 'react'

export default function MenuSidebar({open,onClose,go}){
  return (
    <>
      {open && (
        <div className="fixed inset-0 z-40 flex">
          <div className="w-72 bg-card p-4">
            <div className="flex items-center gap-2 mb-4"><div className="w-10 h-10 bg-black/30 flex items-center justify-center rounded">NE</div><div className="font-bold">Neuro Elevate</div></div>
            <ul className="space-y-2">
              <li className="cursor-pointer" onClick={()=>{go('/personal');onClose();}}>Personal details</li>
              <li className="cursor-pointer" onClick={()=>{go('/daily');onClose();}}>Daily routine</li>
              <li className="cursor-pointer" onClick={()=>{go('/screentime');onClose();}}>Screen time</li>
              <li className="cursor-pointer" onClick={()=>{go('/upload');onClose();}}>Upload</li>
            </ul>
            <div className="mt-auto pt-6">
              <button className="w-full py-2 rounded bg-[var(--accent)] text-black" onClick={()=>{go('/');onClose();}}>Logout</button>
            </div>
          </div>
          <div className="flex-1" onClick={onClose} />
        </div>
      )}
    </>
  )
}
