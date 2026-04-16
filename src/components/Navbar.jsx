import React, { useState } from 'react'
import { Menu, X } from 'lucide-react'

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className='fixed top-0 left-0 z-50 flex items-center justify-between w-full px-6 py-4 md:px-10 bg-white/30 backdrop-blur-md'>
      
      
      <h1 className='text-xl md:text-2xl font-semibold tracking-wide text-[#E8A87C] heading-font'>
        LuxeNails
      </h1>

      
      <ul className='items-center hidden gap-8 text-gray-700 md:flex'>
        <li><a href="#services" className='hover:text-black'>Services</a></li>
        <li><a href="#gallery" className='hover:text-black'>Gallery</a></li>
        <li><a href="#about" className='hover:text-black'>About</a></li>
        <li><a href="#contact" className='hover:text-black'>Contact</a></li>
      </ul>

     
      <a 
        href="https://wa.me/918791384364?text=Hi%20I%20want%20to%20book%20an%20appointment" 
        target="_blank" 
        rel="noopener noreferrer"
        className='hidden md:block'
      >
        <button className='border border-black px-5 py-2 rounded-full hover:bg-[#5C3D2E] hover:text-white transition-all duration-300'>
          Book Now
        </button>
      </a>

      
      <div className='cursor-pointer md:hidden' onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? <X size={28} /> : <Menu size={28} />}
      </div>

      
      {isOpen && (
        <div className='absolute left-0 flex flex-col items-center w-full gap-6 py-6 bg-white shadow-md top-16 md:hidden'>
          <a href="#services" onClick={() => setIsOpen(false)}>Services</a>
          <a href="#gallery" onClick={() => setIsOpen(false)}>Gallery</a>
          <a href="#about" onClick={() => setIsOpen(false)}>About</a>
          <a href="#contact" onClick={() => setIsOpen(false)}>Contact</a>

          <a 
            href="https://wa.me/918791384364?text=Hi%20I%20want%20to%20book%20an%20appointment" 
            target="_blank" 
            rel="noopener noreferrer"
          >
            <button className='border border-black px-5 py-2 rounded-full hover:bg-[#5C3D2E] hover:text-white transition-all duration-300'>
              Book Now
            </button>
          </a>
        </div>
      )}
    </nav>
  )
}

export default Navbar