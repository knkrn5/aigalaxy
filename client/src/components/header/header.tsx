import ThemeToggle from "../themeToogle";
import { HiMiniAdjustmentsHorizontal } from "react-icons/hi2";
import { TbLayoutSidebarLeftExpandFilled } from "react-icons/tb";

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
    <header className="relative bg-primary backdrop-blur-xl border-b-2 border-primary">
      <div className="px-2 py-1">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            {/* Mobile menu button */}
            {isSmallScreen && !IsSidebarOpen && (
              <button
                type="button"
                onClick={toggleSidebar}
                className={` p-0.5 text-primary rounded-lg border-b border-primary hover-bg-primary shadow-md shadow-black cursor-ew-resize `}
                title="Toggle sidebar menu"
                aria-label="Toggle sidebar menu"
              >
                <TbLayoutSidebarLeftExpandFilled size={28} />
              </button>
            )}

            {/* Customization */}
            <button
              type="button"
              title="Customize your Preferences"
              className="p-0.5 text-primary rounded-lg bg-tertiary border-b border-secondary shadow shadow-black hover-bg-secondary hover:scale-105 cursor-pointer"
              onClick={() => {
                alert("Preference Customization coming soon");
              }}
            >
              <HiMiniAdjustmentsHorizontal size={28} className="p-1" />
            </button>
          </div>

          {/* Header actions */}
          <div className="flex items-center gap-4">
            <ThemeToggle />
            <button
              type="button"
              className="px-4 py-1 font-Oswald rounded-xl bg-tertiary border-b border-secondary text-primary hover-bg-secondary hover:scale-105 shadow-md shadow-black transition-transform cursor-pointer"
              title="Login to your account"
              onClick={() => {
                // Handle login action
                alert("coming soon");
              }}
            >
              Sign Up
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
