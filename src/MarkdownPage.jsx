import { useEffect, useState } from "react";
import ReactMarkdown from "react-markdown";
import rehypeRaw from "rehype-raw";
import remarkGfm from "remark-gfm";

const markdownFiles = import.meta.glob("./assets/*.md", {
  query: "?raw",
  import: "default",
});

function MarkdownPage() {
  const [markdownContent, setMarkdownContent] = useState("");

  useEffect(() => {
    const loadMarkdown = async () => {
      const pathname = window.location.pathname.replace("/", "");
      const filePath = `./assets/${pathname}.md`;

      if (markdownFiles[filePath]) {
        const rawContent = await markdownFiles[filePath]();
        setMarkdownContent(rawContent);
      } else {
        setMarkdownContent("Markdown file not found.");
      }
    };

    loadMarkdown();
  }, []);

  return (
    <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeRaw]}>
      {markdownContent}
    </ReactMarkdown>
  );
}

export default MarkdownPage;
