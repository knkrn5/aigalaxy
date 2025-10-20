import ReactMarkdown, { type Components } from "react-markdown";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";
import { FaRobot } from "react-icons/fa";
import remarkGfm from "remark-gfm";
import { FaUser } from "react-icons/fa6";

const CustomComponents: Components = {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  code: (props: any) => {
    const { inline, className, children, ...rest } = props;
    const match = /language-(\w+)/.exec(className || "");
    return !inline && match ? (
      <SyntaxHighlighter
        style={oneDark}
        language={match[1]}
        PreTag="div"
        className="rounded-lg p-10"
        {...rest}
      >
        {String(children).replace(/\n$/, "")}
      </SyntaxHighlighter>
    ) : (
      <code
        className="bg-gray-100 px-1 py-0.5 rounded text-sm dark:bg-gray-700 dark:text-gray-200"
        {...rest}
      >
        {children}
      </code>
    );
  },
  p: ({ children }) => (
    <p className="mb-3 last:mb-0 leading-relaxed">{children}</p>
  ),
  ul: ({ children }) => (
    <ul className="list-disc list-inside mb-3 space-y-1">{children}</ul>
  ),
  ol: ({ children }) => (
    <ol className="list-decimal list-inside mb-3 space-y-1">{children}</ol>
  ),
  li: ({ children }) => <li className="leading-relaxed">{children}</li>,
  blockquote: ({ children }) => (
    <blockquote className="border-l-4 border-gray-300 pl-4 italic my-3 dark:border-gray-600">
      {children}
    </blockquote>
  ),
  h1: ({ children }) => (
    <h1 className="text-xl font-bold mb-3 mt-4 first:mt-0">{children}</h1>
  ),
  h2: ({ children }) => (
    <h2 className="text-lg font-bold mb-2 mt-3 first:mt-0">{children}</h2>
  ),
  h3: ({ children }) => (
    <h3 className="text-base font-bold mb-2 mt-3 first:mt-0">{children}</h3>
  ),
  strong: ({ children }) => (
    <strong className="font-semibold">{children}</strong>
  ),
  em: ({ children }) => <em className="italic">{children}</em>,
};

export default function StreamingResponse({
  debater,
  currentAssistantMessage,
}: Readonly<{
  debater: "user" | "assistant";
  currentAssistantMessage: string;
}>) {  const isUser = debater === "user";

  return (
    <div
      className={`relative mb-40 flex ${
        isUser ? "justify-end" : "justify-start"
      }`}
    >
      <div
        className={`prose prose-invert prose-md prose-pre:p-0 px-4 rounded-lg max-w-[80%] ${
          isUser
            ? "bg-gradient-to-br from-blue-600 to-purple-700 text-white"
            : "bg-gradient-to-br from-gray-900 to-gray-700 text-gray-100"
        }`}
      >
        {/* Robot Avatar */}
        <div
          className={`w-10 h-10 rounded-full flex items-center justify-center shadow-lg ${
            isUser
              ? "absolute -top-5 -right-2 bg-gradient-to-br from-blue-500 to-purple-600"
              : "absolute -top-5 -left-2 bg-gradient-to-br from-gray-900 to-gray-700"
          } `}
          aria-label={isUser ? "User" : "Assistant"}
          // role="img"
        >
          {isUser ? (
            <FaUser className="w-5 h-5 text-white shadow-lg" />
          ) : (
            <FaRobot className="w-5 h-5 text-white shadow-lg" />
          )}
        </div>        <ReactMarkdown
          remarkPlugins={[remarkGfm]}
          components={CustomComponents}
        >
          {currentAssistantMessage}
        </ReactMarkdown>
      </div>
    </div>
  );
}
