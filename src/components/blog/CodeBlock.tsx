import { codeToHtml } from "shiki";
import CopyButton from "./CopyButton";

function escapeHtml(code: string): string {
  return code
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

export default async function CodeBlock({
  code,
  language = "text",
}: {
  code: string;
  language?: string;
}) {
  let html: string;

  try {
    html = await codeToHtml(code, {
      lang: language,
      theme: "github-light",
    });
  } catch {
    html = `<pre class="shiki"><code>${escapeHtml(code)}</code></pre>`;
  }

  return (
    <figure className="my-7 overflow-hidden rounded-xl border border-border [&_.shiki]:overflow-x-auto [&_.shiki]:p-5 [&_.shiki]:font-mono [&_.shiki]:text-[0.8125rem] [&_.shiki]:leading-[1.7] [&_.shiki]:tracking-[0] [&_.shiki_code]:grid [&_.shiki_code]:min-w-max">
      <figcaption className="flex min-h-12 items-center justify-between border-b border-border bg-zinc-50 px-3 ps-4">
        <span className="font-mono text-xs font-medium tracking-[0.02em] text-muted">
          {language}
        </span>
        <CopyButton code={code} />
      </figcaption>
      {/* biome-ignore lint/security/noDangerouslySetInnerHtml: Shiki returns escaped highlighted HTML. */}
      <div dangerouslySetInnerHTML={{ __html: html }} />
    </figure>
  );
}
