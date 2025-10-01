
import React from "react";

export default function Billing() {
  const plans = [
    {
      name: "Starter",
      price: 100,
      employees: "10 employees",
      current: true,
      startDate: "Started Sep 26, 2025",
      expiry: "Expire in 12 days",
      features: [
        "Enjoy a 14-day free trial",
        "300 text messages",
        "15 minutes of Voice-to-Text",
      ],
    },
    {
      name: "Core",
      price: 150,
      employees: "10 employees",
      features: [
        "Unlimited text messages",
        "30 minutes of Voice-to-Text",
        "15 minutes of Voice-to-Voice",
      ],
    },
    {
      name: "Premium",
      price: 300,
      employees: "10 employees",
      features: [
        "Unlimited text messages",
        "60 minutes of Voice-to-Text",
        "60 minutes of Voice-to-Voice",
      ],
    },
  ];

  return (
    <div className="space-y-8">
      {/* Add Payment Button */}
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-semibold">Add Payment Method</h1>
        <button className="bg-teal-500 hover:bg-teal-600 text-white px-4 py-2 rounded-lg flex items-center space-x-2">
          <span className="text-lg">＋</span>
          <span>Add</span>
        </button>
      </div>

      {/* Pricing Plans */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {plans.map((plan) => (
          <div
            key={plan.name}
            className={`bg-white rounded-xl shadow-md p-6 border ${
              plan.current ? "border-teal-500" : "border-gray-200"
            } hover:shadow-lg transition`}
          >
            {/* Employees badge */}
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-teal-600 bg-teal-100 px-3 py-1 rounded-full">
                {plan.employees}
              </span>
              {plan.current && (
                <span className="text-sm text-teal-600 font-medium flex items-center space-x-1">
                  ✅ <span>Current Plan</span>
                </span>
              )}
            </div>

            {/* Title + Price */}
            <h2 className="text-xl font-semibold mb-1">{plan.name}</h2>
            {plan.startDate && (
              <p className="text-sm text-gray-500 mb-2">{plan.startDate}</p>
            )}
            <p className="text-3xl font-bold text-gray-800 mb-4">
              ${plan.price}
              <span className="text-base text-gray-500">/month</span>
            </p>

            {/* Features */}
            <ul className="space-y-2 mb-4">
              {plan.features.map((f, i) => (
                <li key={i} className="flex items-start space-x-2">
                  <span className="text-green-500">✔</span>
                  <span>{f}</span>
                </li>
              ))}
            </ul>

            {/* Expiry Status */}
            {plan.expiry && (
              <p className="text-sm text-green-600 font-medium">
                Subscription Status: {plan.expiry}
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
