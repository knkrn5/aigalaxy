import { useNavigate, useParams } from "react-router";
import { IoMdMore } from "react-icons/io";
import { MdOutlineDelete } from "react-icons/md";
import { useDebateTitlesData } from "../../hooks/useDebateTilesData";
import { CustomPortal } from "./Portal";
import { useEffect, useState } from "react";
import { deleteDebate } from "../../api/debateDataInDb";


interface ChatHistoryProps {
  IsSidebarOpen: boolean;
}

export default function DebateHistory({ IsSidebarOpen }: Readonly<ChatHistoryProps>) {
  const navigate = useNavigate();
  const { debateId } = useParams();
  const [pos, setPos] = useState<{ top: number; left: number; bottom: number; right: number; width: number; height: number } | null>(null);
  const [selectedDebateId, setSelectedDebateId] = useState<string | null>(null);

  const { debateTitles } = useDebateTitlesData();

  const handleClick = (e: React.MouseEvent<HTMLDivElement>, debateId: string) => {
    const rect = e.currentTarget.getBoundingClientRect();

    if (selectedDebateId === debateId) {
      // If the same debate is clicked again, toggle the portal off
      setSelectedDebateId(null);
      setPos(null);
      return;
    }

    setSelectedDebateId(debateId);
    setPos({
      ...rect,
      top: rect.bottom + 5,
      left: rect.right - 100,
    });
    console.log(rect);
  };

  useEffect(() => {
    if (!selectedDebateId) return;

    const closeMenu = () => {
      setSelectedDebateId(null);
      setPos(null);
    };

    const handlePointerDown = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;

      if (!target.closest("[data-debate-menu], [data-debate-menu-trigger]")) {
        closeMenu();
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeMenu();
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedDebateId]);

  if (!IsSidebarOpen) return null;

  return (
    <>
      {debateTitles.map((item) => (
        <div
          key={item.debateId}
          className={`group flex items-center justify-between rounded-xl hover-bg-primary  transition-transform duration-300 ${
            debateId === item.debateId && "bg-primary"
          }`}
        >
          <button
            type="button"
            title={item.debateTitle}
            className="flex-1 flex flex-col px-2 py-1 text-left whitespace-nowrap cursor-pointer"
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
          <div
            title="more"
            data-debate-menu-trigger
            className={`relative shrink-0 p-1 rounded-full cursor-pointer group-hover:block hover-bg-secondary ${
              debateId === item.debateId ? "block" : "hidden"
            }`}
            onClick={(e) => handleClick(e, item.debateId)}
          >
            <IoMdMore size={20} />

            {pos && selectedDebateId === item.debateId && (
              <CustomPortal position={pos}>
                <button
                  type="button"
                  title="Delete chat"
                  aria-label={`Delete ${item.debateTitle}`}
                  data-debate-menu
                  className="flex items-center gap-2 rounded-lg border-2 border-red-700 bg-red-500 px-3 py-2 font-Oswald text-sm font-bold tracking-wide text-white uppercase shadow-[3px_3px_0_rgb(127_29_29)] transition-[transform,box-shadow,background-color] duration-150 hover:translate-x-0.5 hover:translate-y-0.5 hover:bg-red-600 hover:shadow-[1px_1px_0_rgb(127_29_29)] focus-visible:translate-x-0.5 focus-visible:translate-y-0.5 focus-visible:bg-red-600 focus-visible:shadow-[1px_1px_0_rgb(127_29_29)] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-red-500"
                  onClick={(e) => {
                    e.stopPropagation();
                    console.log("Delete debate with ID:", item.debateId);
                    deleteDebate(item.debateId);
                    setSelectedDebateId(null);
                    setPos(null);
                  }}
                >
                  <MdOutlineDelete size={18} aria-hidden="true" />
                  Delete
                </button>
              </CustomPortal>
            )}
          </div>

          {/* <button
            type="button"
            className="absolute left-full z-10 top-0 bg-red-500 rounded-md px-2 py-1 text-sm hover:bg-red-600 text-white"
            onClick={() => {
              console.log("Delete debate with ID:", item.debateId);
            }}
          >
            delete
          </button> */}
        </div>
      ))}
    </>
  );
}
