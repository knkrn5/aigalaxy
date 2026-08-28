import { useNavigate, useParams } from "react-router";
import { IoMdMore } from "react-icons/io";
import { useDebateTitlesData } from "../../hooks/useDebateTilesData";
import { CustomPortal } from "./Portal";
import { useState } from "react";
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
                  className="absolute left-full z-10 top-0 bg-red-500 rounded-md px-2 py-1 text-sm hover:bg-red-600 text-white"
                  onClick={(e) => {
                    e.stopPropagation();
                    console.log("Delete debate with ID:", item.debateId);
                    deleteDebate(item.debateId);
                    setSelectedDebateId(null);
                    setPos(null);
                  }}
                >
                  delete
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
