type SkeletonBubbleProps = {
  align: "start" | "end";
  lines: "short" | "medium" | "long";
};

const lineWidths = {
  short: ["w-40", "w-28"],
  medium: ["w-64", "w-48", "w-56"],
  long: ["w-80", "w-64", "w-52"],
};

function SkeletonBubble({ align, lines }: Readonly<SkeletonBubbleProps>) {
  const isUser = align === "end";

  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
      <div className={`relative w-fit max-w-[90%] rounded-t-2xl border border-secondary px-5 py-4 sm:px-6 sm:py-5 ${isUser ? "bg-tertiary" : "bg-primary"}`}>
        <span
          className={`absolute -top-4 flex size-8 items-center justify-center rounded-full border-2 border-primary bg-secondary ${isUser ? "-right-2" : "-left-2"}`}
          aria-hidden="true"
        >
          <span className="size-3 rounded-full bg-tertiary" />
        </span>
        <div className="space-y-2" aria-hidden="true">
          {lineWidths[lines].map((width, index) => (
            <div
              key={`${lines}-${index}`}
              className={`h-3.5 ${width} max-w-full animate-pulse rounded-sm bg-tertiary motion-reduce:animate-none`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function ChatSkeleton() {
  return (
    <div className="mx-auto flex w-full max-w-200 flex-col gap-8 p-2 sm:p-4" role="status" aria-live="polite" aria-label="Loading previous chat">
      <span className="sr-only">Loading previous chat…</span>
      <SkeletonBubble align="start" lines="long" />
      <SkeletonBubble align="end" lines="short" />
      <SkeletonBubble align="start" lines="medium" />
      <SkeletonBubble align="end" lines="medium" />
    </div>
  );
}
