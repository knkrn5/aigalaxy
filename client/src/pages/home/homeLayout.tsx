import { useEffect, useState } from "react";
import { Outlet } from "react-router";
import Header from "../../components/header/header";
import Sidebar from "./sidebar";

export default function HomeLayout() {
  const [IsSidebarOpen, setIsSidebarOpen] = useState<boolean>(false);
  const [isSmallScreen, setIsSmallScreen] = useState(window.innerWidth < 768);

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
        IsSidebarOpen ? "md:grid-cols-[250px_1fr]" : "md:grid-cols-[55px_1fr]"
      } bg-theme transition-all duration-300`}
    >
      {/* sidebar */}
      <aside
        className={` bg-gray-500 text-black  ${
          isSmallScreen &&
          `fixed h-full top-0  max-md:w-70  z-10 ${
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
      <div className="grid grid-rows-[auto_1fr_auto] w-full min-w-0">
        <div className=" bg-blue-500 text-white">
          <Header
            toggleSidebar={toggleSidebar}
            IsSidebarOpen={IsSidebarOpen}
            isSmallScreen={isSmallScreen}
          />
        </div>
        {/* Middle Content */}
        <div className=" bg-blue-500 h-[calc(100vh-65px)] overflow-y-auto">
          <Outlet />
        </div>

        {/* Footer */}
        <footer className="bg-theme text-theme">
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
    </div>
  );
}
