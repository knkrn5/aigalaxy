import ThemeToggle from "../themeToogle";
import { TbLayoutSidebarLeftExpandFilled } from "react-icons/tb";
import { LuGhost } from "react-icons/lu";
import { FaGhost } from "react-icons/fa6";
import { useState } from "react";

import {
  setMaxRounds,
  setProDebaterModel,
  setConDebaterModel,
} from "../../stores/slices/debateSlice";

import { useAppDispatch, useAppSelector } from "../../stores/hook";

export default function Header({
  IsSidebarOpen,
  toggleSidebar,
  isSmallScreen,
}: Readonly<{
  IsSidebarOpen: boolean;
  toggleSidebar: () => void;
  isSmallScreen: boolean;
}>) {
  const [IsPrivateModeEnable, setIsPrivateModeEnable] =
    useState<boolean>(false);

  const maxRounds = useAppSelector((state) => state.debate.maxRounds);
  const pro = useAppSelector((state) => state.debate.proDebaterModel);
  const con = useAppSelector((state) => state.debate.conDebaterModel);

  const dispatch = useAppDispatch();

  // dispatch(increment());
  // dispatch(decrement());
  // dispatch(incrementByAmount(5));

  console.log("state value", maxRounds, pro, con);

  return (
    <header className="relative bg-primary backdrop-blur-xl border-b-2 border-primary">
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

            {/* Customization */}
            <button
              type="button"
              title="Private Mode"
              className="p-0.5 text-primary rounded-lg bg-tertiary border-b border-secondary shadow shadow-black hover-bg-secondary hover:scale-105 cursor-pointer"
              onClick={() => {
                setIsPrivateModeEnable(!IsPrivateModeEnable);
                dispatch(setMaxRounds(2));
              }}
            >
              {IsPrivateModeEnable ? (
                <FaGhost size={28} className="p-1" />
              ) : (
                <LuGhost size={28} className="p-1" />
              )}
            </button>
          </div>

          {/* Header actions */}
          <div className="flex items-center gap-4">
            <ThemeToggle />
            <button
              type="button"
              className="px-4 py-1 font-Oswald rounded-xl bg-tertiary border-b border-secondary text-primary hover-bg-secondary hover:scale-105 shadow-md shadow-black transition-transform cursor-pointer"
              title="Login to your account"
              onClick={() => {
                // Handle login action
                alert("coming soon");
              }}
            >
              Sign Up
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
