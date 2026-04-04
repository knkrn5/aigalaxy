import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { CustomComponents } from "./MarkdownComponents";

interface MarkdownRendererProps {
  content: string;
  className?: string;
}

export default function MarkdownRenderer({ content, className = "" }: Readonly<MarkdownRendererProps>) {
  return (
    <div
      className={`prose prose-md prose-pre:p-0 prose-hr:my-3 dark:prose-invert ${className}`}
    >
      <ReactMarkdown remarkPlugins={[remarkGfm]} components={CustomComponents}>
        {content}
      </ReactMarkdown>
    </div>
  );
}
