import { Fragment } from "react";

interface ContentRendererProps {
  content: string;
}

function parseContent(content: string): React.ReactNode[] {
  const lines = content.split("\n");
  const nodes: React.ReactNode[] = [];
  let codeLines: string[] = [];
  let inCode = false;
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];

    if (line.trim().startsWith("```")) {
      if (inCode) {
        nodes.push(
          <pre key={`code-${i}`} className="code-block p-4 my-4 text-sm overflow-x-auto">
            {codeLines.join("\n")}
          </pre>
        );
        codeLines = [];
        inCode = false;
      } else {
        inCode = true;
      }
      i++;
      continue;
    }

    if (inCode) {
      codeLines.push(line);
      i++;
      continue;
    }

    if (line.trim() === "" || line.trim() === "---") {
      nodes.push(<hr key={`hr-${i}`} className="border-border/40 my-4" />);
      i++;
      continue;
    }

    if (line.startsWith("**") && line.endsWith("**") && line.length > 4) {
      const text = line.slice(2, -2);
      nodes.push(
        <h3 key={`h3-${i}`} className="text-lg font-bold text-foreground mt-6 mb-2">
          {text}
        </h3>
      );
      i++;
      continue;
    }

    const rendered = renderInline(line, i);
    if (line.trim().startsWith("- ") || line.trim().startsWith("✅") || line.trim().startsWith("❌") || line.trim().startsWith("✓")) {
      nodes.push(
        <div key={`li-${i}`} className="flex items-start gap-2 text-sm text-muted-foreground my-1 pl-2">
          <span className="mt-0.5 flex-shrink-0">{getBulletIcon(line)}</span>
          <span>{renderInlineText(line.replace(/^[-•]\s*/, "").replace(/^[✅❌✓⚠️→←🔴🟠🟢]\s*/, ""))}</span>
        </div>
      );
    } else if (line.match(/^\d+\.\s/)) {
      nodes.push(
        <div key={`ol-${i}`} className="flex items-start gap-2 text-sm text-muted-foreground my-1 pl-2">
          <span className="flex-shrink-0 font-semibold" style={{ color: "hsl(264 80% 65%)" }}>
            {line.match(/^(\d+)\./)?.[1]}.
          </span>
          <span>{renderInlineText(line.replace(/^\d+\.\s*/, ""))}</span>
        </div>
      );
    } else {
      nodes.push(
        <p key={`p-${i}`} className="text-sm text-muted-foreground leading-relaxed my-1.5">
          {renderInlineText(line)}
        </p>
      );
    }

    i++;
  }

  return nodes;
}

function getBulletIcon(line: string): string {
  if (line.includes("✅") || line.trim().startsWith("✅")) return "✅";
  if (line.includes("❌") || line.trim().startsWith("❌")) return "❌";
  if (line.includes("✓") || line.trim().startsWith("✓")) return "✓";
  if (line.includes("⚠️")) return "⚠️";
  return "•";
}

function renderInlineText(text: string): React.ReactNode {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return parts.map((part, idx) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={idx} className="text-foreground font-semibold">{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith("`") && part.endsWith("`")) {
      return (
        <code key={idx} className="px-1.5 py-0.5 rounded text-xs font-mono"
          style={{ background: "hsl(220 30% 10%)", color: "hsl(197 80% 60%)" }}>
          {part.slice(1, -1)}
        </code>
      );
    }
    return part;
  });
}

function renderInline(text: string, key: number): React.ReactNode {
  return <Fragment key={key}>{renderInlineText(text)}</Fragment>;
}

export default function ContentRenderer({ content }: ContentRendererProps) {
  const nodes = parseContent(content);
  return <div className="space-y-1">{nodes}</div>;
}
