import React from 'react'

function Gallery() {

  const galleryData = [
    { img: "/frenchNails.png", name: "French Tips" },
    { img: "/almondnails.png", name: "Almond Nails" },
    { img: "/chromeNails.png", name: "Chrome Nails" },
    { img: "/glitterOmbre.png", name: "Glitter Ombre" },
  ];

  return (
    <section id='gallery' className='w-full min-h-screen bg-[#FFF7F3] px-4 sm:px-6 md:px-10 py-16 md:py-20 pt-24'>

      
      <h2 className='text-3xl sm:text-4xl md:text-6xl text-center text-[#5C3D2E] heading-font font-semibold mb-12 md:mb-20'>
        Real Transformations
      </h2>

    
      <div className="grid max-w-6xl grid-cols-1 gap-5 mx-auto sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 sm:gap-6 md:gap-8">

        {galleryData.map((item, index) => (

          <div
            key={index}
            className="relative overflow-hidden rounded-2xl border-2 border-[#FADCD9] shadow-[0_8px_30px_rgba(232,168,124,0.2)] hover:shadow-[0_12px_35px_rgba(232,168,124,0.3)] transition-all duration-500 group"
          >

           
            <img
              src={item.img}
              alt={item.name}
              className="w-full h-56 sm:h-64 md:h-60 lg:h-[260px] object-cover transition-all duration-500 group-hover:scale-110"
            />

            
            <div className="absolute inset-0 bg-gradient-to-t from-[#5C3D2E]/70 via-[#5C3D2E]/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500"></div>

           
            <div className="absolute text-white transition-all duration-500 translate-y-3 opacity-0 bottom-3 left-3 sm:bottom-4 sm:left-4 group-hover:translate-y-0 group-hover:opacity-100">
              <p className="text-xs font-medium sm:text-sm heading-font">{item.name}</p>
            </div>

          </div>

        ))}

      </div>

    </section>
  )
}

export default Gallery