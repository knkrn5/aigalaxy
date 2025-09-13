import { useEffect, useState } from "react";
import { Outlet } from "react-router";
import "./homeLayout.css";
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
      className={`home-layout grid ${
        IsSidebarOpen ? "md:grid-cols-[250px_1fr]" : "md:grid-cols-[55px_1fr]"
      } transition-all duration-500   h-screen bg-indigo-50 dark:bg-neutral-800`}
    >
      {/* sidebar */}
      <aside
        className={`aside bg-gray-500 text-black h-screen overflow-y-auto ${
          isSmallScreen &&
          `fixed h-full top-0  max-md:w-70  z-10 transform ${
            IsSidebarOpen ? "translate-x-0 " : "-translate-x-full "
          } duration-500 `
        }  `}
      >
        <Sidebar
          IsSidebarOpen={IsSidebarOpen}
          setIsSidebarOpen={setIsSidebarOpen}
        />
      </aside>

      {/* Main content area with header, content */}
      <div className="grid grid-rows-[auto_1fr_auto] h-full  ">
        <div className=" bg-blue-500 text-white">
          <Header
            toggleSidebar={toggleSidebar}
            IsSidebarOpen={IsSidebarOpen}
            isSmallScreen={isSmallScreen}
          />
        </div>
        {/* Main Content */}
        <div className=" h-screen mx-auto  overflow-y-auto">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
