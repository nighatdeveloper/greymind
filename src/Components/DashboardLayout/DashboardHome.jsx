import React from "react";

export default function DashboardHome() {
  const userName = "Nighat";
  const UserEmail = "nighatriaz44@gmail.com";

  return (
    <div className="p-6 w-full">
      {/* Welcome Section */}
      <section className="mb-10">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">
          Welcome back, {userName}!
        </h2>
        <p className="text-gray-600">
          Here's an overview of your mental health progress.
        </p>
      </section>

      {/* Quick Actions */}
      <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mb-10">
        <div className="bg-white shadow rounded-lg p-6 hover:shadow-lg transition">
          <h3 className="font-semibold text-gray-800 mb-2">Start a Session</h3>
          <p className="text-gray-600 text-sm">
            Begin your AI-guided session now.
          </p>
        </div>
        <div className="bg-white shadow rounded-lg p-6 hover:shadow-lg transition">
          <h3 className="font-semibold text-gray-800 mb-2">View Reports</h3>
          <p className="text-gray-600 text-sm">
            Check your weekly and monthly insights.
          </p>
        </div>
        <div className="bg-white shadow rounded-lg p-6 hover:shadow-lg transition">
          <h3 className="font-semibold text-gray-800 mb-2">Book a Demo</h3>
          <p className="text-gray-600 text-sm">
            Schedule a session with our experts.
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white shadow rounded-lg p-6">
          <h4 className="text-gray-800 font-semibold mb-2">Mood This Week</h4>
          <div className="h-24 bg-teal-100 rounded flex items-center justify-center text-teal-700 font-bold">
            75%
          </div>
        </div>
        <div className="bg-white shadow rounded-lg p-6">
          <h4 className="text-gray-800 font-semibold mb-2">Stress Level</h4>
          <div className="h-24 bg-orange-100 rounded flex items-center justify-center text-orange-700 font-bold">
            Moderate
          </div>
        </div>
        <div className="bg-white shadow rounded-lg p-6">
          <h4 className="text-gray-800 font-semibold mb-2">Session Completion</h4>
          <div className="h-24 bg-blue-100 rounded flex items-center justify-center text-blue-700 font-bold">
            3/5
          </div>
        </div>
      </section>
    </div>
  );
}
