import React from 'react'
import type { IconType } from 'react-icons/lib';

type DropdownButton = {
  icon: IconType;
  label: string;
  onClick: () => void;
}

export function DropdownButtons({ dropdownButtons }: { dropdownButtons: DropdownButton[] }) {
  return (
    <div>
      {dropdownButtons.map((button, index) => (
        <button
          key={index}
          className="init-button w-full flex items-center p-2 gap-2 border-b border-primary hover-bg-secondary"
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
