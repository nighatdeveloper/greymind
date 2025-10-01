import React from "react";

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      stars: 4,
      name: "Max, 32",
      role: "Graphic Designer at Quotient",
      image: "https://greymind.ai/assets/DavidAvatar-9VGT-FHm.png",
      text: "I was skeptical about an AI providing mental health support, but Reeboot AI blew me away. The guidance it provides is surprisingly spot-on. It’s made a significant difference in my daily mental wellness."
    },
    {
      id: 2,
      stars: 5,
      name: "Janet, 45",
      role: "Graphic Designer at Quotient",
      image: "https://greymind.ai/assets/GirlAvatar-n-DNR9xe.png",
      text: "Finding time for self-care amidst a busy life can be hard. Reeboot AI has made it possible. It's like having a pocket therapist — always available and full of practical advice. The subscription is well worth it!"
    }
  ];

  return (
    <div className="bg-teal-50 py-16 px-6 md:px-16">
      <h2 className="text-3xl font-semibold text-gray-900 mb-10">
        Testimonials
      </h2>
      <div className="grid md:grid-cols-2 gap-8">
        {testimonials.map((t) => (
          <div
            key={t.id}
            className="bg-white shadow-md rounded-xl p-6 flex flex-col gap-4"
          >
            <div className="flex items-center gap-4">
              <img
                src={t.image}
                alt={t.name}
                className="w-14 h-14 rounded-full object-cover"
              />
              <div>
                {/* Stars Above Name */}
                <div className="text-yellow-400 text-sm mb-1">
                  {"★".repeat(t.stars)}{"☆".repeat(5 - t.stars)}
                </div>
                <h3 className="font-semibold text-gray-800">{t.name}</h3>
                <p className="text-sm text-gray-600">{t.role}</p>
              </div>
            </div>

            {/* Text */}
            <p className="text-gray-600">{t.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Testimonials;
