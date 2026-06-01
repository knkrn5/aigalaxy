import { useAppSelector } from "../../stores/storeHook";
import { SideBarFooterMenu } from "./SideBarFooterMenu";
import { useState } from "react";
import ProfileIconComp from "../userProfileComponents/ProfileIconComp";


interface SidebarFooterProps {
  IsSidebarOpen: boolean;
  isUserAuthenticated: boolean | null;
  userRole: string;
}

export default function SidebarFooter({ IsSidebarOpen, isUserAuthenticated, userRole }: Readonly<SidebarFooterProps>) {
  const [isSidebarFooterMenuOpen, setisSidebarFooterMenuOpen] = useState<boolean>(false);
  const user = useAppSelector((state) => state.user);

  return (
    <div className=" relative flex text-primary justify-center p-1 border-t border-primary shrink-0">
      <button
        className={`flex items-center gap-2 w-full px-2 py-2 rounded-2xl transition-transform duration-300 overflow-hidden  ${isUserAuthenticated ? "cursor-pointer  hover-bg-primary" : ""}`}
        disabled={!isUserAuthenticated}
        onKeyDown={(e) => e.stopPropagation()}
        onClick={(e) => {
          e.stopPropagation();
          setisSidebarFooterMenuOpen((prev) => !prev);
        }}
      >
        {/* user profile icon */}
        <ProfileIconComp text={user.firstName} UserIconStyle="h-8 w-8" textIconStyle="h-8 w-8 p-2" />

        <div
          className={`flex items-center justify-between w-full transition-opacity duration-300 ${IsSidebarOpen ? "opacity-100" : "opacity-0"
            }`}
        >
          <div className="whitespace-nowrap">
            <p className="text-sm font-extrabold">{user.firstName || "Guest"}</p>
            <p className="text-xs font-Oswald text-gray-500">{user.email || "No email"}</p>
          </div>
          <span className="px-1 text-sm font-bold border-2 border-blue-400 dark:border-blue-950 rounded-2xl bg-blue-500 text-white">
            V0.1
          </span>
        </div>
      </button>
      {isSidebarFooterMenuOpen && isUserAuthenticated && <SideBarFooterMenu userRole={userRole} setisSidebarFooterMenuOpen={setisSidebarFooterMenuOpen} />}
    </div>
  );
}
