import { FiSidebar } from "react-icons/fi";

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
    <header className="relative bg-slate-900 backdrop-blur-xl border-b border-purple-500/20">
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
            <button
              className="p-2 text-gray-400 hover:text-white transition-colors rounded-lg hover:bg-purple-600/20"
              title="Toggle theme"
              aria-label="Toggle light/dark theme"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707"
                />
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
  );
}
