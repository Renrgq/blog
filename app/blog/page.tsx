import type { Metadata } from "next";
import { BlogSearch } from "@/components/blog-search";
import { getAllPosts, getAllTags } from "@/lib/posts";

export const metadata: Metadata = {
  title: "博客",
  description: "技术写作、产品思考和长期主义实践文章列表。",
};

export default async function BlogPage() {
  const [posts, tags] = await Promise.all([getAllPosts(), getAllTags()]);

  return (
    <main className="container-page py-20">
      <div className="max-w-3xl">
        <p className="text-sm font-medium text-muted-foreground">Blog</p>
        <h1 className="mt-4 text-5xl font-semibold tracking-tight">博客文章</h1>
        <p className="mt-6 text-lg leading-8 text-muted-foreground">
          使用 MDX 写作，支持标签筛选、全文搜索、代码高亮、阅读时间和 SEO 元信息。
        </p>
      </div>
      <BlogSearch posts={posts} tags={tags} />
    </main>
  );
}
