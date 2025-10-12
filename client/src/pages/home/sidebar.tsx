import { NavLink, useNavigate, useParams } from "react-router";
import { FaUserCircle, FaRobot } from "react-icons/fa";
import { IoSettings, IoLibraryOutline } from "react-icons/io5";
import { TbLayoutSidebarLeftExpandFilled } from "react-icons/tb";
import { useEffect, useRef, useState, useMemo } from "react";
import { getAllChatKeys, getAllChatValues } from "../../utils/indexedDb";

export default function Sidebar({
  IsSidebarOpen,
  setIsSidebarOpen,
}: Readonly<{
  IsSidebarOpen: boolean;
  setIsSidebarOpen: (value: boolean) => void;
}>) {
  const [isUpgradeHover, setIsUpgradeHover] = useState(false);
  const [allItems, setAllItems] = useState<Array<{ chatId: string; debateTitle: string; [key: string]: any }>>([]);
  const sideBarHeaderRef = useRef<HTMLDivElement>(null);

  const navigate = useNavigate();

  const { debateId } = useParams();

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
      name: "Contact Us",
      path: "/contact-us",
      icon: IoLibraryOutline,
    },
    {
      name: "Settings",
      path: "/settings",
      icon: IoSettings,
    },
  ];

  // let allItems = useMemo(() => [] as string[], []);
  // let allItems = [];

  useEffect(() => {
    getAllChatValues().then((values: Array<any>) => {
      // console.log("keys value", values)
      // console.log(keys.map((item) => item));
      // setAllItems([...keys.map((item) => item.chatId)]);
      // setAllItems([...keys.map(({messages}, rest) => rest)]);
      setAllItems([...values.map(({ messages, ...rest }) => rest)]); // eslint-disable-line @typescript-eslint/no-unused-vars
    });
  }, [setAllItems]);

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
      <nav className="p-1 mb-5 flex-shrink-0" ref={sideBarHeaderRef}>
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
      <section
        className={`flex-1 px-1 overflow-y-auto ${
          IsSidebarOpen ? "opacity-100" : "opacity-0"
        }`}
      >
        {/*Chat History */}
        {IsSidebarOpen &&
          allItems.map((item, index) => (
            <div
              key={index}
              className={`flex items-center justify-between px-2 py-1 rounded-md hover-bg-primary transition-all duration-300 ${
                debateId === item.chatId && "bg-primary"
              } `}
            >
              <button
                type="button"
                className={`flex-1 flex flex-col text-left whitespace-nowrap cursor-pointer `}
                onClick={() => {
                  navigate(`/ai-debate/${item.chatId}`);
                }}
              >
                {item.debateTitle}
              </button>
              <button className="flex-shrink-0 cursor-pointer" type="button">
                ...
              </button>
            </div>
          ))}
      </section>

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
