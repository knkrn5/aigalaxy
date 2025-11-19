import { TbLayoutSidebarLeftExpandFilled } from "react-icons/tb";

interface SidebarHeaderProps {
  IsSidebarOpen: boolean;
  setIsSidebarOpen: (value: boolean) => void;
}

export default function SidebarHeader({
  IsSidebarOpen,
  setIsSidebarOpen,
}: Readonly<SidebarHeaderProps>) {
  return (
    <div className="flex items-center justify-between px-2 py-1 border-b border-primary">
      <div
        className={`flex items-center transition-all duration-300 overflow-hidden ${
          IsSidebarOpen ? "opacity-100 w-auto" : "opacity-0 w-0"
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
          className="w-7 h-7 rounded-full hidden dark:block"
        />

        <h1 className="text-2xl pl-2 font-extrabold font-Archivo-Black whitespace-nowrap">
          AI Debate
        </h1>
      </div>

      <button
        type="button"
        title={IsSidebarOpen ? "Close sidebar" : "Open sidebar"}
        className="p-1 text-primary rounded-lg hover-bg-primary border-b border-secondary shadow-md shadow-black transition-transform duration-300 cursor-ew-resize"
        onClick={() => setIsSidebarOpen(!IsSidebarOpen)}
      >
        <TbLayoutSidebarLeftExpandFilled
          size={24}
          className={`${IsSidebarOpen ? "scale-x-[-1]" : ""}`}
        />
      </button>
    </div>
  );
}

