import React from "react";
import { Star, Palette, ShieldCheck, Sparkles } from "lucide-react";

function About() {
  return (
    <section id='about' className="w-full min-h-screen bg-[#FFF7F3] px-4 sm:px-6 md:px-10 py-16 md:py-20 pt-24">

      <div className="grid items-center max-w-6xl gap-10 mx-auto md:gap-12 md:grid-cols-2">

       
        <div className="text-center md:text-left">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold mb-4 md:mb-6 text-[#5C3D2E] heading-font">
            About Nail Art Studio
          </h2>

          <p className="text-sm sm:text-base text-[#4B5563] leading-relaxed mb-4 md:mb-6 px-2 md:px-0">
            Nail Art Studio – Noida is a boutique luxury nail bar created for
            women who love beautiful, healthy nails. We use premium products,
            clean techniques and expert nail art so every client leaves with
            perfect nails.
          </p>

          
          <div className="border-l-4 border-[#E8A87C] pl-3 md:pl-4 italic text-sm sm:text-base text-[#5C3D2E] text-left">
            "Our lead nail artist is trained in premium gel techniques,
            hygiene practices, and advanced nail artwork."
          </div>
        </div>

       
        <div className="grid grid-cols-2 gap-4 text-center sm:gap-6 md:gap-8">

         
          <div className="bg-white p-4 sm:p-5 md:p-6 rounded-2xl border border-[#FADCD9] shadow-[0_8px_25px_rgba(232,168,124,0.2)] hover:scale-105 transition-all duration-300">
            <Star className="mx-auto mb-2 md:mb-3 text-[#E8A87C]" size={26} />
            <h4 className="text-sm sm:text-base font-semibold text-[#5C3D2E] heading-font">Premium</h4>
            <p className="text-xs sm:text-sm text-[#6B7280]">Top tier products</p>
          </div>

          <div className="bg-white p-4 sm:p-5 md:p-6 rounded-2xl border border-[#FADCD9] shadow-[0_8px_25px_rgba(232,168,124,0.2)] hover:scale-105 transition-all duration-300">
            <Palette className="mx-auto mb-2 md:mb-3 text-[#E8A87C]" size={26} />
            <h4 className="text-sm sm:text-base font-semibold text-[#5C3D2E] heading-font">Artistry</h4>
            <p className="text-xs sm:text-sm text-[#6B7280]">Custom designs</p>
          </div>

          <div className="bg-white p-4 sm:p-5 md:p-6 rounded-2xl border border-[#FADCD9] shadow-[0_8px_25px_rgba(232,168,124,0.2)] hover:scale-105 transition-all duration-300">
            <ShieldCheck className="mx-auto mb-2 md:mb-3 text-[#E8A87C]" size={26} />
            <h4 className="text-sm sm:text-base font-semibold text-[#5C3D2E] heading-font">Hygiene</h4>
            <p className="text-xs sm:text-sm text-[#6B7280]">Sanitized tools</p>
          </div>

          <div className="bg-white p-4 sm:p-5 md:p-6 rounded-2xl border border-[#FADCD9] shadow-[0_8px_25px_rgba(232,168,124,0.2)] hover:scale-105 transition-all duration-300">
            <Sparkles className="mx-auto mb-2 md:mb-3 text-[#E8A87C]" size={26} />
            <h4 className="text-sm sm:text-base font-semibold text-[#5C3D2E] heading-font">Care</h4>
            <p className="text-xs sm:text-sm text-[#6B7280]">Nail health focus</p>
          </div>

        </div>

      </div>
    </section>
  );
}

export default About;