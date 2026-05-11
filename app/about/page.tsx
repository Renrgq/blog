import type { Metadata } from "next";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "关于",
  description: `关于 ${siteConfig.author} 的经历、写作主题和联系方式。`,
};

export default function AboutPage() {
  return (
    <main className="container-page py-20">
      <div className="max-w-3xl">
        <p className="text-sm font-medium text-muted-foreground">About</p>
        <h1 className="mt-4 text-5xl font-semibold tracking-tight">你好，我是 {siteConfig.author}。</h1>
        <p className="mt-6 text-lg leading-8 text-muted-foreground">
          我关注软件工程、独立产品、知识管理和长期写作。这个网站是我的公开笔记系统，用来沉淀经过实践验证的方法、项目复盘和阅读思考。
        </p>
      </div>
      <div className="mt-16 grid gap-6 md:grid-cols-3">
        {[
          ["现在关注", "Next.js、AI 工具链、内容系统、前端工程质量。"],
          ["写作原则", "写清楚问题背景、权衡过程和可复用结论。"],
          ["合作方式", "开放远程协作、技术顾问和产品原型讨论。"],
        ].map(([title, desc]) => (
          <section key={title} className="rounded-lg border p-6">
            <h2 className="text-lg font-semibold">{title}</h2>
            <p className="mt-4 text-sm leading-7 text-muted-foreground">{desc}</p>
          </section>
        ))}
      </div>
    </main>
  );
}
