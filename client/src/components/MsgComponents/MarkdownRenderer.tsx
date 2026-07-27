import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { CustomComponents } from "./MarkdownComponents";
import rehypeRaw from "rehype-raw";

interface MarkdownRendererProps {
  message: string;
  className?: string;
}

export default function MarkdownRenderer({ message, className = "" }: Readonly<MarkdownRendererProps>) {
  return (
    <div
      className={`prose prose-md prose-pre:p-0 prose-hr:my-3 dark:prose-invert ${className}`}
    >
      <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeRaw]} components={CustomComponents}>
        {message}
      </ReactMarkdown>
    </div>
  );
}


/*  <div
      className={`prose prose-md prose-pre:p-0 prose-hr:my-3 dark:prose-invert ${className}`}
      dangerouslySetInnerHTML={{ __html: message }}
    /> */