type LoadingLineVariant = "slide" | "bounce" | "pulsefill" | "shimmer" | "elastic" | "dots";

interface LoadingLineProps {
  variant?: LoadingLineVariant;
  height?: number;
  color?: string;
  trackColor?: string;
  className?: string;
}

const animations = `
  @keyframes slide { 0%{left:-40%;width:40%} 100%{left:100%;width:40%} }
  @keyframes bounce { 0%{left:0%;width:30%} 50%{left:70%;width:30%} 100%{left:0%;width:30%} }
  @keyframes pulsefill { 0%{width:0%;opacity:1} 70%{width:100%;opacity:1} 90%{width:100%;opacity:0} 100%{width:0%;opacity:0} }
  @keyframes shim1 { 0%{left:-25%;width:20%;opacity:1} 100%{left:100%;width:20%;opacity:.3} }
  @keyframes shim2 { 0%{left:-50%;width:15%;opacity:.5} 100%{left:100%;width:15%;opacity:.1} }
  @keyframes elastic { 0%{left:0%;width:10%} 30%{left:10%;width:70%} 60%{left:80%;width:20%} 100%{left:100%;width:0%} }
  @keyframes dotmove { 0%{left:0%} 100%{left:calc(100% - 10px)} }
`;

const LoadingLine = ({
  variant = "slide",
  height = 3,
  color = "#378ADD",
  trackColor = "#e5e7eb",
  className = "",
}: LoadingLineProps) => {
  const track = `w-full relative overflow-hidden rounded-full ${className}`;

  const barBase = "absolute top-0 h-full rounded-full";

  const variantMap: Record<LoadingLineVariant, React.ReactNode> = {
    slide: (
      <div className={barBase} style={{ background: color, animation: "slide 1.4s ease-in-out infinite" }} />
    ),
    bounce: (
      <div className={barBase} style={{ background: color, animation: "bounce 1.6s ease-in-out infinite" }} />
    ),
    pulsefill: (
      <div className={barBase} style={{ left: 0, background: color, animation: "pulsefill 2s ease-in-out infinite" }} />
    ),
    shimmer: (
      <>
        <div className={barBase} style={{ background: color, animation: "shim1 1.2s ease-in infinite" }} />
        <div className={barBase} style={{ background: color, animation: "shim2 1.2s ease-in infinite", animationDelay: "0.4s" }} />
      </>
    ),
    elastic: (
      <div className={barBase} style={{ background: color, animation: "elastic 1.5s cubic-bezier(.4,0,.2,1) infinite" }} />
    ),
    dots: (
      <>
        {[0, 0.2, 0.4].map((delay, i) => (
          <div
            key={i}
            className="absolute rounded-full"
            style={{
              width: 10, height: 10,
              top: -(10 - height) / 2 - 1,
              background: color,
              animation: `dotmove ${1.2 + i * 0.2}s ease-in-out infinite alternate`,
              animationDelay: `${delay}s`,
            }}
          />
        ))}
      </>
    ),
  };

  return (
    <>
      <style>{animations}</style>
      <div className={track} style={{ height, background: trackColor }}>
        {variantMap[variant]}
      </div>
    </>
  );
};

export default LoadingLine;