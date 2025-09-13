import { FiSidebar } from "react-icons/fi";
import ThemeToggle from "../themeToogle";

export default function Header({
  IsSidebarOpen,
  toggleSidebar,
  isSmallScreen,
}: Readonly<{
  IsSidebarOpen: boolean;
  toggleSidebar: () => void;
  isSmallScreen: boolean;
}>) {
  return (
    <header className="relative bg-neutral-50 dark:bg-black backdrop-blur-xl border-b border-purple-500/20">
      <div className="p-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            {/* Mobile menu button */}
            {isSmallScreen && !IsSidebarOpen && (
              <button
                onClick={toggleSidebar}
                className={`text-white hover:text-purple-300 transition-colors  `}
                title="Toggle sidebar menu"
                aria-label="Toggle sidebar menu"
              >
                <FiSidebar size={28} />
              </button>
            )}
            {/* Header brandLogo */}
            <img
              src="/favicon/brandLogo.svg"
              alt="AI Galaxy Logo"
              className="w-10 h-10 rounded-full"
            />
          </div>

          {/* Header actions */}
          <div className="flex items-center gap-4">
            <ThemeToggle />
            <button
              type="button"
              className="w-8 h-8 bg-gradient-to-br from-purple-500 to-blue-500 rounded-full flex items-center justify-center text-white font-medium text-sm cursor-pointer hover:scale-105 transition-transform"
              title="Login to your account"
              onClick={() => {
                // Handle login action
                alert("coming soon");
              }}
            >
              Login
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
