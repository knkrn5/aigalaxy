import { NavLink } from "react-router";
import { FaUserCircle } from "react-icons/fa";
import { IoSettings } from "react-icons/io5";
import { IoMdChatboxes } from "react-icons/io";
import { MdContactSupport } from "react-icons/md";

// interface SidebarNavigationProps {
//   IsSidebarOpen: boolean;
// }

export default function AdminSidebarNavigation() {
    const navigationItems = [
        {
            name: "New Debate",
            path: "/",
            icon: IoMdChatboxes,
        },
        {
            name: "Users",
            path: "/admin/users",
            icon: FaUserCircle,
        },
    ];

    return (
        <nav className="p-1 mb-5 shrink-0 ">
            {navigationItems.map((item, index) => (
                <NavLink
                    onClick={(e) => e.stopPropagation()}
                    onKeyDown={(e) => e.stopPropagation()}
                    key={item.path}
                    to={item.path}
                    title={item.name}
                    className={({ isActive }) =>
                        `flex items-center gap-4 px-1 py-2 hover-bg-primary border-b border-primary rounded-xl overflow-hidden transition-transform duration-300 ${isActive && "bg-tertiary"
                        }`
                    }
                    style={{ animationDelay: `${index * 0.1}s` }}
                >
                    <item.icon size={24} />
                    <div
                        className={`font-serif font-bold whitespace-nowrap transition-opacity duration-300 `}
                    >
                        {item.name}
                    </div>
                </NavLink>
            ))}
        </nav>
    );
}
