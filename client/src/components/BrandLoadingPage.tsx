import { AiOutlineLoading3Quarters } from "react-icons/ai";

export default function BrandLoadingPage() {
  const theme = localStorage.getItem("theme") || "light";

  console.log(theme);

  return (
    <div className="flex flex-col justify-center items-center h-full bg-radial-primary">
      <img
        src={theme === "dark" ? "/favicon/brandLogo-b.svg" : "/favicon/brandLogo-w.svg"}
        alt="logo"
        className="animate-pulse duration-500 h-25 w-25"
      />
      <AiOutlineLoading3Quarters className="absolute animate-spin duration-1000 size-32 text-primary" />
    </div>
  );
}
