import type { IconType } from 'react-icons/lib';

export type ButtonsListType = {
  icon: IconType;
  label: string;
  onClick: () => void;
  allowed: boolean;
}

export function ButtonsList({ dropdownButtons }: { dropdownButtons: ButtonsListType[] }) {
  return (
    <div>
      {dropdownButtons.map((button, index) => (
        !button.allowed && (
          <button
            key={index}
            className="init-button w-full flex items-center p-2 gap-2 border-b border-primary hover-bg-secondary"
            onClick={(e) => {
              e.stopPropagation();
              button.onClick();
            }}
          >
            <span className="p-0.5 rounded-lg border-b border-primary shadow-md shadow-black">
              <button.icon size={20} />
            </span>
            {button.label}
          </button>
        )
      ))}
    </div>
  )
}
