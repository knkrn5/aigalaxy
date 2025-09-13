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
      className="p-2 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
    >
      {isDarkTheme ? <LiaLightbulb size={20} /> : <LiaMoon size={20} />}
    </button>
  );
}
