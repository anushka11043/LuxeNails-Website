import React from 'react'
import { Phone, MapPin } from 'lucide-react'

function Contact() {
  return (
    <section id='contact' className='w-full bg-[#FFF7F3] px-4 sm:px-6 md:px-10 py-12 md:py-16 flex justify-center -mt-20 md:-mt-32 lg:-mt-40'>

      <div className='bg-[#F8F5F0] w-full max-w-3xl rounded-2xl md:rounded-3xl p-6 sm:p-8 md:p-10 text-center border border-[#E5E5E5] shadow-[0_10px_40px_rgba(0,0,0,0.08)]'>
        
        
        <h2 className='text-2xl sm:text-3xl md:text-4xl font-semibold text-[#C9A14A] mb-6 md:mb-8'>
          Book Your Appointment
        </h2>

      
        <div className='flex flex-col items-center mb-5 md:mb-6'>
          <Phone className='w-5 h-5 mb-2 text-black md:w-6 md:h-6' />
          <p className='text-base font-medium tracking-wide text-black sm:text-lg'>
            8447543330
          </p>
        </div>

    
        <div className='w-12 sm:w-16 h-[2px] bg-[#E5E5E5] mx-auto my-4 md:my-6'></div>

        
        <div className='flex flex-col items-center mb-8 md:mb-10'>
          <MapPin className='w-5 h-5 mb-2 text-black md:w-6 md:h-6' />
          <p className='px-2 text-sm text-gray-700 sm:text-base'>
            Shop B12, Sapphire Plaza, Sector 18, Noida
          </p>
        </div>

       
        <div className='flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4'>
          
          <a
            href='https://wa.me/918447543440'
            target='_blank'
            rel='noopener noreferrer'
            className='w-full sm:w-auto text-center bg-[#C9A14A] text-white px-6 py-3 rounded-full font-medium hover:bg-[#b8913f] transition shadow-md'
          >
            Book on WhatsApp
          </a>

          <a
            href='tel:8447544440'
            className='w-full sm:w-auto text-center bg-white border border-[#E5E5E5] text-black px-6 py-3 rounded-full font-medium hover:bg-gray-100 transition shadow-sm'
          >
            Call Now
          </a>

        </div>

      </div>

    </section>
  )
}

export default Contact
