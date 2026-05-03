import React from 'react'

type DropdownButton = {
  icon: React.ReactNode;
  label: string;
  onClick: () => void;
}

export function DropdownButtons({ dropdownButtons }: { dropdownButtons: DropdownButton[] }) {
  return (
    <div>
      {dropdownButtons.map((button, index) => (
        <button
          key={index}
          className="init-button w-full flex items-center p-2 gap-2 rounded-xl hover-bg-secondary transition-colors"
          onClick={button.onClick}
        >
          {button.icon}
          {button.label}
        </button>
      ))}
    </div>
  )
}
