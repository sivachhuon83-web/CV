import React from 'react'
import { Link } from 'react-router-dom'
function NavBar() {
  return (
    
       <div className="w-full">
      <nav className=" flex gap-5 p-3 border-b border-neutral-300 shadow-xl items-center justify-center mt-5 rounded-lg bg-amber-100">
        <Link to='/' className="text-bold text-neutral-900 hover:text-rose-400 transition-colors text-md duration-300" >Home</Link>
        <Link to='/AboutPage' className="text-bold text-neutral-900 hover:text-cyan-400 transition-colors  text-md duration-300" >AboutPage</Link>
        <Link to='/Contact' className="text-bold text-neutral-900 hover:text-emerald-400 transition-colors  text-md duration-300" >Contact</Link>
        <Link to='/Product' className="text-bold text-neutral-900 hover:text-amber-400 transition-colors  text-md duration-300" > Product </Link>
      </nav>
    </div>
    
  )
}

export default NavBar
