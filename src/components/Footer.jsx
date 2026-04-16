import React from 'react'
import { FaInstagram } from 'react-icons/fa'

function Footer() {
  return (

    <footer className='w-full bg-[#FFF7F3] pt-8 md:pt-10 pb-8 md:pb-10 px-4 sm:px-6 border-t border-[#FADCD9]'>

      <div className='flex flex-col items-center justify-between max-w-6xl gap-4 mx-auto md:flex-row md:gap-0'>

        
        <div className='text-center md:text-left'>
          <h2 className='text-lg sm:text-xl font-semibold text-[#5C3D2E] heading-font'>
            Nail Art Studio
          </h2>
          <p className='text-xs sm:text-sm text-[#6B7280]'>
            Healthy and Beautiful Nails.
          </p>
        </div>

       
        <div className='flex flex-col sm:flex-row items-center gap-3 sm:gap-4 text-[#5C3D2E]'>

         
          <a 
            href="https://instagram.com/luxenails_aurora_92741" 
            target="_blank" 
            rel="noopener noreferrer"
            className='hover:text-[#E8A87C] transition-all duration-300 transform hover:scale-110'
          >
            <FaInstagram className='w-5 h-5 sm:w-6 sm:h-6' />
          </a>

           <span className='text-xs sm:text-sm text-[#6B7280] text-center'>
            © 2026 Nail Art Studio
          </span>

        </div>

      </div>

    </footer>
  )
}

export default Footer