import React from "react";

export default function Principles() {
  const principles = [
    {
      title: "Clinically Informed",
      desc: "Built by digital mental health experts, Reeboot AI applies validated frameworks like CBT, ACT, DBT, and other proven interventions to guide its support.",
      icon: "https://greymind.ai/assets/research-icon-Aq9gvQ0F.png",
    },
    {
      title: "AI with Boundaries",
      desc: "Reeboot assistants are trained to support, not replace. They avoid diagnostic claims, guide users toward help when needed, and stay within clinically safe limits.",
      icon: "https://greymind.ai/assets/solution-icon-Ho1k3pLy.png",
    },
    {
      title: "Safe, Structured Support",
      desc: "Every interaction follows risk-aware logic, offering users safe and appropriate responses aligned with psychological best practices.",
      icon: "https://greymind.ai/assets/safe-icon-P1T7Df-p.png",
    },
    {
      title: "Privacy by Design",
      desc: "Reeboot ensures data protection with no personal information shared without consent. All data is encrypted and complies with GDPR, HIPAA, and Australian Privacy Principles.",
      icon: "https://greymind.ai/assets/friendly-icon-1EhrO0oA.png",
    },
  ];

  return (
    <section className="w-full bg-[#E6F7F7] pt-0 pb-20 px-6 flex justify-center">
      <div className="max-w-5xl flex flex-col items-center text-center gap-12">
        
        {/* Top Heading */}
        <div>
          <h2 className="text-3xl font-bold text-gray-800 mb-4">
            Our Principles
          </h2>
        </div>

        {/* Grid Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 w-full">
          {principles.map((item, index) => (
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
