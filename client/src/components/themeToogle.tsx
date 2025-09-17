import { useEffect, useState } from "react";
import { LiaLightbulb, LiaMoon } from "react-icons/lia";

export default function ThemeToggle() {
  const [isDarkTheme, setIsDarkTheme] = useState<boolean>(false);

  const updateTheme = (isDark: boolean) => {
    document.documentElement.classList.toggle("dark", isDark);
    localStorage.theme = isDark ? "dark" : "light";
    setIsDarkTheme(isDark);
  };

  const handleThemeToggle = () => {
    updateTheme(!isDarkTheme);
  };

  useEffect(() => {
    const prefersDark =
      localStorage.theme === "dark" ||
      (!localStorage.theme &&
        window.matchMedia("(prefers-color-scheme: dark)").matches);

    updateTheme(prefersDark);
  }, []);

  return (
    <button
      type="button"
      title={`Switch to ${isDarkTheme ? "light" : "dark"} theme`}
      onClick={handleThemeToggle}
      className="p-1 rounded-lg bg-tertiary border-b border-secondary shadow-md shadow-black hover-bg-primary transition-transform cursor-pointer"
    >
      {isDarkTheme ? (
        <LiaLightbulb size={24} />
      ) : (
        <LiaMoon size={24} className="text-primary" />
      )}
    </button>
  );
}
