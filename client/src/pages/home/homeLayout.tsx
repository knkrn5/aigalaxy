import { useState } from "react";
import { NavLink, Outlet } from "react-router";
import "./homeLayout.css";

export default function HomeLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const navigationItems = [
    {
      name: "Home",
      path: "/",
      icon: "🏠",
      description: "Welcome to AI Galaxy"
    },
    {
      name: "AI Chat",
      path: "/ai-debate",
      icon: "🤖",
      description: "Chat with AI"
    },
    {
      name: "About Us",
      path: "/about-us",
      icon: "ℹ️",
      description: "Learn about our mission"
    },
    {
      name: "Gallery",
      path: "/gallery",
      icon: "🖼️",
      description: "AI Generated Content"
    },
    {
      name: "Settings",
      path: "/settings",
      icon: "⚙️",
      description: "Customize your experience"
    }
  ];

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  return (
    <div className="home-layout min-h-screen nebula-bg relative overflow-hidden">
      {/* Animated starfield background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(100)].map((_, i) => (
          <div
            key={i}
            className={`absolute w-1 h-1 bg-white rounded-full star star-position-${(i % 10) + 1}`}
          />
        ))}
      </div>

      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 z-50 h-full w-80 bg-gradient-to-b from-purple-900/20 to-blue-900/20 backdrop-blur-xl border-r border-purple-500/20 transform transition-transform duration-300 ease-in-out ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        } lg:translate-x-0`}
      >
        <div className="flex flex-col h-full">
          {/* Sidebar Header */}
          <div className="p-6 border-b border-purple-500/20">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="text-3xl">🌌</span>
                <div>
                  <h1 className="text-xl font-bold text-white cosmic-text">AI Galaxy</h1>
                  <p className="text-sm text-gray-400">Explore the Universe</p>
                </div>
              </div>
              <button
                onClick={toggleSidebar}
                className="lg:hidden text-gray-400 hover:text-white transition-colors"
              >
                ✕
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
                onClick={() => setSidebarOpen(false)}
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
          <div className="p-4 border-t border-purple-500/20">
            <div className="bg-gradient-to-r from-purple-600/20 to-blue-600/20 rounded-xl p-4 text-center">
              <div className="text-2xl mb-2">🚀</div>
              <div className="text-sm text-gray-300 mb-2">Ready to explore?</div>
              <div className="text-xs text-gray-400">
                Powered by NVIDIA AI
              </div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="lg:ml-80 min-h-screen flex flex-col">
        {/* Header */}
        <header className="relative z-30 bg-gradient-to-r from-purple-900/30 to-blue-900/30 backdrop-blur-xl border-b border-purple-500/20">
          <div className="px-6 py-4">
            <div className="flex items-center justify-between">
              {/* Mobile menu button */}
              <button
                onClick={toggleSidebar}
                className="lg:hidden text-white hover:text-purple-300 transition-colors"
                title="Toggle sidebar menu"
                aria-label="Toggle sidebar menu"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>

              {/* Header title */}
              <div className="flex-1 text-center lg:text-left">
                <h2 className="text-2xl font-bold text-white cosmic-text">
                  Welcome to AI Galaxy
                </h2>
                <p className="text-sm text-gray-400">
                  Your journey through artificial intelligence begins here
                </p>
              </div>

              {/* Header actions */}
              <div className="flex items-center gap-4">
                <button 
                  className="p-2 text-gray-400 hover:text-white transition-colors rounded-lg hover:bg-purple-600/20"
                  title="Download"
                  aria-label="Download content"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-5 5-5-5h5v-12" />
                  </svg>
                </button>
                <button 
                  className="p-2 text-gray-400 hover:text-white transition-colors rounded-lg hover:bg-purple-600/20"
                  title="Toggle theme"
                  aria-label="Toggle light/dark theme"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707" />
                  </svg>
                </button>
                <div 
                  className="w-8 h-8 bg-gradient-to-br from-purple-500 to-blue-500 rounded-full flex items-center justify-center text-white font-medium text-sm cursor-pointer hover:scale-105 transition-transform"
                  title="User profile"
                >
                  U
                </div>
              </div>
            </div>
          </div>
        </header>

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
