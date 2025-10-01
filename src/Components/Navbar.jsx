import React, { useState, useEffect, useContext } from "react";
import { Link as ScrollLink, Events } from "react-scroll";
import { AuthContext } from "../Contexts/AuthContext";

function Navbar() {
  const [active, setActive] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const { isLoggedIn, logout } = useContext(AuthContext);

  useEffect(() => {
    Events.scrollEvent.register("begin", (to) => setActive(to));
    return () => Events.scrollEvent.remove("begin");
  }, []);

  const navItems = [
    { id: "home", label: "Home" },
    { id: "work", label: "Reeboot Work" },
    { id: "you", label: "Reeboot You" },
    { id: "about", label: "About Us" },
    { id: "testimonials", label: "Testimonials" },
  ];

  return (
    <nav className="bg-white text-gray-800 px-6 py-4 flex justify-between items-center fixed top-0 w-full shadow z-50">
      {/* Logo */}
      <a href="#home" className="flex items-center space-x-2">
        <img
          src="https://greymind.ai/assets/reeboot-logo1-UoYcIysY.png"
          alt="Logo"
          className="h-10 w-auto object-contain"
        />
      </a>

      {/* Desktop Nav Links */}
      <ul className="hidden md:flex space-x-6 font-medium bg-gradient-to-r from-teal-400 to-cyan-500 rounded-full px-6 py-2">
        {navItems.map((item) => (
          <li key={item.id}>
            <ScrollLink
              to={item.id}
              smooth={true}
              duration={500}
              spy={true}
              offset={-80}
              onSetActive={() => setActive(item.id)}
              className={`px-3 py-1 rounded-full cursor-pointer ${
                active === item.id ? "bg-white text-black" : "text-white hover:text-gray-200"
              }`}
            >
              {item.label}
            </ScrollLink>
          </li>
        ))}
      </ul>

      {/* Desktop Buttons */}
      <div className="hidden md:flex items-center space-x-4">
        {!isLoggedIn && (
          <>
            <a
              href="/signup"
              className="border border-cyan-600 text-cyan-600 px-5 py-2 rounded-full hover:bg-cyan-50"
            >
              Sign Up
            </a>
            <a
              href="/login"
              className="bg-white text-cyan-600 border border-cyan-600 px-5 py-2 rounded-full hover:bg-cyan-50 hover:text-cyan-700 font-semibold"
            >
              Login
            </a>
          </>
        )}
        {isLoggedIn && (
          <>
            <a
              href="/dashboard/home"
              className="bg-cyan-600 text-white font-semibold px-5 py-2 rounded-full shadow hover:bg-cyan-700"
            >
              Dashboard
            </a>
            <button
              onClick={logout}
              className="border border-red-600 text-red-600 px-5 py-2 rounded-full hover:bg-red-50 font-semibold"
            >
              Logout
            </button>
          </>
        )}
      </div>

      {/* Mobile Hamburger */}
      <div className="md:hidden flex items-center space-x-4">
        <button onClick={() => setMenuOpen(!menuOpen)}>
          <img
            src={menuOpen
              ? "https://cdn-icons-png.flaticon.com/512/1828/1828665.png"
              : "https://cdn-icons-png.flaticon.com/512/1828/1828859.png"}
            alt="menu"
            className="h-6 w-6"
          />
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="absolute top-full left-0 w-full bg-white shadow-md flex flex-col items-center py-4 space-y-4 md:hidden z-40">
          {navItems.map((item) => (
            <ScrollLink
              key={item.id}
              to={item.id}
              smooth={true}
              duration={500}
              offset={-80}
              onClick={() => setMenuOpen(false)}
              className={`px-3 py-2 rounded-full cursor-pointer w-3/4 text-center ${
                active === item.id ? "bg-cyan-600 text-white" : "text-gray-800 hover:bg-gray-100"
              }`}
            >
              {item.label}
            </ScrollLink>
          ))}

          {/* Mobile Buttons */}
          {!isLoggedIn && (
            <>
              <a
                href="/signup"
                className="border border-cyan-600 text-cyan-600 px-6 py-2 rounded-full hover:bg-cyan-50 w-3/4 text-center"
              >
                Sign Up
              </a>
              <a
                href="/login"
                className="bg-white text-cyan-600 border border-cyan-600 px-6 py-2 rounded-full hover:bg-cyan-50 hover:text-cyan-700 font-semibold w-3/4 text-center"
              >
                Login
              </a>
            </>
          )}
          {isLoggedIn && (
            <>
              <a
                href="/dashboard/home"
                className="bg-cyan-600 text-white font-semibold px-6 py-2 rounded-full shadow w-3/4 text-center"
              >
                Dashboard
              </a>
              <button
                onClick={logout}
                className="border border-red-600 text-red-600 px-6 py-2 rounded-full hover:bg-red-50 font-semibold w-3/4 text-center"
              >
                Logout
              </button>
            </>
          )}
        </div>
      )}
    </nav>
  );
}

export default Navbar;
