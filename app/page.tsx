import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Github, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getAllPosts } from "@/lib/posts";
import { siteConfig } from "@/lib/site";

export default async function HomePage() {
  const posts = (await getAllPosts()).slice(0, 3);

  return (
    <main>
      <section className="container-page grid min-h-[calc(100vh-4rem)] gap-12 py-20 md:grid-cols-[1.1fr_0.9fr] md:items-center md:py-28">
        <div className="animate-fade-up">
          <p className="mb-4 text-sm font-medium text-muted-foreground">
            Software engineer · Writer · Builder
          </p>
          <h1 className="max-w-3xl text-5xl font-semibold tracking-tight sm:text-6xl lg:text-7xl">
            写作是把复杂问题变清楚。
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">
            这里记录软件工程、产品设计、个人知识管理和长期主义实践。关注可复用的方法，而不是一次性的灵感。
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild>
              <Link href="/blog">
                阅读博客
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/projects">查看项目</Link>
            </Button>
          </div>
        </div>
        <div className="relative aspect-[4/5] overflow-hidden rounded-lg border bg-muted shadow-2xl shadow-foreground/5">
          <Image
            src="/images/studio.png"
            alt="极简写作工作台"
            fill
            priority
            className="object-cover grayscale transition duration-700 hover:grayscale-0"
            sizes="(max-width: 768px) 100vw, 42vw"
          />
        </div>
      </section>

      <section className="border-y bg-muted/35">
        <div className="container-page grid gap-6 py-12 md:grid-cols-3">
          {[
            ["01", "技术写作", "记录架构、前端工程、性能和工程效率。"],
            ["02", "产品思考", "分析工具、体验、商业模式和设计权衡。"],
            ["03", "长期维护", "内容以 MDX 管理，支持 SEO、RSS 和静态生成。"],
          ].map(([index, title, desc]) => (
            <div key={title} className="rounded-lg border bg-background p-6">
              <p className="text-sm text-muted-foreground">{index}</p>
              <h2 className="mt-8 text-xl font-semibold tracking-tight">{title}</h2>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container-page py-20">
        <div className="flex items-end justify-between gap-6">
          <div>
            <p className="text-sm font-medium text-muted-foreground">Latest writing</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight">最新文章</h2>
          </div>
          <Button variant="ghost" asChild>
            <Link href="/blog">
              全部文章
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
        <div className="mt-8 grid gap-4">
          {posts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group grid gap-4 rounded-lg border p-6 transition-colors hover:bg-muted/50 md:grid-cols-[1fr_auto]"
            >
              <div>
                <p className="text-sm text-muted-foreground">
                  {post.date} · {post.readingTime}
                </p>
                <h3 className="mt-3 text-2xl font-semibold tracking-tight group-hover:underline">
                  {post.title}
                </h3>
                <p className="mt-3 max-w-3xl text-muted-foreground">{post.description}</p>
              </div>
              <ArrowRight className="mt-1 h-5 w-5 text-muted-foreground transition-transform group-hover:translate-x-1" />
            </Link>
          ))}
        </div>
      </section>

      <section className="container-page pb-24">
        <div className="rounded-lg border bg-foreground p-8 text-background md:p-10">
          <h2 className="text-3xl font-semibold tracking-tight">一起交流长期有价值的问题。</h2>
          <p className="mt-4 max-w-2xl text-background/70">
            如果你对软件工程、独立产品或个人知识系统感兴趣，可以通过邮件或 GitHub 联系我。
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button variant="secondary" asChild>
              <a href={`mailto:${siteConfig.email}`}>
                <Mail className="h-4 w-4" />
                Email
              </a>
            </Button>
            <Button variant="secondary" asChild>
              <a href={siteConfig.links.github} target="_blank" rel="noreferrer">
                <Github className="h-4 w-4" />
                GitHub
              </a>
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
