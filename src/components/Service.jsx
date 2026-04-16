import React from 'react'

function Service() {
  return (
    <section id='services' className='w-full min-h-screen bg-[#FFF7F3] px-4 sm:px-6 md:px-10 py-16 md:py-20 pt-24'>

     
      <h2 className='text-3xl sm:text-4xl md:text-6xl text-center text-[#5C3D2E] font-semibold mb-10 md:mb-16 heading-font'>
        Services & Prices
      </h2>

      
      <div className="grid max-w-5xl grid-cols-1 gap-5 mx-auto sm:grid-cols-2 sm:gap-6 md:gap-8">

        
        <div className="bg-white rounded-2xl p-5 md:p-6 shadow-[0_8px_30px_rgba(232,168,124,0.2)] hover:shadow-[0_12px_35px_rgba(232,168,124,0.3)] hover:-translate-y-1 transition-all duration-500">
          <div className="flex items-start justify-between gap-3 mb-2">
            <h3 className="text-base sm:text-lg md:text-xl font-semibold text-[#5C3D2E] leading-snug">
              Solid Colour Gel Polish (Hands)
            </h3>
            <span className="text-sm sm:text-base font-bold text-[#E8A87C] whitespace-nowrap">₹499</span>
          </div>
          <p className="text-sm sm:text-base text-[#4B5563]">
            Classic, glossy solid colour on natural nails.
          </p>
        </div>

       
        <div className="bg-white rounded-2xl p-5 md:p-6 shadow-[0_8px_30px_rgba(232,168,124,0.2)] hover:shadow-[0_12px_35px_rgba(232,168,124,0.3)] hover:-translate-y-1 transition-all duration-500">
          <div className="flex items-start justify-between gap-3 mb-2">
            <h3 className="text-base sm:text-lg md:text-xl font-semibold text-[#5C3D2E] leading-snug">
              Nail Extensions + Gel Polish
            </h3>
            <span className="text-sm sm:text-base font-bold text-[#E8A87C] whitespace-nowrap">₹799</span>
          </div>
          <p className="text-sm sm:text-base text-[#4B5563]">
            Full set of extensions finished with a solid gel polish shade.
          </p>
        </div>

        
        <div className="bg-white rounded-2xl p-5 md:p-6 shadow-[0_8px_30px_rgba(232,168,124,0.2)] hover:shadow-[0_12px_35px_rgba(232,168,124,0.3)] hover:-translate-y-1 transition-all duration-500">
          <div className="flex items-start justify-between gap-3 mb-2">
            <h3 className="text-base sm:text-lg md:text-xl font-semibold text-[#5C3D2E] leading-snug">
              Refill / Infill (Extensions)
            </h3>
            <span className="text-sm sm:text-base font-bold text-[#E8A87C] whitespace-nowrap">₹799</span>
          </div>
          <p className="text-sm sm:text-base text-[#4B5563]">
            Maintenance for grown-out extensions.
          </p>
        </div>

        
        <div className="bg-white rounded-2xl p-5 md:p-6 shadow-[0_8px_30px_rgba(232,168,124,0.2)] hover:shadow-[0_12px_35px_rgba(232,168,124,0.3)] hover:-translate-y-1 transition-all duration-500">
          <div className="flex items-start justify-between gap-3 mb-2">
            <h3 className="text-base sm:text-lg md:text-xl font-semibold text-[#5C3D2E] leading-snug">
              Nail Art
            </h3>
            <span className="text-sm sm:text-base font-bold text-[#E8A87C] whitespace-nowrap">
              Starts @ ₹70
            </span>
          </div>
          <p className="text-sm sm:text-base text-[#4B5563]">
            Custom designs. Charged per finger.
          </p>
        </div>

      </div>

      
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 md:gap-10 mt-12 md:mt-16 text-[#E8A87C] text-xs sm:text-sm font-medium text-center">
        <p>✨ Premium Products</p>
        <p>🛡️ Hygienic Tools</p>
        <p>✔ Safe Techniques</p>
      </div>

      
      <div className="flex justify-center mt-8 md:mt-10">
        <a
          href="https://wa.me/918791386934"
          target="_blank"
          rel="noopener noreferrer"
          className="w-full sm:w-auto text-center border border-[#E8A87C] text-[#E8A87C] px-6 sm:px-8 py-3 rounded-full hover:bg-[#E8A87C] hover:text-white transition-all duration-300 shadow-md"
        >
          Book Appointment on WhatsApp
        </a>
      </div>

    </section>
  )
}

export default Service