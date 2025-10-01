import React from "react";
import { Home, CreditCard, Settings, HelpCircle } from "lucide-react";

function Sidebar() {
  return (
    <div className="w-64 bg-white border-r h-screen flex flex-col justify-between">
      <div>
        <div className="p-6 font-bold text-cyan-600 text-xl">REEBOOT</div>
        <ul className="space-y-4 px-6">
          <li className="flex items-center space-x-2 text-cyan-600 font-semibold cursor-pointer">
            <Home size={18} /> <span>Home</span>
          </li>
          <li className="flex items-center space-x-2 text-gray-600 cursor-pointer hover:text-cyan-600">
            <CreditCard size={18} /> <span>Billing</span>
          </li>
        </ul>
      </div>
      <div className="px-6 mb-6 space-y-4">
        <div className="flex items-center space-x-2 text-gray-600 cursor-pointer hover:text-cyan-600">
          <Settings size={18} /> <span>Profile settings</span>
        </div>
        <div className="flex items-center space-x-2 text-gray-600 cursor-pointer hover:text-cyan-600">
          <HelpCircle size={18} /> <span>Help</span>
        </div>
      </div>
    </div>
  );
}

export default Sidebar;
