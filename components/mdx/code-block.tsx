
"use client";

import { useState, useEffect, Children, isValidElement, type ComponentProps, type ReactNode } from "react";
import { Copy, Check } from "lucide-react";
import { codeToHtml } from "shiki/bundle/web";
import { Button } from "../ui/button";

type CodeBlockProps = ComponentProps<"pre">;

function extractLanguage(className?: string) {
  return className?.match(/language-([a-z0-9+#-]+)/i)?.[1] || "text";
}

function extractCode(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") {
    return String(node);
  }

  if (Array.isArray(node)) {
    return node.map(extractCode).join("");
  }

  if (isValidElement<{ children?: ReactNode }>(node)) {
    return extractCode(node.props.children);
  }

  return "";
}

export function CodeBlock({ children, className, ...props }: CodeBlockProps) {
  const [html, setHtml] = useState("");
  const [copied, setCopied] = useState(false);

  const codeElement = Children.toArray(children).find((child) =>
    isValidElement(child)
  );

  const codeProps = isValidElement<{
    className?: string;
    children?: ReactNode;
    "data-title"?: string;
  }>(codeElement)
    ? codeElement.props
    : undefined;

  const code = extractCode(codeProps?.children ?? children);
  const language = extractLanguage(codeProps?.className);
  const title = codeProps?.["data-title"];

  useEffect(() => {
    let cancelled = false;

    async function highlight() {
      if (!code.trim()) {
        setHtml("");
        return;
      }

      try {
        const result = await codeToHtml(code, {
          lang: language === "text" ? "plaintext" : language,
          themes: {
            light: "github-light",
            dark: "github-dark",
          },
          defaultColor: false,
        });

        if (!cancelled) {
          setHtml(result);
        }
      } catch (error) {
        console.error("Shiki highlighting error:", error);

        if (!cancelled) {
          setHtml("");
        }
      }
    }

    void highlight();

    return () => {
      cancelled = true;
    };
  }, [code, language]);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);

      window.setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch (error) {
      console.error("Clipboard error:", error);
    }
  }
console.log("CODE BLOCK RENDERED:", {
  language,
  code,
});
  return (
    <div className="group relative my-6 w-full overflow-hidden rounded-xl border border-border">
      {title && (
        <div className="border-b border-border bg-muted/50 px-4 py-3 text-xs font-medium">
          {title}
        </div>
      )}

      <div className="absolute right-3 top-3 z-10">
        <Button
          onClick={handleCopy}
          variant="outline"
          size="icon"
          className="size-8 border-border bg-background"
          aria-label="Copy code"
        >
          {copied ? (
            <Check className="size-4" />
          ) : (
            <Copy className="size-4" />
          )}
        </Button>
      </div>

      {html ? (
        <div
          className="overflow-x-auto [&_pre]:!m-0 [&_pre]:!rounded-none [&_pre]:!bg-transparent [&_pre]:!p-4 [&_code]:!text-sm"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      ) : (
        <pre
          {...props}
          className={`overflow-x-auto bg-muted/30 p-4 text-sm ${className || ""}`}
        >
          <code>{code}</code>
        </pre>
      )}
    </div>
  );
}
