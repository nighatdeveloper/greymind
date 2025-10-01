import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function ReebootWork() {
  const [activeStep, setActiveStep] = useState(1);
  const [showBusiness, setShowBusiness] = useState(true);
  const navigate = useNavigate();

  const businessStepImages = {
    1: "https://greymind.ai/assets/admin-step-1-QF1Ld99q.png",
    2: "https://greymind.ai/assets/admin-step-2-o23BHEbs.png",
    3: "https://greymind.ai/assets/admin-step-3-tn1CWc4y.png",
  };

  const employeeStepImages = {
    1: "https://greymind.ai/assets/employee-step-1-s3f7iBd7.png",
    2: "https://greymind.ai/assets/employee-step-2-DgzCtYWu.png",
    3: "https://greymind.ai/assets/employee-step-3-xeoYnwSm.png",
  };

  return (
    <section id="work" className="px-8 py-20 bg-[#E6F7F7]">
      {/* Logo + Heading */}
      <div className="text-center mb-10">
        <img
          src="https://greymind.ai/assets/reeboot-work-a3W_kfKA.png"
          alt="Reeboot Work Logo"
          className="mx-auto mb-5 w-[240px] h-auto object-contain"
        />
        <p className="mt-3 text-lg text-black">
          AI-Powered Mental Health Assistance for Workplaces
        </p>
      </div>

      {/* Paragraphs */}
      <div className="max-w-4xl mx-auto space-y-6 text-gray-700 leading-relaxed text-left">
        <p>
          <span className="text-cyan-600 font-medium">Reeboot Work</span> is an
          AI-enabled platform developed by digital mental health experts to help
          organisations embed psychological wellbeing into everyday operations.
        </p>
        <p>
          It is not a diagnostic tool or crisis service and does not replace
          clinical care. Instead, it offers structured, evidence-aligned
          assistance for common workplace stressors – including anxiety, burnout,
          low mood, interpersonal strain, emotional regulation, FIFO pressures,
          and neurodivergent needs.
        </p>
      </div>

      {/* Top Toggle Buttons */}
      <div className="flex justify-center gap-6 mt-10">
        <button
          onClick={() => setShowBusiness(true)}
          className={`px-6 py-2.5 rounded-full font-medium transition ${
            showBusiness
              ? "bg-cyan-600 text-white hover:bg-cyan-700"
              : "bg-gray-200 text-gray-700 hover:bg-gray-300"
          }`}
        >
          For Businesses
        </button>
        <button
          onClick={() => setShowBusiness(false)}
          className={`px-6 py-2.5 rounded-full font-medium transition ${
            !showBusiness
              ? "bg-cyan-600 text-white hover:bg-cyan-700"
              : "bg-gray-200 text-gray-700 hover:bg-gray-300"
          }`}
        >
          For Employees
        </button>
      </div>

      {/* Content Section */}
      <div className="mt-16 max-w-6xl mx-auto flex flex-col md:flex-row items-start gap-10">
        {/* Left side 1/2/3 buttons */}
        <div className="flex flex-col space-y-6 md:w-1/2 text-center md:text-left">
          <h3 className="text-2xl font-bold text-gray-800 mb-4">
            Follow These Steps
          </h3>

          <div className="flex gap-4 justify-center md:justify-start">
            {[1, 2, 3].map((step) => (
              <button
                key={step}
                onClick={() => setActiveStep(step)}
                className={`w-12 h-12 flex items-center justify-center rounded-full border-2 font-bold text-lg transition ${
                  activeStep === step
                    ? "bg-cyan-600 text-white border-cyan-600"
                    : "bg-white text-gray-700 border-gray-400 hover:border-cyan-500"
                }`}
              >
                {step}
              </button>
            ))}
          </div>

          {/* Business Content Below Buttons */}
          {showBusiness ? (
            <>
              <div className="flex gap-4 mt-6 justify-center md:justify-start">
                <button
                  onClick={() => navigate("/signup")}
                  className="bg-cyan-600 text-white px-6 py-2.5 rounded-full font-medium hover:bg-cyan-700 transition"
                >
                  Try Reeboot Out
                </button>
                <button
                  disabled
                  className="bg-gray-300 text-gray-500 px-6 py-2.5 rounded-full font-medium cursor-not-allowed"
                >
                  Book a Demo
                </button>
              </div>
              <p className="mt-4 text-gray-800 font-semibold">
                Create an account by clicking the <span className="text-cyan-600">'Try Reeboot Out'</span> button
              </p>
            </>
          ) : (
            <p className="mt-6 text-gray-700 font-medium">
              Receive an invitation from the administrator in your email and
              create an account
            </p>
          )}
        </div>

        {/* Right side image */}
        <div className="md:w-1/2 flex justify-center">
          <img
            src={
              showBusiness
                ? businessStepImages[activeStep]
                : employeeStepImages[activeStep]
            }
            alt={`Step ${activeStep}`}
            className={`rounded-lg shadow-lg w-full ${
              activeStep === 1 ? "max-w-[300px]" : "max-w-md"
            }`}
          />
        </div>
      </div>
    </section>
  );
}
