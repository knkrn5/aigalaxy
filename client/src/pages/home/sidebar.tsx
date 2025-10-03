import { NavLink, useNavigate } from "react-router";
import { FaUserCircle, FaRobot } from "react-icons/fa";
import { IoSettings, IoLibraryOutline } from "react-icons/io5";
import { TbLayoutSidebarLeftExpandFilled } from "react-icons/tb";
import { useEffect, useRef, useState, useMemo } from "react";
import { getAllChatKeys } from "../../utils/indexedDb";

export default function Sidebar({
  IsSidebarOpen,
  setIsSidebarOpen,
}: Readonly<{
  IsSidebarOpen: boolean;
  setIsSidebarOpen: (value: boolean) => void;
}>) {
  const [isUpgradeHover, setIsUpgradeHover] = useState(false);

  const sideBarRef = useRef<HTMLDivElement>(null);
  const sideBarHeaderRef = useRef<HTMLDivElement>(null);

  const navigate = useNavigate();

  // sideBarRef.current.onclick = (e) => {
  //   e.stopPropagation();
  //   if (
  //     !IsSidebarOpen &&
  //     !sideBarHeaderRef.current?.contains(e.target as Node)
  //   ) {
  //     setIsSidebarOpen(true);
  //   }
  // };

  // sideBarRef.current?.addEventListener("click", (e) => {
  //   e.stopPropagation();
  //   if (
  //     !IsSidebarOpen &&
  //     !sideBarHeaderRef.current?.contains(e.target as Node)
  //   ) {
  //     setIsSidebarOpen(true);
  //   }
  // });

  const navigationItems = [
    {
      name: "New Chat",
      path: "/",
      icon: FaRobot,
    },
    {
      name: "About Us",
      path: "/about-us",
      icon: FaUserCircle,
    },
    {
      name: "AI Debate",
      path: "/ai-debate/399fzzha",
      icon: IoLibraryOutline,
    },
    {
      name: "Settings",
      path: "/settings",
      icon: IoSettings,
    },
  ];

  const allItems = useMemo(() => [] as string[], []);

  useEffect(() => {
    getAllChatKeys().then((keys) => {
      keys.forEach((key) => {
        allItems.push(key);
      });
    });
  }, [allItems]);

  // getAllChatKeys().then((keys) => {
  //   keys.forEach((key) => {
  //     allItems.push(key);
  //   });
  // });

  // console.log(allItems.length);

  return (
    <div
      // role="button"
      // tabIndex={0}
      className={`flex flex-col h-full text-primary ${
        IsSidebarOpen ? "bg-secondary" : "bg-primary cursor-ew-resize"
      } border-r-2 border-primary `}
      onClick={(e) => {
        e.stopPropagation();
        if (
          !IsSidebarOpen &&
          !sideBarHeaderRef.current?.contains(e.target as Node)
        ) {
          setIsSidebarOpen(true);
        }
      }}
    >
      {/* sidebar header */}
      <div
        className="flex items-center justify-between px-2 py-1 border-b border-primary "
        // ref={sideBarHeaderRef}
      >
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
          <h1 className="text-2xl pl-2 font-extrabold  font-Archivo-Black whitespace-nowrap">
            AI Galaxy
          </h1>
        </div>

        <button
          type="button"
          title={IsSidebarOpen ? "Close sidebar" : "Open sidebar"}
          className={`p-1 text-primary rounded-lg hover-bg-primary border-b border-secondary shadow-md shadow-black transition-transform duration-300 cursor-ew-resize  `}
          onClick={() => setIsSidebarOpen(!IsSidebarOpen)}
        >
          <TbLayoutSidebarLeftExpandFilled
            size={24}
            className={`${IsSidebarOpen ? "scale-x-[-1]" : ""}`}
          />
        </button>
      </div>

      {/* navigation items */}
      <nav className="p-1 flex-shrink-0" ref={sideBarHeaderRef}>
        {navigationItems.map((item, index) => (
          <NavLink
            key={item.path}
            to={item.path}
            title={item.name}
            className={({ isActive }) =>
              `flex items-center gap-4 px-1 py-2 hover-bg-primary border-b border-primary rounded-xl overflow-hidden transition-all duration-300 ${
                isActive && "bg-neutral-300 dark:bg-neutral-700"
              }`
            }
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <span className="p-0.5 rounded-lg border-b border-primary shadow-md shadow-black flex-shrink-0">
              <item.icon size={24} className="" />{" "}
            </span>
            <div
              className={`font-serif font-bold whitespace-nowrap transition-opacity duration-300 ${
                IsSidebarOpen ? "opacity-100" : "opacity-0"
              }`}
            >
              {item.name}
            </div>
          </NavLink>
        ))}
      </nav>

      {/* Other sidebar middle Contents*/}
      <div
        className={`flex-1 overflow-y-auto ${
          IsSidebarOpen ? "opacity-100" : "opacity-0"
        }`}
      >
        {/* Debate Chat History */}
        {IsSidebarOpen &&
          allItems.map((item, index) => (
            <button
              type="button"
              key={index}
              className="flex flex-col w-full text-left px-2 py-2 rounded-lg border-b hover-bg-primary cursor-pointer transition-all duration-300 "
              onClick={() => {
                navigate(`/ai-debate/${item}`);
              }}
            >
              {item}
            </button>
          ))}
      </div>

      {/* sidebar footer */}
      <div className="flex text-primary justify-center p-1 border-t border-primary flex-shrink-0">
        <div
          className={`flex items-center gap-2 w-full px-2 py-2 rounded-2xl transition-all duration-300 cursor-pointer overflow-hidden ${
            isUpgradeHover ? "" : "hover-bg-primary"
          }`}
        >
          <FaUserCircle size={28} className="mr-1 flex-shrink-0" />
          <div
            className={`flex items-center justify-between w-full transition-opacity duration-300 ${
              IsSidebarOpen ? "opacity-100" : "opacity-0"
            }`}
          >
            <div className="whitespace-nowrap">
              <p className="text-sm font-extrabold">Guest</p>
              <p className="text-xs font-Oswald text-gray-500"> Free Trial</p>
            </div>
            <button
              type="button"
              className={`px-1 text-sm text-blue-500 font-bold border-2 border-blue-400 dark:border-blue-950 rounded-2xl cursor-pointer transition-colors hover:bg-blue-600 hover:text-white`}
              onMouseEnter={() => setIsUpgradeHover(true)}
              onMouseLeave={() => setIsUpgradeHover(false)}
              onClick={() => {
                alert("Upgrade feature coming soon!");
              }}
            >
              Upgrade
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
