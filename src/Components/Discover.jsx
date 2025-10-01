import React from "react";
import { useNavigate } from "react-router-dom";

export default function Discover() {
  const navigate = useNavigate();

  return (
    <main className="min-h-screen flex flex-col justify-center items-center px-8 py-20 bg-[#E6F7F7]">
      <div className="container mx-auto flex flex-col lg:flex-row items-center gap-12">
        
        {/* Left Side (Content) */}
        <div className="flex-1 flex flex-col items-start text-left space-y-6">
          <h2 className="text-3xl font-bold text-gray-800">
            Discover <span className="text-teal-600">Key Features :</span>
          </h2>

          <ul className="space-y-4 text-lg text-gray-700">
            <li className="flex items-center gap-3">
              <span className="text-teal-600 text-2xl">★</span>
              Available 24/7, wherever you are
            </li>
            <li className="flex items-center gap-3">
              <span className="text-teal-600 text-2xl">★</span>
              Unlimited mental health AI support
            </li>
            <li className="flex items-center gap-3">
              <span className="text-teal-600 text-2xl">★</span>
              Evidence-based strategies, grounded in real psychological care
            </li>
            <li className="flex items-center gap-3">
              <span className="text-teal-600 text-2xl">★</span>
              Multilingual
            </li>
          </ul>

          <button
            onClick={() => navigate("/signup")}
            className="mt-6 bg-gradient-to-r from-teal-400 to-cyan-500 text-white font-semibold px-6 py-3 rounded-full shadow hover:opacity-90 transition"
          >
            Try Reeboot Out →
          </button>
        </div>

        {/* Right Side (Image) */}
        <div className="flex-1">
          <img
            src="https://greymind.ai/assets/chat-animating-u6Z2uVrn.gif" // ✅ abhi dummy image
            alt="Discover"
            className="rounded-2xl shadow-lg"
          />
        </div>
      </div>
    </main>
  );
}
