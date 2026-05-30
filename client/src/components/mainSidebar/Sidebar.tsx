import { useEffect, useState } from "react";
import SidebarHeader from "./SidebarHeader";
import SidebarNavigation from "./SidebarNavigation";
import DebateHistory from "./DebateHistory";
import SidebarFooter from "./SidebarFooter";
import { getDebateTitle } from "../../api/saveDebateInDb";
import { useDebateTitlesData } from "../../hooks/useDebateTilesData";

export default function Sidebar({
  IsSidebarOpen,
  setIsSidebarOpen,
  isUserAuthenticated,
  userRole
}: Readonly<{
  IsSidebarOpen: boolean;
  setIsSidebarOpen: (value: boolean) => void;
  isUserAuthenticated: boolean | null;
  userRole: string;
}>) {

  const handleSidebarClick = (e: React.MouseEvent<HTMLDivElement>) => {
    e.stopPropagation();
    if (!IsSidebarOpen) {
      setIsSidebarOpen(true);
    }
  };

  const handleSidebarKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      e.stopPropagation();
      if (!IsSidebarOpen) {
        setIsSidebarOpen(true);
      }
    }
  };

  return (
    <div
      className={`flex flex-col h-full text-primary ${IsSidebarOpen ? "bg-secondary" : "bg-primary cursor-ew-resize"
        } border-r-2 border-primary`}
      onClick={IsSidebarOpen ? undefined : handleSidebarClick}
      onKeyDown={IsSidebarOpen ? undefined : handleSidebarKeyDown}
      {...(!IsSidebarOpen && {
        role: "button",
        tabIndex: 0,
        "aria-label": "Click to expand sidebar",
      })}
    >
      {/* sidebar header */}
      <SidebarHeader IsSidebarOpen={IsSidebarOpen} setIsSidebarOpen={setIsSidebarOpen} />

      {/* navigation items */}
      <SidebarNavigation IsSidebarOpen={IsSidebarOpen} />

      {/* sidebar middle Section*/}
      <section className={` relative flex-1 px-1 overflow-y-auto ${IsSidebarOpen ? "opacity-100" : "opacity-0"}`}>
        {/*Debate History */}
        <DebateHistory IsSidebarOpen={IsSidebarOpen} />
      </section>

      {/* sidebar footer */}
      <SidebarFooter IsSidebarOpen={IsSidebarOpen} isUserAuthenticated={isUserAuthenticated} userRole={userRole} />
    </div>
  );
}
