import React from "react";

const Footer = () => {
  return (
    <footer className="bg-teal-50 border-t border-gray-300 py-8 px-6 md:px-16">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-black">
        
        {/* Left Image */}
        <div className="flex-shrink-0">
          <img
            src="https://greymind.ai/assets/reeboot-logo1-UoYcIysY.png"
            alt="Reeboot Logo"
            className="h-12 w-auto"
          />
        </div>

        {/* Center Content */}
        <div className="mx-auto flex flex-col md:flex-row items-center gap-6 text-sm font-semibold text-center md:text-left">
          <div>Copyright © 2025 Reeboot AI</div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-teal-600">Privacy Policy</a>
            <a href="#" className="hover:text-teal-600">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
