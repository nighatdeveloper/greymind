import React from "react";

export default function BackendResearch() {
  return (
    <section className="w-full bg-[#E6F7F7] py-16 px-6 flex justify-center -mt-10">
      <div className="max-w-5xl text-center space-y-10">
        
        {/* Heading - para style */}
        <p className="text-3xl text-gray-800 font-semibold">
          Backed by Research
        </p>

        {/* Black line para */}
        <p className="text-2xl text-black font-semibold">
          Built on psychological science, supported by real outcomes
        </p>

        {/* Grey para */}
        <p className="text-xl md:text-2xl text-gray-700 leading-relaxed">
          Peer-reviewed studies have shown that AI-powered tools can reduce
          symptoms of anxiety, stress, and low mood, particularly when accessed
          early. Reeboot’s framework draws from this research to offer
          structured, scalable support that fits everyday life. <br /> <br />
          It’s not a replacement for therapy—but it’s a powerful first step when
          waiting isn’t an option.
        </p>
      </div>
    </section>
  );
}
