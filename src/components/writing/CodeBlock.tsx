import { codeToHtml } from "shiki";

export async function CodeBlock({
  code,
  lang = "typescript",
}: {
  code: string;
  lang?: string;
}) {
  "use cache";
  const html = await codeToHtml(code.trim(), {
    lang,
    theme: "vesper",
  });

  return (
    <div
      className="my-6 overflow-x-auto border-y border-[#8A8174]/25 bg-[#12100E] p-4 font-mono text-xs leading-relaxed [&>pre]:!bg-transparent [&>pre]:!m-0 [&>pre]:!p-0"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
