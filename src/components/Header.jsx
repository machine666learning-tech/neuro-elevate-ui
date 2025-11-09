import React from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

export default function Header({onMenu}){
  const loc = useLocation()
  const nav = useNavigate()
  const rightIsArrow = ['/personal','/daily','/screentime'].includes(loc.pathname)

  const handleRight = () => {
    if(loc.pathname==='/personal') nav('/daily')
    else if(loc.pathname==='/daily') nav('/screentime')
    else if(loc.pathname==='/screentime') nav('/upload')
    else onMenu && onMenu()
  }

  return (
    <header className="flex items-center justify-between p-4 bg-transparent">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg bg-card flex items-center justify-center">
          <span className="font-bold">NE</span>
        </div>
        <div className="text-lg font-semibold">Neuro Elevate</div>
      </div>
      <div>
        {rightIsArrow ? (
          <button aria-label="next" onClick={handleRight} className="p-2 text-2xl">
            ➜
          </button>
        ) : (
          <button aria-label="menu" onClick={onMenu} className="p-2 text-2xl">☰</button>
        )}
      </div>
    </header>
  )
}
