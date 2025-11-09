import React from 'react'
export default function Login({go}){
  const handleLogin = (e) => {
    e.preventDefault()
    go('/personal')
  }
  return (
    <div className="flex items-center justify-center min-h-[80vh] p-4">
      <div className="w-2/4 max-w-5xl bg-card rounded-xl p-6 mx-auto">
        <h1 className="text-2xl font-bold mb-4">WELCOME</h1>
        <form onSubmit={handleLogin} className="space-y-4">
          <input required placeholder="Email" className="w-full p-3 rounded border border-[var(--accent)] bg-transparent" />
          <input required type="password" placeholder="Password" className="w-full p-3 rounded border border-[var(--accent)] bg-transparent" />
          <button type="submit" className="w-full py-3 rounded bg-[var(--accent)] text-black font-semibold">LOGIN</button>
        </form>
        <div className="mt-4 text-sm">
          <a className="text-[var(--link)] cursor-pointer" onClick={()=>go('/signup')}>signup</a>
        </div>
      </div>
    </div>
  )
}
