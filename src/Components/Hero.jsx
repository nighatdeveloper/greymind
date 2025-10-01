import React from "react";

export default function Hero() {
  return (
    <section className="pt-20 pb-10 bg-white flex flex-col md:flex-row items-center justify-between px-6 lg:px-20">
      
      {/* ✅ Left Text Section */}
      <div className="md:w-1/2 space-y-4">
        {/* Small Tagline */}
       

        {/* ✅ Main Text - darker and readable */}
        <p className="text-xl text-gray-900 leading-snug font-semibold">
          <span className="text-[#0F766E]">Reeboot AI:</span> Australia’s First Government-Approved AI Mental Health Platform
        </p>

        {/* ✅ Paragraph */}
        <p className="text-base text-gray-700 leading-relaxed">
          <span className="text-[#0F766E] font-semibold">Reeboot AI</span> is a clinically designed, text and voice-enabled mental health assistant approved by the{" "}
          <span className="text-[#0F766E] font-semibold">WA Government</span> in 2025 as a trusted digital solution for scalable, everyday support.
          Built by psychologists and powered by{" "}
          <span className="text-[#0F766E] font-semibold">GreyMind AI</span>, it delivers safe, structured, human-like guidance whenever and wherever it’s needed.
          <br /><br />
          <span className="text-[#0F766E] font-semibold">Reeboot</span> doesn’t replace human clinicians — it extends support where traditional systems can’t,
          offering help in the moments people need it most.
          <br /><br />
          Designed for both individuals and organisations,{" "}
          <span className="text-[#0F766E] font-semibold">Reeboot AI</span> is redefining how mental health care is accessed ethically, intelligently, and at scale.
        </p>

        {/* ✅ Buttons */}
        <div className="flex flex-wrap gap-3 mt-2">
          <button className="bg-[#0F766E] text-white px-6 py-2.5 rounded-full font-medium hover:bg-[#115E59] transition">
            For Businesses
          </button>
          <button className="border border-[#0F766E] text-[#0F766E] px-6 py-2.5 rounded-full font-medium hover:bg-[#0F766E] hover:text-white transition">
            For Personal Use
          </button>
        </div>
      </div>

      {/* ✅ Right Image Section - larger now */}
      <div className="md:w-1/2 flex flex-col items-center mt-6 md:mt-0">
        <img
          src="https://greymind.ai/assets/banner-img6-hrNrCYbj.png"
          alt="AI globe"
          className="w-[480px] h-[480px] object-contain"
        />
      </div>
    </section>
  );
}
