import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Post } from "@/lib/posts";

export function PostCard({ post }: { post: Post }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group rounded-lg border p-6 transition-colors hover:bg-muted/50"
    >
      <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
        <time dateTime={post.date}>{post.date}</time>
        <span>·</span>
        <span>{post.readingTime}</span>
      </div>
      <h2 className="mt-4 text-2xl font-semibold tracking-tight group-hover:underline">
        {post.title}
      </h2>
      <p className="mt-3 line-clamp-2 text-muted-foreground">{post.description}</p>
      <div className="mt-6 flex items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {post.tags.map((tag) => (
            <span key={tag} className="rounded-md border px-2.5 py-1 text-xs text-muted-foreground">
              {tag}
            </span>
          ))}
        </div>
        <ArrowRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-1" />
      </div>
    </Link>
  );
}
