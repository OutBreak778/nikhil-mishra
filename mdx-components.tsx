"use client";

import { CodeBlock } from "@/components/mdx/code-block";
import { MediaContainer } from "@/components/mdx/media-container";
import { useState, type ComponentProps } from "react";

type CodeProps = ComponentProps<"code"> & {
  "data-language"?: string;
};


function MdxImage({
  src,
  alt,
  ...props
}: ComponentProps<"img">) {
  if (typeof src !== "string" || !src.trim()) {
    return null;
  }

  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div className="my-8 flex min-h-40 w-full items-center justify-center rounded-xl border border-dashed border-border bg-muted/30 p-6 text-center text-sm text-muted-foreground">
        {hasError
          ? `Unable to load image: ${alt || "Image unavailable"}`
          : "Image source not provided"}
      </div>
    );
  }

  const imageSrc = src.trim();

  return (
    <div className="my-8 w-full">
      <img
        {...props}
        src={imageSrc}
        alt={alt || "Blog image"}
        loading="lazy"
        decoding="async"
        onError={() => setHasError(true)}
        className="block h-auto max-h-[600px] w-full rounded-xl border border-border object-contain"
      />

      {alt && (
        <p className="mt-3 text-center text-sm text-muted-foreground">
          {alt}
        </p>
      )}
    </div>
  );
}


export const mdxComponents = {
  MediaContainer,
  pre: (props: ComponentProps<"pre">) => (
    <CodeBlock {...props} />
  ),
  img: MdxImage,
  hr: (props: ComponentProps<"hr">) => (
    <div className="my-10 flex w-full items-center" {...props}>
      <div
        className="flex-1 h-px bg-border"
        style={{
          maskImage:
            "linear-gradient(90deg, transparent, black 8%, black 92%, transparent)",
          WebkitMaskImage:
            "linear-gradient(90deg, transparent, black 8%, black 92%, transparent)",
        }}
      />
    </div>
  ),
  table: (props: ComponentProps<"table">) => (
    <div className="my-6 border border-border rounded-xl overflow-hidden">
      <div className="w-full overflow-x-auto">
        <table
          className="m-0! w-full min-w-full border-separate border-spacing-0"
          {...props}
        />
      </div>
    </div>
  ),
  code: ({ children, ...props }: CodeProps) => {
    if (props["data-language"]) {
      return <code {...props}>{children}</code>;
    }
    return (
      <code
        className="px-1.5 py-0.5 rounded-md bg-muted/60 dark:bg-muted/40 text-sm font-mono text-foreground/90"
        {...props}
      >
        {children}
      </code>
    );
  },
} as const;

