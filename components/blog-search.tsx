"use client";

import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import { PostCard } from "@/components/post-card";
import type { Post } from "@/lib/posts";

export function BlogSearch({ posts, tags }: { posts: Post[]; tags: string[] }) {
  const [query, setQuery] = useState("");
  const [activeTag, setActiveTag] = useState("全部");

  const filteredPosts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return posts.filter((post) => {
      const matchesQuery =
        normalizedQuery.length === 0 ||
        [post.title, post.description, post.content, post.tags.join(" ")]
          .join(" ")
          .toLowerCase()
          .includes(normalizedQuery);
      const matchesTag = activeTag === "全部" || post.tags.includes(activeTag);
      return matchesQuery && matchesTag;
    });
  }, [activeTag, posts, query]);

  return (
    <section className="mt-12">
      <div className="grid gap-4 rounded-lg border bg-card p-4 md:grid-cols-[1fr_auto]">
        <label className="relative block">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="搜索文章、标签或内容"
            className="h-11 w-full rounded-md border bg-background pl-10 pr-3 text-sm outline-none transition-colors focus:border-foreground"
          />
        </label>
        <div className="flex flex-wrap gap-2">
          {["全部", ...tags].map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => setActiveTag(tag)}
              className="h-11 rounded-md border px-3 text-sm transition-colors data-[active=true]:bg-foreground data-[active=true]:text-background"
              data-active={activeTag === tag}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>
      <div className="mt-8 grid gap-4">
        {filteredPosts.map((post) => (
          <PostCard key={post.slug} post={post} />
        ))}
      </div>
      {filteredPosts.length === 0 ? (
        <p className="mt-10 text-center text-muted-foreground">没有找到匹配的文章。</p>
      ) : null}
    </section>
  );
}
