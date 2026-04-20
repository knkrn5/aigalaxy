import { useNavigate, useParams } from "react-router";
import { IoMdMore } from "react-icons/io";
import { useDebateTitlesData } from "../../hooks/useDebateTilesData";

interface ChatHistoryProps {
  IsSidebarOpen: boolean;
}

export default function DebateHistory({ IsSidebarOpen }: Readonly<ChatHistoryProps>) {
  const navigate = useNavigate();
  const { debateId } = useParams();

  const { debateTitles } = useDebateTitlesData();

  if (!IsSidebarOpen) return null;

  return (
    <>
      {debateTitles.map((item) => (
        <div
          key={item.debateId}
          className={`group flex items-center justify-between rounded-xl hover-bg-primary transition-transform duration-300 ${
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
          <button
            type="button"
            title="more"
            className={`shrink-0 p-1 rounded-full cursor-pointer group-hover:block hover-bg-secondary ${
              debateId === item.debateId ? "block" : "hidden"
            }`}
          >
            <IoMdMore size={20} />
          </button>
        </div>
      ))}
    </>
  );
}
