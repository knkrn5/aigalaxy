import { useEffect, useState } from "react";
import { Outlet } from "react-router";
import Header from "../../components/header/header";
import Sidebar from "./sidebar";
import { RiSidebarFoldFill } from "react-icons/ri";
import AiDebatePage from "../aiDebate/AiDebatePage";

export default function HomeLayout() {
  const [IsSidebarOpen, setIsSidebarOpen] = useState<boolean>(false);
  const [isSmallScreen, setIsSmallScreen] = useState(window.innerWidth < 768);
  const [IsCustomizationOpen, setIsCustomizationOpen] =
    useState<boolean>(false);

  const toggleSidebar = () => {
    setIsSidebarOpen(!IsSidebarOpen);
  };

  useEffect(() => {
    function handleResize() {
      setIsSmallScreen(window.innerWidth < 768);
      setIsSidebarOpen(false);
    }

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div
      className={`grid grid-cols-1 ${
        IsSidebarOpen ? "md:grid-cols-[245px_1fr]" : "md:grid-cols-[50px_1fr]"
      } transition-all duration-300 `}
    >
      {/* left-sidebar */}
      <aside
        className={`h-dvh ${
          isSmallScreen &&
          `fixed top-0  max-md:w-70  z-10 ${
            IsSidebarOpen ? "translate-x-0 " : "-translate-x-full "
          }`
        } transition-transform duration-300 ease-in-out`}
      >
        <Sidebar
          IsSidebarOpen={IsSidebarOpen}
          setIsSidebarOpen={setIsSidebarOpen}
        />
      </aside>

      {/* Main content area with header, content, footer */}
      <div className="border-5 border-blue-600 relative grid-1 grid grid-rows-[auto_1fr_auto] h-dvh">
        <div>
          <Header
            toggleSidebar={toggleSidebar}
            IsSidebarOpen={IsSidebarOpen}
            isSmallScreen={isSmallScreen}
          />
        </div>

        {/* Middle Content */}
        <div className="bg-primary overflow-y-auto overflow-hidden">
          <Outlet />
        </div>

        {/* Footer */}
        <footer className="bg-primary text-primary">
          <div className="mx-auto text-xs text-center font-mono ">
            {
              <p>
                &copy; {new Date().getFullYear()} AI Galaxy. All rights
                reserved.
              </p>
            }
          </div>
        </footer>
      </div>

      {/* Customization right-Sidebar */}
      <div
        className={`fixed bg-secondary ${
          !IsCustomizationOpen ? "w-0" : "w-60"
        } h-[calc(100vh-42px)] z-10 bottom-0 right-0 border-l-2 border-primary transition-[width]  duration-300 `}
      >
        {/* Customization Menu Button */}
        <button
          type="button"
          onClick={() => setIsCustomizationOpen(!IsCustomizationOpen)}
          className={`absolute right-full top-0 z-20 p-0.5 text-primary bg-secondary rounded-l-md border-l-2 border-b-2 border-primary hover-bg-primary cursor-ew-resize `}
          title="Toggle sidebar menu"
          aria-label="Toggle sidebar menu"
        >
          <RiSidebarFoldFill
            strokeWidth={0.3}
            size={28}
            className={`p-0.5  ${IsCustomizationOpen ? "rotate-180" : ""}`}
          />
        </button>

        {/* Customization right-sidebar Header */}
        <div className="text-primary font-Bitcount-Grid-Double font-bold text-lg text-center px-2 py-1 border-b border-primary">
          Customization
        </div>
      </div>
    </div>
  );
}
