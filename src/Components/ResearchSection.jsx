// src/components/ResearchSection.jsx
import React from "react";

const ResearchSection = () => {
  return (
    <section className="bg-gray-100 px-6 md:px-16 lg:px-24 py-16">
      <div className="max-w-6xl mx-auto">
        {/* Card Wrapper */}
        <div className="bg-white rounded-xl shadow-lg border border-gray-300 p-8 md:p-12">
          {/* Heading + Description */}
          <h2 className="text-3xl md:text-4xl font-semibold text-gray-900 mb-4">
            Supported by <span className="text-teal-600">Research</span>
          </h2>
          <p className="text-gray-600 text-lg leading-relaxed mb-6">
            Built on evidence. Backed by psychology.
          </p>

          <p className="text-gray-700 text-lg leading-relaxed mb-10">
            <span className="text-teal-600 font-semibold">Reeboot</span> is grounded in widely accepted therapeutic models,
            including <span className="font-semibold">CBT, ACT, DBT, SFBT, MBCT, CFT, MI, Psychoeducation,</span> and{" "}
            <span className="font-semibold">Behavioural Activation</span>. These frameworks inform Reeboot’s structured,
            AI-guided conversations — delivering safe, effective support for anxiety, low mood, stress, and emotional regulation.
          </p>

          {/* Bullet Points + Image side by side */}
          <div className="grid md:grid-cols-2 gap-10 items-center mb-10">
            {/* Points */}
            <div className="space-y-4">
              <h3 className="text-2xl font-semibold text-gray-900 mb-3">
                Recent research shows that AI-based mental health tools can:
              </h3>
              <ul className="list-disc list-inside text-gray-700 text-lg space-y-3">
                <li>Reduce anxiety symptoms by up to 30%</li>
                <li>Improve emotional regulation and coping</li>
                <li>Increase early access to psychological support</li>
              </ul>
            </div>

            {/* Image */}
            <div className="flex justify-center">
              <img
                src="https://greymind.ai/assets/clinical-stats-gbdv1yIZ.svg"
                alt="Clinical Stats"
                className="w-full max-w-lg rounded-lg shadow"
              />
            </div>
          </div>

          {/* Footer Note */}
          <p className="text-gray-600 text-base leading-relaxed border-t pt-6">
            <span className="text-teal-600 font-semibold">Reeboot</span> is not a substitute for therapy, diagnosis, or crisis care.
            It is a digital mental health assistant designed to provide structured, non-clinical support within clearly defined ethical boundaries.
          </p>
        </div>
      </div>
    </section>
  );
};

export default ResearchSection;
