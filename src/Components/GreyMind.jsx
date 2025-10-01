import React from "react";

export default function GreyMind() {
  const featuresTop = [
    {
      img: "https://greymind.ai/assets/feature-1-Eun31Uf7.png",
      text: "Anxiety & mood difficulties",
    },
    {
      img: "https://greymind.ai/assets/f-depression-lSsn-hDJ.png",
      text: "Depression & low motivation",
    },
    {
      img: "https://greymind.ai/assets/f-relation-wEGSuCnN.png",
      text: "Work stress & burnout",
    },
    {
      img: "https://greymind.ai/assets/f-relation-wEGSuCnN.png",
      text: "Relationship & communication issues",
    },
  ];

  const featureBottom = {
    img: "https://greymind.ai/assets/f-challenges-ovLA-P93.png",
    text: "Neurodivergent support (ADHD & Autism)",
  };

  return (
    <section className="min-h-screen px-8 py-16 bg-gray-50">
      {/* ✅ Heading thoda chhota aur bold removed */}
      <div className="max-w-7xl mx-auto text-center mb-12 px-4 md:px-8">
        <h2 className="text-3xl md:text-4xl font-normal whitespace-nowrap">
          GreyMind platforms support{" "}
          <span className="text-[#0F766E]">individuals</span> and{" "}
          <span className="text-[#0F766E]">entire workplaces</span>
        </h2>
      </div>

      <div className="max-w-6xl mx-auto flex flex-col items-center gap-10">
        {/* 🔹 Top row (4 boxes) */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 w-full">
          {featuresTop.map((item, index) => (
            <div
              key={index}
              className="p-6 flex flex-col items-center bg-white rounded-2xl shadow hover:shadow-lg transition"
            >
              <img
                src={item.img}
                alt={item.text}
                className="w-20 h-20 object-contain mb-4"
              />
              <p className="font-medium text-gray-800 text-center">
                {item.text}
              </p>
            </div>
          ))}
        </div>

        {/* 🔹 Bottom single box (centered) */}
        <div className="p-6 flex flex-col items-center bg-white rounded-2xl shadow hover:shadow-lg transition w-full md:w-1/2">
          <img
            src={featureBottom.img}
            alt={featureBottom.text}
            className="w-20 h-20 object-contain mb-4"
          />
          <p className="font-medium text-gray-800 text-center">
            {featureBottom.text}
          </p>
        </div>
      </div>
    </section>
  );
}
