import React from "react";
import { FiSidebar } from "react-icons/fi";
import { NavLink } from "react-router";

export default function Sidebar({
  IsSidebarOpen,
  setIsSidebarOpen,
}: Readonly<{
  IsSidebarOpen: boolean;
  setIsSidebarOpen: (value: boolean) => void;
}>) {
  const navigationItems = [
    {
      name: "Home",
      path: "/",
      icon: "🏠",
      description: "Welcome to AI Galaxy",
    },
    {
      name: "AI Chat",
      path: "/ai-debate",
      icon: "🤖",
      description: "Chat with AI",
    },
    {
      name: "About Us",
      path: "/about-us",
      icon: "ℹ️",
      description: "Learn about our mission",
    },
    {
      name: "Gallery",
      path: "/gallery",
      icon: "🖼️",
      description: "AI Generated Content",
    },
    {
      name: "Settings",
      path: "/settings",
      icon: "⚙️",
      description: "Customize your experience",
    },
  ];

  return (
    <div>
      {/* sidebar header */}
      <div className="flex items-center gap-3 p-4 border-b border-gray-400/20 relative">
        {IsSidebarOpen && (
          <h1 className="text-2xl p-2 font-extrabold text-white">AI Galaxy</h1>
        )}
        {/* menu bar */}
        <button
          title={IsSidebarOpen ? "Close sidebar" : "Open sidebar"}
          className={` m-1 p-1 rounded-lg bg-gray-500 text-white hover:bg-gray-700 duration-300 cursor-pointer ${
            IsSidebarOpen && "scale-x-[-1]"
          } duration-300`}
          onClick={() => setIsSidebarOpen(!IsSidebarOpen)}
        >
          <FiSidebar size={28} />
        </button>
      </div>

      {/* navigation items */}
      <nav className="flex-1 p-4 space-y-2">
        {navigationItems.map((item, index) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `nav-item flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-300 group ${
                isActive
                  ? "bg-gradient-to-r from-purple-600/30 to-blue-600/30 border border-purple-500/50 text-white"
                  : "text-gray-300 hover:bg-purple-600/10 hover:text-white"
              }`
            }
            style={{ animationDelay: `${index * 0.1}s` }}
            onClick={() => setIsSidebarOpen(false)}
          >
            <span className="text-2xl group-hover:scale-110 transition-transform duration-300">
              {item.icon}
            </span>
            {IsSidebarOpen && (
              <div className="flex-1">
                <div className="font-medium">{item.name}</div>
                <div className="text-xs text-gray-400 group-hover:text-gray-300">
                  {item.description}
                </div>
              </div>
            )}
            <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              →
            </div>
          </NavLink>
        ))}
      </nav>
    </div>
  );
}
