import { FiSidebar } from "react-icons/fi";
import { NavLink } from "react-router";
import { FaRegUser, FaUserCircle, FaRobot } from "react-icons/fa";
import { IoSettings, IoLibraryOutline } from "react-icons/io5";

export default function Sidebar({
  IsSidebarOpen,
  setIsSidebarOpen,
}: Readonly<{
  IsSidebarOpen: boolean;
  setIsSidebarOpen: (value: boolean) => void;
}>) {
  const navigationItems = [
    {
      name: "AI Chat",
      path: "/ai-debate",
      icon: FaRobot,
    },
    {
      name: "About Us",
      path: "/about-us",
      icon: FaUserCircle,
    },
    {
      name: "Gallery",
      path: "/gallery",
      icon: IoLibraryOutline,
    },
    {
      name: "Settings",
      path: "/settings",
      icon: IoSettings,
    },
  ];

  return (
    <div className="flex flex-col h-full bg-primary text-primary border-r border-primary">
      {/* sidebar header */}
      <div className="flex items-center justify-between px-2 py-1 border-b border-gray-400/20 relative min-w-0">
        <div
          className={`flex items-center transition-all duration-300 overflow-hidden ${
            IsSidebarOpen ? "opacity-100 w-auto" : "opacity-0 w-0"
          }`}
        >
          <img
            src="/favicon/brandLogo.svg"
            alt="AI Galaxy Logo"
            className="w-8 h-8 rounded-full"
          />
          <h1 className="text-2xl pl-2 font-extrabold whitespace-nowrap">
            AI Galaxy
          </h1>
        </div>

        <button
          type="button"
          title={IsSidebarOpen ? "Close sidebar" : "Open sidebar"}
          className={`p-1 rounded-lg text-theme hover-bg-primary cursor-pointer transition-transform duration-300 ${
            IsSidebarOpen ? "scale-x-[-1]" : ""
          }`}
          onClick={() => setIsSidebarOpen(!IsSidebarOpen)}
        >
          <FiSidebar size={28} />
        </button>
      </div>

      {/* navigation items */}
      <nav className="flex-1 p-2">
        {navigationItems.map((item, index) => (
          <NavLink
            key={item.path}
            to={item.path}
            title={item.name}
            className={({ isActive }) =>
              `flex items-center gap-4 px-1 py-2 hover-bg-primary border-b border-primary rounded-xl transition-all overflow-hidden duration-300 group ${
                isActive &&
                "bg-gradient-to-r from-purple-600/30 to-blue-600/30 border border-purple-500/50 text-white"
              }`
            }
            style={{ animationDelay: `${index * 0.1}s` }}
            onClick={() => setIsSidebarOpen(false)}
          >
            <span className="p-0.5 rounded-lg border-b border-primary shadow-md shadow-black">
              <item.icon size={24} className=" " />{" "}
            </span>
            {IsSidebarOpen && (
              <div className="font-medium whitespace-nowrap">{item.name}</div>
            )}
          </NavLink>
        ))}
      </nav>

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
