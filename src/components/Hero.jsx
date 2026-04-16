import React from 'react'

function Hero() {
  return (
    <section className='w-full min-h-screen flex flex-col-reverse md:flex-row items-center justify-between px-6 md:px-10 pt-28 md:pt-32 bg-[#FFF7F3]'>

      
      <div className='max-w-xl text-center md:text-left'>

        <h2 className='text-4xl sm:text-6xl md:text-8xl font-light mb-2 md:mb-4 tracking-wide heading-font text-[#E8A87C]'>
          LuxeNails
        </h2>

        <h1 className='text-3xl sm:text-5xl md:text-7xl font-bold mb-4 md:mb-6 heading-font text-[#5C3D2E]'>
          Noida
        </h1>

        <p className="text-[#4B5563] mb-6 md:mb-8 text-base md:text-lg px-2 md:px-0">
          Trendy & modern nail art services at your doorstep. Book your slot now and shine ✨
        </p>

        <div className="flex flex-col justify-center gap-4 sm:flex-row md:justify-start">

          <a 
            href="https://wa.me/918791386934?text=Hi%20I%20want%20to%20book%20an%20appointment" 
            target="_blank" 
            rel="noopener noreferrer"
          >
            <button className="bg-[#E8A87C] text-white px-6 py-3 rounded-full shadow-md hover:scale-105 transition-all duration-300 w-full sm:w-auto">
              Book on WhatsApp
            </button>
          </a>

          <button className="border border-[#E8A87C] text-[#E8A87C] px-6 py-3 rounded-full hover:bg-[#FADCD9] transition-all duration-300 w-full sm:w-auto">
            View Price List
          </button>

        </div>

      </div>

      
      <div className="w-72 h-72 sm:w-96 sm:h-96 md:w-[520px] md:h-[520px] lg:w-[650px] lg:h-[650px] xl:w-[720px] xl:h-[720px] rounded-full overflow-hidden border-4 border-[#FADCD9] shadow-[0_10px_40px_rgba(232,168,124,0.3)] mb-8 md:mb-0">
        <img
          src="/nails.png"
          alt="Nail Art"
          className="object-cover w-full h-full"
        />
      </div>

    </section>
  )
}

export default Hero