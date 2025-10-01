import React from "react";

export default function ReebootYou() {
  const logo =
    "https://greymind.ai/assets/reeboot-you-VyRBDrmG.png"; // default logo URL

  return (
   <main className="min-h-screen flex flex-col justify-center items-center px-8 py-20 bg-[#E6F7F7]">
      {/* Logo */}
      {/* Logo */}
      <div className="mb-6">
        <img
          src={logo}
          alt="Reeboot You Logo"
          className="mx-auto mb-5 w-[240px] h-auto object-contain"
        />
      </div>

      {/* First Paragraph (black text) */}
      <p className="text-black text-xl md:text-2xl font-medium text-center max-w-3xl mb-6">
        Real-Time Mental Health Support for Life’s Everyday Demands
      </p>

      {/* Second Paragraph (description) */}
      <p className="text-gray-600 text-lg text-center max-w-4xl leading-relaxed">
        Reeboot You is a clinically-informed AI assistant designed to support
        individuals navigating the emotional ups and downs of modern life.
        Whether you're dealing with stress, anxiety, low mood, relationship
        strain, or managing ADHD or autism, Reeboot offers real-time,
        evidence-backed support—anytime you need it.
        <br />
        <br />
        Reeboot is not a crisis service and does not replace human clinicians.
        Instead, it offers a safe, structured alternative when you're looking
        for reliable help but don’t want to wait weeks or spend hundreds on
        appointments.
      </p>
    </main>
  );
}
