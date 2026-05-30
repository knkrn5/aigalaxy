import type { IconType } from 'react-icons/lib';

export type ButtonsListType = {
  icon: IconType;
  label: string;
  onClick: () => void;
  hidden: boolean;
}

export function ButtonsList({ dropdownButtons }: { dropdownButtons: ButtonsListType[] }) {
  return (
    <div>
      {dropdownButtons.map((button, index) => (
        <button
          key={index}
          // disabled={button.hidden}
          className={`init-button w-full flex items-center p-2 gap-2 border-b border-primary hover-bg-secondary ${button.hidden ? 'hidden' : ''}`}
          onClick={button.onClick}
        >
          <span className="p-0.5 rounded-lg border-b border-primary shadow-md shadow-black">
            <button.icon size={20} />
          </span>
          {button.label}
        </button>
      ))}
    </div>
  )
}
