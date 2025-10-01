import React from "react";

export default function Privacy() {
  return (
    <main className="min-h-screen flex flex-col justify-center items-center px-8 pt-20 pb-0 bg-[#E6F7F7]">
      <div className="max-w-4xl text-center">
        {/* Heading */}
        <h1 className="text-4xl font-bold text-gray-900 mb-8">
          Privacy &amp; Safety
        </h1>

        {/* Black line para */}
        <p className="text-xl text-black font-semibold mb-6">
          Your privacy is non-negotiable
        </p>

        {/* Grey para */}
        <p className="text-lg text-gray-700 leading-relaxed">
          Reeboot AI uses end-to-end encryption and complies with global data
          protection standards including HIPAA, GDPR, and the Australian Privacy
          Principles. We never share user data without consent and collect only
          what is required to deliver secure, effective care. <br /> <br />
          All AI interactions are reviewed under clinical governance to ensure
          safety, clarity, and emotional accuracy.
        </p>
      </div>
    </main>
  );
}
