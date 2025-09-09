import { useState } from "react";
import { NavLink, Outlet } from "react-router";
import "./homeLayout.css";
import Header from "../../components/header/header";
import { FiSidebar } from "react-icons/fi";

export default function HomeLayout() {
  const [IsSidebarOpen, setIsSidebarOpen] = useState<boolean>(false);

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

  const toggleSidebar = () => {
    setIsSidebarOpen(!IsSidebarOpen);
  };

  return (
    <div className="home-layout min-h-screen nebula-bg relative overflow-hidden">
      {/* Animated starfield background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(100)].map((_, i) => (
          <div
            key={i}
            className={`absolute w-1 h-1 bg-white rounded-full star star-position-${
              (i % 10) + 1
            }`}
          />
        ))}
      </div>

      {/* Mobile overlay */}
      {IsSidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 z-50 h-full w-80 bg-gradient-to-b from-purple-900/20 to-blue-900/20 backdrop-blur-xl border-r border-purple-500/20 transform transition-transform duration-300 ease-in-out ${
          IsSidebarOpen ? "translate-x-0" : "-translate-x-full"
        } lg:translate-x-0`}
      >
        <div className="flex flex-col h-full">
          {/* Sidebar Header */}
          <div className="p-6 border-b border-purple-500/20">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="text-3xl">🌌</span>
                <h1 className="text-xl font-bold text-white cosmic-text">
                  AI Galaxy
                </h1>
              </div>
              <button
                title={IsSidebarOpen ? "Close sidebar" : "Open sidebar"}
                onClick={toggleSidebar}
                className={` text-gray-400 hover:text-white  ${
                  IsSidebarOpen && "scale-x-[-1]"
                } transition duration-300 `}
              >
                <FiSidebar size={24} />
              </button>
            </div>
          </div>

          {/* Navigation */}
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
                <div className="flex-1">
                  <div className="font-medium">{item.name}</div>
                  <div className="text-xs text-gray-400 group-hover:text-gray-300">
                    {item.description}
                  </div>
                </div>
                <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  →
                </div>
              </NavLink>
            ))}
          </nav>

          {/* Sidebar Footer */}
          <div className="bg-gradient-to-r from-purple-600/20 to-blue-600/20 rounded-xl p-2 text-center">
            <div className="text-sm text-gray-300 mb-2">
              🚀 Ready to explore?
            </div>
            <div className="text-xs text-gray-400">Free</div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="lg:ml-80 min-h-screen flex flex-col">
        {/* Header */}
        <Header toggleSidebar={toggleSidebar} IsSidebarOpen={IsSidebarOpen} />
        {/* Main Content */}
        <main className="flex-1 relative z-10">
          <div className="p-6">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
