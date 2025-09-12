import ReactMarkdown from "react-markdown";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import {
  oneLight,
  oneDark,
} from "react-syntax-highlighter/dist/esm/styles/prism";
import { FaRobot } from "react-icons/fa";

export default function StreamingResponse({
  currentAssistantMessage,
}: {
  currentAssistantMessage: string;
}) {
  return (
    <div className="flex space-x-2">
      <div className="w-10 h-10 rounded-full flex items-center justify-center bg-gradient-to-br from-purple-500 to-pink-600">
        <FaRobot className="w-5 h-5" />
      </div>
      <div className="prose prose-invert text-sm leading-relaxed p-2 rounded-lg bg-gradient-to-br from-gray-700 to-gray-800 text-gray-100 max-w-[80%]">
        <ReactMarkdown
          components={{
            code(props: any) {
              const { inline, className, children, ...rest } = props;
              const match = /language-(\w+)/.exec(className || "");
              return !inline && match ? (
                <SyntaxHighlighter
                  style={oneDark}
                  language={match[1]}
                  PreTag="div"
                  className="rounded-lg"
                  {...rest}
                >
                  {String(children).replace(/\n$/, "")}
                </SyntaxHighlighter>
              ) : (
                // <pre className="bg-gray-900 text-gray-100 p-2 rounded-lg overflow-x-auto">
                //   <code>{String(children).replace(/\n$/, "")}</code>
                // </pre>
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
              <ul className="list-disc list-inside mb-3 space-y-1">
                {children}
              </ul>
            ),
            ol: ({ children }) => (
              <ol className="list-decimal list-inside mb-3 space-y-1">
                {children}
              </ol>
            ),
            li: ({ children }) => (
              <li className="leading-relaxed">{children}</li>
            ),
            blockquote: ({ children }) => (
              <blockquote className="border-l-4 border-gray-300 pl-4 italic my-3 dark:border-gray-600">
                {children}
              </blockquote>
            ),
            h1: ({ children }) => (
              <h1 className="text-xl font-bold mb-3 mt-4 first:mt-0">
                {children}
              </h1>
            ),
            h2: ({ children }) => (
              <h2 className="text-lg font-bold mb-2 mt-3 first:mt-0">
                {children}
              </h2>
            ),
            h3: ({ children }) => (
              <h3 className="text-base font-bold mb-2 mt-3 first:mt-0">
                {children}
              </h3>
            ),
            strong: ({ children }) => (
              <strong className="font-semibold">{children}</strong>
            ),
            em: ({ children }) => <em className="italic">{children}</em>,
          }}
        >
          {currentAssistantMessage}
        </ReactMarkdown>
      </div>
    </div>
  );
}
