
import { NavLink } from 'react-router-dom';
import {
  House,
  Cpu,
  SlidersHorizontal,
  ChartNoAxesCombined,
  TriangleAlert,
  History,
  ChartColumn,
} from 'lucide-react';

const Sidebar = () => {
  const menuItems = [
    {
      name: 'Dashboard',
      path: '/dashboard',
      icon: House,
    },
    {
      name: 'Controllers',
      path: '/controllers',
      icon: Cpu,
    },
    {
      name: 'Controller Configuration',
      path: '/controller-configuration',
      icon: SlidersHorizontal,
    },
    {
      name: 'Pin Monitoring',
      path: '/pin-monitoring',
      icon: ChartNoAxesCombined,
    },
    {
      name: 'Fault Logs',
      path: '/fault-logs',
      icon: TriangleAlert,
    },
    {
      name: 'Recovery Logs',
      path: '/recovery-logs',
      icon: History,
    },
    {
      name: 'Monitoring Reports',
      path: '/monitoring-reports',
      icon: ChartColumn,
    },
    {
      name: 'Configuration History',
      path: '/configuration-history',
      icon: History,
    },
  ];

  return (
    <aside className="w-[180px] min-w-[180px] h-[calc(100vh-50px)] bg-[#082b50] text-white flex flex-col">

      {/* Navigation Menu */}
      <nav className="flex-1 pt-2">

        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `h-[36px] px-4 flex items-center gap-3 text-[12px] transition-colors duration-200 ${
                  isActive
                    ? 'bg-blue-600 text-white border-l-[3px] border-blue-300'
                    : 'text-gray-100 hover:bg-[#123d68]'
                }`
              }
            >
              <Icon size={17} strokeWidth={1.8} />

              <span className="whitespace-nowrap">
                {item.name}
              </span>
            </NavLink>
          );
        })}

      </nav>

      {/* MQTT Connection Status */}
      <div className="p-2 pb-4">

        <div className="bg-[#12385b] border border-[#234968] rounded-lg p-2">

          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-green-500"></span>

            <span className="text-[9px] text-white">
              MQTT Connected
            </span>
          </div>

          <p className="text-[9px] text-green-400 mt-1">
            Connected
          </p>

          <div className="mt-3">
            <p className="text-[8px] text-gray-400">
              Uptime
            </p>

            <p className="text-[9px] text-green-400">
              12d 04h 35m
            </p>
          </div>

          <p className="text-[8px] text-gray-400 mt-2">
            Version v1.0.0
          </p>

        </div>

      </div>

    </aside>
  );
};

export default Sidebar;
