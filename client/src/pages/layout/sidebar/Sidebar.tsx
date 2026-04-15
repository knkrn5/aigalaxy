import { useEffect, useRef, useState } from "react";
import SidebarHeader from "./SidebarHeader";
import SidebarNavigation from "./SidebarNavigation";
import DebateHistory from "./DebateHistory";
import SidebarFooter from "./SidebarFooter";
import { getDebateTitle } from "../../../utils/saveDebateInDb";
import { useDebateTitlesData } from "../../../hooks/useDebateTilesData";

export default function Sidebar({
  IsSidebarOpen,
  setIsSidebarOpen,
}: Readonly<{
  IsSidebarOpen: boolean;
  setIsSidebarOpen: (value: boolean) => void;
}>) {
  // const [allItems, setAllItems] = useState<
  //   Array<{ debateId: string; debateTitle: string }>
  // >([]);
  const sideBarHeaderRef = useRef<HTMLDivElement>(null);
  const { debateTitles } = useDebateTitlesData();

  // useEffect(() => {
  //   getDebateTitle().then((values) => {
  //     console.log("do forget to remove this filter logic");
  //     const filteredValues = values.filter((item => item.debateTitle && typeof item.debateTitle === "string" && item.debateTitle.trim() !== ""));
  //     setAllItems(filteredValues);
  //   });
  // }, []);

  const handleSidebarClick = (e: React.MouseEvent<HTMLDivElement>) => {
    e.stopPropagation();
    if (
      !IsSidebarOpen &&
      !sideBarHeaderRef.current?.contains(e.target as Node)
    ) {
      setIsSidebarOpen(true);
    }
  };

  const handleSidebarKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      e.stopPropagation();
      if (
        !IsSidebarOpen &&
        !sideBarHeaderRef.current?.contains(e.target as Node)
      ) {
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
      <div ref={sideBarHeaderRef}>
        <SidebarHeader
          IsSidebarOpen={IsSidebarOpen}
          setIsSidebarOpen={setIsSidebarOpen}
        />
      </div>

      {/* navigation items */}
      <div ref={sideBarHeaderRef}>
        <SidebarNavigation IsSidebarOpen={IsSidebarOpen} />
      </div>

      {/* Other sidebar middle Contents*/}
      <section
        className={`flex-1 px-1 overflow-y-auto ${IsSidebarOpen ? "opacity-100" : "opacity-0"
          }`}
      >
        {/*Debate History */}
        <DebateHistory IsSidebarOpen={IsSidebarOpen} allItems={debateTitles} />
      </section>

      {/* sidebar footer */}
      <SidebarFooter IsSidebarOpen={IsSidebarOpen} />
    </div>
  );
}
