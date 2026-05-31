import ThemeToggle from "../themeToogle";
import { TbLayoutSidebarLeftExpandFilled } from "react-icons/tb";
import { LuGhost } from "react-icons/lu";
import { FaGhost } from "react-icons/fa6";
import { useState } from "react";
import { Link } from "react-router";
import PopupBox from "../ui/popups/popupBox";
import { useAppDispatch } from "../../stores/storeHook";
import { setPopupMsg } from "../../stores/slices/popupSlice";



export default function Header({
  IsSidebarOpen,
  toggleSidebar,
  isSmallScreen,
  isUserAuthenticated
}: Readonly<{
  IsSidebarOpen: boolean;
  toggleSidebar: () => void;
  isSmallScreen: boolean;
  isUserAuthenticated: boolean | null;
}>) {
  const [IsPrivateModeEnable, setIsPrivateModeEnable] = useState<boolean>(false);

  const dispatch = useAppDispatch();

  return (
    <header className="relative bg-primary backdrop-blur-xl border-b-2 border-primary">
      <PopupBox
        popupStyle="max-w-10"
        header="Information"
        PopupIcon={FaGhost}
        // footer="aigalaxy.tech"
        onClose={() => console.log("popup closed")}
      // button1={{ label: "cancel", action: () => console.log("1clicked") }}
      // button2={{ label: "login", action: () => console.log("2clicked"), style: "bg-green-600 hover:bg-green-800" }}
      />


      <div className="px-2 py-1">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            {/* Mobile menu button */}
            {isSmallScreen && !IsSidebarOpen && (
              <button
                type="button"
                onClick={toggleSidebar}
                className={` p-0.5 text-primary rounded-lg border-b border-primary hover-bg-primary shadow-md shadow-black cursor-ew-resize `}
                title="Toggle sidebar menu"
                aria-label="Toggle sidebar menu"
              >
                <TbLayoutSidebarLeftExpandFilled size={28} />
              </button>
            )}

            {/* PRivate Button */}
            <button
              type="button"
              title="Private Mode"
              className="p-0.5 text-primary rounded-lg bg-tertiary border-b border-secondary shadow shadow-black hover-bg-secondary hover:scale-105 cursor-pointer"
              onClick={() => {
                setIsPrivateModeEnable(!IsPrivateModeEnable);
                dispatch(setPopupMsg("Private mode is under development!"));
              }}
            >
              {IsPrivateModeEnable ? <FaGhost size={28} className="p-1" /> : <LuGhost size={28} className="p-1" />}
            </button>
          </div>

          {/* Header actions */}
          <div className="flex items-center gap-4">
            <ThemeToggle />
            {isUserAuthenticated === null ?
              <div className="h-8 w-15 px-4 py-1 rounded-xl border-b border-primary text-primary shadow-md shadow-black  animate-shimmer " />
              : isUserAuthenticated === false &&
              (
                <Link
                  to="/register"
                  type="button"
                  className="px-4 py-1 font-Oswald rounded-xl bg-tertiary border-b border-secondary text-primary hover-bg-secondary hover:scale-105 shadow-md shadow-black transition-transform cursor-pointer"
                  title="Login to your account"
                >
                  Sign Up
                </Link>)}
          </div>
        </div>
      </div>
    </header>
  );
}
