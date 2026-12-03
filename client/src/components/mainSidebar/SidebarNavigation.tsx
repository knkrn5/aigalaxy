import { NavLink } from "react-router";
import { FaUserCircle } from "react-icons/fa";
import { IoSettings } from "react-icons/io5";
import { IoMdChatboxes } from "react-icons/io";
import { MdContactSupport } from "react-icons/md";
import { useAppSelector } from "../../stores/storeHook";

interface SidebarNavigationProps {
  IsSidebarOpen: boolean;
}

const navigationItems = [
  {
    name: "New Debate",
    path: "/",
    icon: IoMdChatboxes,
    hide: false,
  },
  {
    name: "About Us",
    path: "/about-us",
    icon: FaUserCircle,
    hide: true,
  },
  {
    name: "Pricing",
    path: "/upgrade",
    icon: FaUserCircle,
    hide: true,
  },

  {
    name: "Contact Us",
    path: "/contact-us",
    icon: MdContactSupport,
    hide: false,
  },
];



export default function SidebarNavigation({ IsSidebarOpen }: Readonly<SidebarNavigationProps>) {

  const { authType } = useAppSelector((state) => state.user);

  return (
    <nav className="p-1 mb-5 shrink-0">
      {navigationItems.map((item, index) => (
        <NavLink
          onClick={(e) => e.stopPropagation()}
          onKeyDown={(e) => e.stopPropagation()}
          key={item.path}
          to={item.path}
          title={item.name}
          className={({ isActive }) =>
            `flex items-center gap-4 px-1 py-2 hover-bg-primary border-b border-primary rounded-xl overflow-hidden transition-transform duration-300 ${isActive && "bg-tertiary"
            } ${item.hide && authType === "auth" ? "hidden" : ""}`
          }
          style={{ animationDelay: `${index * 0.1}s` }}
        >
          <span className="p-0.5 rounded-lg border-b border-primary shadow-md shadow-black shrink-0">
            <item.icon size={24} />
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
  );
}
