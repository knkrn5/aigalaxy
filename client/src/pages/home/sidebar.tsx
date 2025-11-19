import { NavLink, useNavigate, useParams } from "react-router";
import { FaUserCircle } from "react-icons/fa";
import { IoSettings } from "react-icons/io5";
import { TbLayoutSidebarLeftExpandFilled } from "react-icons/tb";
import { useEffect, useRef, useState } from "react";
import { getAllDebates } from "../../utils/indexedDb";
import { IoMdMore, IoMdChatboxes } from "react-icons/io";
import { MdContactSupport } from "react-icons/md";

export default function Sidebar({
  IsSidebarOpen,
  setIsSidebarOpen,
}: Readonly<{
  IsSidebarOpen: boolean;
  setIsSidebarOpen: (value: boolean) => void;
}>) {
  const [isUpgradeHover] = useState(false);
  const [allItems, setAllItems] = useState<
    Array<{ debateId: string; debateTitle: string }>
  >([]);
  const sideBarHeaderRef = useRef<HTMLDivElement>(null);

  const navigate = useNavigate();

  const { debateId } = useParams();

  const navigationItems = [
    {
      name: "New Debate",
      path: "/",
      icon: IoMdChatboxes,
    },
    {
      name: "About Us",
      path: "/about-us",
      icon: FaUserCircle,
    },
    {
      name: "Contact Us",
      path: "/contact-us",
      icon: MdContactSupport,
    },
    {
      name: "Settings",
      path: "/settings",
      icon: IoSettings,
    },
  ];


  useEffect(() => {
    getAllDebates().then((values) => {
      console.log("keys value", values);
      // console.log(keys.map((item) => item));
      // setAllItems([...keys.map((item) => item.chatId)]);
      // setAllItems([...keys.map(({messages}, rest) => rest)]);
      setAllItems(values); // eslint-disable-line @typescript-eslint/no-unused-vars
    });
  }, [setAllItems]);

  return (
    <div
      // role="button"
      // tabIndex={0}
      className={`flex flex-col h-full text-primary ${IsSidebarOpen ? "bg-secondary" : "bg-primary cursor-ew-resize"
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
          className={`flex items-center transition-all duration-300 overflow-hidden ${IsSidebarOpen ? "opacity-100 w-auto" : "opacity-0 w-0"
            }`}
        >
          {/* light favicon */}
          <img
            src="/favicon/brandLogo-w.svg"
            alt="AI Debate"
            className="w-7 h-7 rounded-full dark:hidden"
          />

          {/* dark favicon */}
          <img
            src="/favicon/brandLogo-b.svg"
            alt="AI Debate"
            className="w-7 h-7 rounded-full hidden dark:block "
          />

          <h1 className="text-2xl pl-2 font-extrabold  font-Archivo-Black whitespace-nowrap">
            AI Debate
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
              `flex items-center gap-4 px-1 py-2 hover-bg-primary border-b border-primary rounded-xl overflow-hidden transition-all duration-300 ${isActive && "bg-neutral-300 dark:bg-neutral-700"
              }`
            }
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <span className="p-0.5 rounded-lg border-b border-primary shadow-md shadow-black flex-shrink-0">
              <item.icon size={24} className="" />{" "}
            </span>
            <div
              className={`font-serif font-bold whitespace-nowrap transition-opacity duration-300 ${IsSidebarOpen ? "opacity-100" : "opacity-0"
                }`}
            >
              {item.name}
            </div>
          </NavLink>
        ))}
      </nav>

      {/* Other sidebar middle Contents*/}
      <section
        className={`flex-1 px-1 overflow-y-auto ${IsSidebarOpen ? "opacity-100" : "opacity-0"
          }`}
      >
        {/*Chat History */}
        {IsSidebarOpen &&
          allItems.map((item) => (
            <div
              key={item.debateId}
              className={`group flex items-center justify-between rounded-xl hover-bg-primary transition-all duration-300 ${debateId === item.debateId && "bg-primary"
                } `}
            >
              <button
                type="button"
                title={item.debateTitle}
                className={`flex-1 flex flex-col px-2 py-1 text-left whitespace-nowrap cursor-pointer `}
                onClick={() => {
                  navigate(`/ai-debate/${item.debateId}`);
                }}
              >
                {item.debateTitle.length > 22 ? (
                  <span>{item.debateTitle.slice(0, 22)}...</span>
                ) : (
                  <span>{item.debateTitle}</span>
                )}
              </button>
              <button
                type="button"
                title="more"
                className={`shrink-0 p-1 rounded-full cursor-pointer group-hover:block hover-bg-secondary ${debateId === item.debateId ? "block" : "hidden"}`} >
                <IoMdMore size={20} />
              </button>
            </div>
          ))}
      </section>

      {/* sidebar footer */}
      <div className="flex text-primary justify-center p-1 border-t border-primary flex-shrink-0">
        <div
          className={`flex items-center gap-2 w-full px-2 py-2 rounded-2xl transition-all duration-300 cursor-pointer overflow-hidden ${isUpgradeHover ? "" : "hover-bg-primary"
            }`}
        >
          <FaUserCircle size={28} className="mr-1 flex-shrink-0" />
          <div
            className={`flex items-center justify-between w-full transition-opacity duration-300 ${IsSidebarOpen ? "opacity-100" : "opacity-0"
              }`}
          >
            <div className="whitespace-nowrap">
              <p className="text-sm font-extrabold">Guest</p>
              <p className="text-xs font-Oswald text-gray-500"> Free Trial</p>
            </div>
            {/* <button
              type="button"
              className={`px-1 text-sm text-blue-500 font-bold border-2 border-blue-400 dark:border-blue-950 rounded-2xl cursor-pointer transition-colors hover:bg-blue-600 hover:text-white`}
              onMouseEnter={() => setIsUpgradeHover(true)}
              onMouseLeave={() => setIsUpgradeHover(false)}
              onClick={() => {
                alert("Upgrade feature coming soon!");
              }}
            >
              Upgrade
            </button> */}
            <span className="px-1 text-sm font-bold border-2 border-blue-400 dark:border-blue-950 rounded-2xl bg-blue-500 text-white">
              V0.1
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
