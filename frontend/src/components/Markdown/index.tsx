import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";

import { tidyText } from "@/lib/typography";

type Props = {
  content: string;
};

// Tabulka (ceník) širší než displej se posouvá ve vlastním rámu, stránka zůstane v šířce displeje
const COMPONENTS: Components = {
  table: ({ node: _node, ...props }) => (
    <div className="table-scroll">
      <table {...props} />
    </div>
  ),
};

// Obsah z CMS jako Markdown bez raw HTML: `skipHtml` zahodí HTML značky a výchozí urlTransform
// react-markdown odstraní nebezpečná schémata odkazů (javascript:, data: …).
export function Markdown({ content }: Props) {
  return (
    <div className="prose-content">
      <ReactMarkdown remarkPlugins={[remarkGfm]} components={COMPONENTS} skipHtml>
        {tidyText(content)}
      </ReactMarkdown>
    </div>
  );
}
