import React, { useState } from "react";
import { NavLink, Outlet } from "react-router-dom";
import DashboardNavbar from "./DashboardNavbar";

export default function DashboardLayout() {
  const [isOpen, setIsOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div
      className={
        darkMode
          ? "min-h-screen bg-gray-900 text-white flex flex-col"
          : "min-h-screen bg-gray-100 text-black flex flex-col"
      }
    >
      {/* ✅ Navbar Always on Top */}
      <div className="fixed top-0 left-0 right-0 z-50">
        <DashboardNavbar toggleSidebar={() => setIsOpen(!isOpen)} />
      </div>

      {/* ✅ Sidebar + Content Wrapper */}
      <div className="flex flex-1 pt-[90px]">
        {/* Sidebar */}
        <aside
          className={`w-64 ${
            darkMode ? "bg-gray-800 text-white" : "bg-white text-gray-800"
          } shadow-lg flex flex-col transform transition-transform duration-300 z-40
            fixed md:static top-[90px] h-[calc(100vh-90px)]
            ${isOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}`}
        >
          <div
            className={`p-6 text-2xl font-bold border-b ${
              darkMode ? "border-gray-700 text-white" : "border-gray-200 text-black"
            } flex flex-column items-center space-x-2 mt-2`}
          >
            <h1 className="text-teal-600">Dashboard</h1>
          </div>

          {/* Nav Links */}
          <nav className="p-4 space-y-2">
            <NavLink
              to="/dashboard/home"
              className={({ isActive }) =>
                `flex items-center space-x-3 px-4 py-2 rounded-lg transition ${
                  isActive
                    ? "bg-teal-500 text-white shadow-md"
                    : darkMode
                    ? "hover:bg-gray-700 text-white"
                    : "hover:bg-teal-100 text-gray-700"
                }`
              }
            >
              <img
                src="https://cdn-icons-png.flaticon.com/512/1946/1946436.png"
                alt="Home"
                className="w-5 h-5"
              />
              <span>Home</span>
            </NavLink>

            <NavLink
              to="/dashboard/billing"
              className={({ isActive }) =>
                `flex items-center space-x-3 px-4 py-2 rounded-lg transition ${
                  isActive
                    ? "bg-teal-500 text-white shadow-md"
                    : darkMode
                    ? "hover:bg-gray-700 text-white"
                    : "hover:bg-teal-100 text-gray-700"
                }`
              }
            >
              <img
                src="https://cdn-icons-png.flaticon.com/512/1170/1170678.png"
                alt="Billing"
                className="w-5 h-5"
              />
              <span>Billing</span>
            </NavLink>

            <NavLink
              to="/dashboard/employee"
              className={({ isActive }) =>
                `flex items-center space-x-3 px-4 py-2 rounded-lg transition ${
                  isActive
                    ? "bg-teal-500 text-white shadow-md"
                    : darkMode
                    ? "hover:bg-gray-700 text-white"
                    : "hover:bg-teal-100 text-gray-700"
                }`
              }
            >
              <img
                src="https://cdn-icons-png.flaticon.com/512/1995/1995564.png"
                alt="Employee"
                className="w-5 h-5"
              />
              <span>Employee</span>
            </NavLink>
          </nav>

          {/* Settings + Help */}
          <div
            className={`p-4 mt-auto space-y-2 border-t ${
              darkMode ? "border-gray-700" : "border-gray-200"
            }`}
          >
            <NavLink
              to="/dashboard/Settings"
              className={({ isActive }) =>
                `flex items-center space-x-3 px-4 py-2 rounded-lg transition ${
                  isActive
                    ? "bg-teal-500 text-white shadow-md"
                    : darkMode
                    ? "hover:bg-gray-700 text-white"
                    : "hover:bg-teal-100 text-gray-700"
                }`
              }
            >
              <img
                src="https://cdn-icons-png.flaticon.com/512/3524/3524659.png"
                alt="Settings"
                className="w-5 h-5"
              />
              <span>Settings</span>
            </NavLink>

            <NavLink
              to="/dashboard/help"
              className={({ isActive }) =>
                `flex items-center space-x-3 px-4 py-2 rounded-lg transition ${
                  isActive
                    ? "bg-teal-500 text-white shadow-md"
                    : darkMode
                    ? "hover:bg-gray-700 text-white"
                    : "hover:bg-teal-100 text-gray-700"
                }`
              }
            >
              <img
                src="https://cdn-icons-png.flaticon.com/512/1828/1828930.png"
                alt="Help"
                className="w-5 h-5"
              />
              <span>Help</span>
            </NavLink>

            {/* 🌙 Dark Mode Toggle Button with Small Text */}
            <div className="flex items-center justify-center pt-4 space-x-2">
              <button
                onClick={() => setDarkMode(!darkMode)}
                className="w-10 h-10 flex items-center justify-center rounded-full bg-teal-500 text-white shadow hover:bg-teal-600 transition"
              >
                {darkMode ? "☀️" : "🌙"}
              </button>
              <span className="text-sm">
                {darkMode ? "Light Mode" : "Dark Mode"}
              </span>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main
          className={
            darkMode
              ? "flex-1 px-8 py-10 bg-gray-900 text-white min-h-[calc(100vh-90px)]"
              : "flex-1 px-8 py-10 bg-gray-100 text-black min-h-[calc(100vh-90px)]"
          }
        >
          <Outlet />
        </main>
      </div>
    </div>
  );
}
