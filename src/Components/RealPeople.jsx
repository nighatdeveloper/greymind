import React from "react";

export default function RealPeople() {
  const RealPeople = [
    {
      title: "Personalised & Accessible",
      desc: "Choose the voice, style, and tone that suits you. Reeboot adapts to how you prefer to talk—whether by text or voice.",
      icon: "https://greymind.ai/assets/research-icon-Aq9gvQ0F.png",
    },
    {
      title: "Neurodivergent Friendly",
      desc: "Supports ADHD, Autism, and emotional regulation with pathways that respect unique communication and processing styles.",
      icon: "https://greymind.ai/assets/friendly-icon-1EhrO0oA.png",
    },
    {
      title: "Mobile-Ready & Multilingual",
      desc: "Optimised for mobile, low-data usage, and ready to scale across languages and devices.",
      icon: "https://greymind.ai/assets/solution-icon-Ho1k3pLy.png",
    },
    {
      title: "Clinically Connected",
      desc: "Reeboot links users to psychologists, GPs, or clinics when needed, ensuring ethical continuity and bridging digital support with professional care.",
      icon: "https://greymind.ai/assets/safe-icon-P1T7Df-p.png",
    },
  ];

  return (
    <section className="w-full bg-[#E6F7F7] pt-20 pb-24 px-6 flex justify-center">
      <div className="max-w-5xl flex flex-col items-center text-center gap-20">
        
        {/* Top Heading */}
        <div className="w-full py-10">
          <h2 className="text-5xl text-black mb-6">
            Designed for Real People
          </h2>
        </div>

        {/* Grid Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 w-full">
          {RealPeople.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-lg p-8 flex flex-col hover:shadow-xl transition"
            >
              {/* Icon + Heading */}
              <div className="flex items-center gap-4 mb-4">
                <img
                  src={item.icon}
                  alt={item.title}
                  className="h-12 w-12 object-contain"
                />
                <h3 className="text-lg font-medium text-gray-700">
                  {item.title}
                </h3>
              </div>

              {/* Paragraph */}
              <p className="text-gray-500 text-base leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
