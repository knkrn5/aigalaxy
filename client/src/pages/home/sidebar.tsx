import { FiSidebar } from "react-icons/fi";
import { NavLink } from "react-router";
import { FaRegUser } from "react-icons/fa";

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
    <div className="flex flex-col h-full bg-primary text-theme">
      {/* sidebar header */}
      <div className="flex items-center justify-between p-2 border-b border-gray-400/20 relative min-w-0">
        <div
          className={`flex items-center transition-all duration-300 overflow-hidden ${
            IsSidebarOpen ? "opacity-100 w-auto" : "opacity-0 w-0"
          }`}
        >
          <img
            src="/favicon/brandLogo.svg"
            alt="AI Galaxy Logo"
            className="w-10 h-10 rounded-full"
          />
          <h1 className="text-2xl pl-2 font-extrabold whitespace-nowrap">
            AI Galaxy
          </h1>
        </div>

        <button
          type="button"
          title={IsSidebarOpen ? "Close sidebar" : "Open sidebar"}
          className={`p-1 rounded-lg text-theme hover:bg-theme cursor-pointer transition-transform duration-300 ${
            IsSidebarOpen ? "scale-x-[-1]" : ""
          }`}
          onClick={() => setIsSidebarOpen(!IsSidebarOpen)}
        >
          <FiSidebar size={28} />
        </button>
      </div>

      {/* navigation items */}
      <nav className="flex-1 p-2 space-y-2">
        {navigationItems.map((item, index) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-4 px-1 py-2 rounded-xl hover:bg-theme transition-all overflow-hidden duration-300 group ${
                isActive &&
                "bg-gradient-to-r from-purple-600/30 to-blue-600/30 border border-purple-500/50 text-white"
              }`
            }
            style={{ animationDelay: `${index * 0.1}s` }}
            onClick={() => setIsSidebarOpen(false)}
          >
            <span className="text-2xl ">{item.icon}</span>
            {IsSidebarOpen && <div className="font-medium whitespace-nowrap">{item.name}</div>}
            {/* <div
              className={`font-medium transition-all duration-300 whitespace-nowrap overflow-hidden ${
                IsSidebarOpen ? "opacity-100 w-auto ml-2" : "opacity-0 w-0 ml-0"
              }`}
            >
              {item.name}
            </div> */}
          </NavLink>
        ))}
      </nav>

      {/* chat history placeholder */}
      <div className="text-gray-400 items-center justify-center p-2 border-t border-gray-400/20">
        chat history
      </div>

      {/* sidebar footer */}
      <div className="flex text-gray-400 items-center justify-center p-2 border-t border-gray-400/20">
        <FaRegUser className="inline-block mr-1" />
        {IsSidebarOpen && (
          <p className="text-sm">{new Date().getFullYear()} User</p>
        )}
      </div>
    </div>
  );
}
