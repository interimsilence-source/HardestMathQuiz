import "katex/dist/katex.min.css";
import { InlineMath, BlockMath } from "react-katex";

interface MathRendererProps {
  text: string;
  className?: string;
}

export function MathRenderer({ text, className = "" }: MathRendererProps) {
  const renderMathText = (input: string) => {
    const parts: (string | JSX.Element)[] = [];
    let remaining = input;
    let keyIndex = 0;

    while (remaining.length > 0) {
      const blockMatch = remaining.match(/\$\$([\s\S]*?)\$\$/);
      const inlineMatch = remaining.match(/\$((?!\$)[^$]*)\$/);
      const latexInlineMatch = remaining.match(/\\\(([\s\S]*?)\\\)/);
      const latexBlockMatch = remaining.match(/\\\[([\s\S]*?)\\\]/);

      let firstMatch: { type: "block" | "inline"; match: RegExpMatchArray; index: number } | null = null;

      if (blockMatch && blockMatch.index !== undefined) {
        firstMatch = { type: "block", match: blockMatch, index: blockMatch.index };
      }

      if (inlineMatch && inlineMatch.index !== undefined) {
        if (!firstMatch || inlineMatch.index < firstMatch.index) {
          firstMatch = { type: "inline", match: inlineMatch, index: inlineMatch.index };
        }
      }

      if (latexInlineMatch && latexInlineMatch.index !== undefined) {
        if (!firstMatch || latexInlineMatch.index < firstMatch.index) {
          firstMatch = { type: "inline", match: latexInlineMatch, index: latexInlineMatch.index };
        }
      }

      if (latexBlockMatch && latexBlockMatch.index !== undefined) {
        if (!firstMatch || latexBlockMatch.index < firstMatch.index) {
          firstMatch = { type: "block", match: latexBlockMatch, index: latexBlockMatch.index };
        }
      }

      if (!firstMatch) {
        if (remaining) {
          parts.push(remaining);
        }
        break;
      }

      if (firstMatch.index > 0) {
        parts.push(remaining.substring(0, firstMatch.index));
      }

      const mathContent = firstMatch.match[1];
      try {
        if (firstMatch.type === "block") {
          parts.push(
            <span key={`math-${keyIndex++}`} className="block my-4">
              <BlockMath math={mathContent} />
            </span>
          );
        } else {
          parts.push(
            <InlineMath key={`math-${keyIndex++}`} math={mathContent} />
          );
        }
      } catch (error) {
        parts.push(
          <span key={`error-${keyIndex++}`} className="text-red-500">
            [Math Error: {mathContent}]
          </span>
        );
      }

      remaining = remaining.substring(firstMatch.index + firstMatch.match[0].length);
    }

    return parts;
  };

  return (
    <span className={className}>
      {renderMathText(text)}
    </span>
  );
}

interface TableRendererProps {
  html: string;
  className?: string;
}

export function TableRenderer({ html, className = "" }: TableRendererProps) {
  const processedHtml = html
    .replace(/\\pi/g, "π")
    .replace(/border='1'/g, "")
    .replace(/<table/g, '<table class="border-collapse border border-border w-full my-4"')
    .replace(/<th/g, '<th class="border border-border bg-muted px-4 py-2 text-left font-medium"')
    .replace(/<td/g, '<td class="border border-border px-4 py-2"');

  return (
    <div 
      className={`overflow-x-auto ${className}`}
      dangerouslySetInnerHTML={{ __html: processedHtml }}
    />
  );
}
