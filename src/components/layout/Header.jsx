
import { Menu, Bell, ChevronDown } from 'lucide-react';

const Header = () => {
  return (
    <header className="w-full h-[50px] bg-white border-t-[3px] border-black border-b border-gray-200 flex items-center">

      {/* Left Logos */}
      <div className="h-full w-[180px] flex items-center border-r border-gray-200 shrink-0">

        {/* Indian Oil Logo */}
        <div className="w-[112px] h-full flex items-center justify-center border-r border-gray-200">
          <img
            src="/images/indianoil-logo.png"
            alt="IndianOil"
            className="max-w-[105px] max-h-[38px] object-contain"
          />
        </div>

        {/* Bariflo Logo */}
        <div className="w-[68px] h-full flex items-center justify-center">
          <img
            src="/images/bariflo-logo.png"
            alt="Bariflo Cybernetics"
            className="max-w-[58px] max-h-[38px] object-contain"
          />
        </div>
      </div>

      {/* Menu Button */}
      <button className="h-full w-[55px] flex items-center justify-center text-blue-900 hover:bg-gray-50 shrink-0">
        <Menu size={21} strokeWidth={2} />
      </button>

      {/* Dashboard Title */}
      <div className="flex-1 min-w-0 flex items-center">
        <h1 className="text-[18px] font-extrabold text-[#172554] whitespace-nowrap tracking-tight">
          ESP32-S2 PIN MONITORING SYSTEM
        </h1>
      </div>

      {/* Live Monitoring Status */}
      <div className="flex items-center justify-center px-3 shrink-0">
        <div className="flex items-center gap-1.5 bg-green-50 border border-green-200 rounded-md px-2 py-1">
          <span className="w-2 h-2 rounded-full bg-green-500"></span>
          <span className="text-[11px] font-semibold text-green-700 whitespace-nowrap">
            Live Monitoring
          </span>
        </div>
      </div>

      {/* Date and Time */}
      <div className="w-[125px] flex flex-col items-center justify-center shrink-0 leading-tight">
        <span className="text-[11px] font-bold text-gray-800">
          03:02:13 PM
        </span>
        <span className="text-[10px] text-gray-600">
          01 Dec 2026
        </span>
      </div>

      {/* Notifications */}
      <button className="relative w-[55px] h-full flex items-center justify-center text-gray-600 shrink-0">
        <Bell size={20} strokeWidth={1.8} />
        <span className="absolute top-[5px] right-[13px] bg-red-600 text-white text-[9px] font-bold w-[15px] h-[15px] rounded-full flex items-center justify-center border border-white">
          3
        </span>
      </button>

      {/* Admin Profile */}
      <div className="flex items-center gap-2 px-2 shrink-0">

        <div className="w-[30px] h-[30px] rounded-full bg-blue-600 flex items-center justify-center text-white text-[12px] font-bold">
          AD
        </div>

        <div className="flex flex-col leading-tight">
          <span className="text-[11px] font-bold text-gray-800">
            Admin
          </span>
          <span className="text-[9px] text-gray-600 whitespace-nowrap">
            System Administrator
          </span>
        </div>

      </div>

      {/* Dropdown */}
      <button className="w-[30px] h-full flex items-center justify-center text-gray-600 shrink-0">
        <ChevronDown size={15} />
      </button>

    </header>
  );
};

export default Header;
