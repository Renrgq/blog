import type { Heading } from "@/lib/posts";

export function TableOfContents({ headings }: { headings: Heading[] }) {
  if (headings.length === 0) {
    return null;
  }

  return (
    <aside className="hidden xl:block">
      <div className="sticky top-24 rounded-lg border p-4">
        <p className="text-sm font-medium">目录</p>
        <nav className="mt-4 space-y-2">
          {headings.map((heading) => (
            <a
              key={heading.id}
              href={`#${heading.id}`}
              className="block text-sm text-muted-foreground transition-colors hover:text-foreground data-[level='3']:pl-4"
              data-level={heading.level}
            >
              {heading.text}
            </a>
          ))}
        </nav>
      </div>
    </aside>
  );
}
