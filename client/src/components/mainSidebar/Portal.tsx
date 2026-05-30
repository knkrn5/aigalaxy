import { createPortal } from "react-dom";

export function CustomPortal({
  position,
  children,
}: {
  position: { top: number; left: number };
  children: React.ReactNode;
}) {
  return createPortal(
    <div
      style={{
        position: "fixed",
        top: position.top,
        left: position.left + 90,
        transform: "translateY(-50%)",
      }}
      className="z-50 bg-secondary rounded-md shadow-lg"
    >
      {/* <button className="block px-3 py-2 hover:bg-primary">Delete</button> */}
      {children}
    </div>,
    document.body,
  );
}
