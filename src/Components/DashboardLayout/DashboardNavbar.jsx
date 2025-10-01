import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function DashboardNavbar({ toggleSidebar }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);
  const navigate = useNavigate();

  const userEmail = "nighatriaz44@gmail.com";
  const userAvatar =
    "https://www.bing.com/th/id/OIP.loCwsn7u3iAGhlFClCumdgHaHa?w=179&h=211&c=8&rs=1&qlt=90&r=0&o=6&dpr=1.5&pid=3.1&rm=2";
  const Logo = "https://greymind.ai/assets/reeboot-logo1-UoYcIysY.png"; 
  const hamburgerIcon = "https://cdn-icons-png.flaticon.com/512/1828/1828859.png";
  const CloseIcon = "https://cdn-icons-png.flaticon.com/512/1828/1828665.png";

  useEffect(() => {
    function handleClickOutside(e) {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSignOut = () => {
    localStorage.removeItem("authToken");
    navigate("/"); 
  };

  return (
    <header className="bg-white shadow px-6 h-[80px] flex items-center justify-between fixed top-0 left-0 right-0 z-50">
      {/* Left: Sidebar toggle + Logo */}
      <div className="flex items-center space-x-3">
        {/* Sidebar hamburger (only mobile) */}
        <button className="md:hidden mr-2" onClick={toggleSidebar}>
          <img src={hamburgerIcon} alt="sidebar toggle" className="w-6 h-6" />
        </button>

        {/* Logo */}
        <a href="/dashboard/home">
          <img src={Logo} alt="Logo" className="h-12 w-auto cursor-pointer" />
        </a>
      </div>

      {/* Right: Profile / Email */}
      <div className="relative" ref={menuRef}>
        {/* ✅ Desktop → Show Email + Avatar */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="hidden md:flex items-center space-x-2 focus:outline-none"
        >
          <span className="text-gray-700 font-medium">{userEmail}</span>
          <img
            src={userAvatar}
            alt="User Avatar"
            className="w-10 h-10 rounded-full border-2 border-teal-500"
          />
        </button>

        {/* ✅ Mobile → Show only Avatar (email hide) */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="flex md:hidden items-center focus:outline-none"
        >
          <img
            src={userAvatar}
            alt="User Avatar"
            className="w-10 h-10 rounded-full border-2 border-teal-500"
          />
        </button>

        {/* Dropdown Menu */}
        {menuOpen && (
          <div className="absolute right-0 top-14 bg-white border border-gray-200 rounded-lg shadow-lg w-48 text-sm z-50 flex flex-col items-start">
            <span className="px-4 py-2 text-gray-500 text-xs">{userEmail}</span>
            <a
              href="/dashboard/home"
              className="w-full px-4 py-2 hover:bg-teal-50 text-gray-700"
            >
              Dashboard
            </a>
            <a
              href="/signup"
              className="w-full px-4 py-2 hover:bg-teal-50 text-gray-700"
            >
              Sign Up
            </a>
            <button
              onClick={handleSignOut}
              className="w-full text-left px-4 py-2 hover:bg-teal-50 text-gray-700"
            >
              Sign Out
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
