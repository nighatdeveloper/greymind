import React from "react";
import { useNavigate } from "react-router-dom";

export default function WorkAtHome() {
  const navigate = useNavigate();

  return (
    <section className="w-full min-h-screen bg-[#E6F7F7] flex items-center justify-center px-6">
      {/* Big Card Container */}
      <div className="w-full max-w-6xl bg-[#D0F2F2] rounded-2xl shadow-xl p-10 flex flex-col md:flex-row items-center gap-12
                      border-l-4 border-r-4 border-[#B0E5E5]">
        
        {/* Left Side: Text + Buttons */}
        <div className="flex-1 flex flex-col gap-6">
          <h1 className="text-4xl md:text-5xl font-bold text-black leading-tight">
            Reboot Your Mind. At Work and At Home
          </h1>
          <p className="text-gray-700 text-lg md:text-xl">
            Real-time mental health support for individuals and organisations.
          </p>
          <p className="text-teal-600 text-lg md:text-xl font-semibold">
            Choose what works best for you:
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap gap-4 mt-6">
            <button
              onClick={() => navigate("/signup")}
              className="bg-gradient-to-r from-teal-500 to-teal-400 text-white px-6 py-3 rounded-full hover:opacity-90 transition"
            >
              Reeboot Work
            </button>
            <button
              onClick={() => navigate("/signup")}
              className="border border-teal-500 text-teal-500 px-6 py-3 rounded-full hover:bg-teal-50 transition"
            >
              Reeboot You
            </button>
          </div>
        </div>

        {/* Right Side: Image */}
        <div className="flex-1 flex justify-center md:justify-end">
          <img
            src="https://greymind.ai/assets/blue-top-jUsmbN8l.png"
            alt="Reeboot Illustration"
            className="w-full max-w-lg object-contain"
          />
        </div>
      </div>
    </section>
  );
}
