# Modern Personal Blog

基于 Next.js 15、TypeScript、Tailwind CSS、shadcn/ui 风格组件和 MDX 的现代个人博客。适合技术写作、个人品牌展示和部署到 Vercel。

## 1. 项目架构

```txt
.
├─ app/
│  ├─ about/page.tsx
│  ├─ blog/page.tsx
│  ├─ blog/[slug]/page.tsx
│  ├─ projects/page.tsx
│  ├─ rss.xml/route.ts
│  ├─ globals.css
│  ├─ layout.tsx
│  ├─ page.tsx
│  ├─ robots.ts
│  └─ sitemap.ts
├─ components/
│  ├─ ui/button.tsx
│  ├─ blog-search.tsx
│  ├─ post-card.tsx
│  ├─ site-footer.tsx
│  ├─ site-header.tsx
│  ├─ table-of-contents.tsx
│  ├─ theme-provider.tsx
│  └─ theme-toggle.tsx
├─ content/posts/
│  ├─ design-system-for-writing.mdx
│  ├─ nextjs-blog-architecture.mdx
│  └─ search-and-tags.mdx
├─ lib/
│  ├─ posts.ts
│  ├─ site.ts
│  └─ utils.ts
├─ public/images/studio.png
├─ next.config.mjs
├─ package.json
├─ tailwind.config.ts
└─ tsconfig.json
```

## 2. 初始化命令

当前仓库已经包含完整源码。在安装 Node.js 20+ 后执行：

```bash
npm install
npm run dev
```

访问 `http://localhost:3000`。

生产检查：

```bash
npm run typecheck
npm run build
```

## 3. 页面实现

- 首页：`app/page.tsx`，负责个人品牌首屏、写作主题、最新文章和联系入口。
- 博客列表页：`app/blog/page.tsx`，包含搜索和标签筛选。
- 博客详情页：`app/blog/[slug]/page.tsx`，静态生成文章详情、目录和 SEO metadata。
- 关于页：`app/about/page.tsx`，展示个人介绍和合作方向。
- 项目页：`app/projects/page.tsx`，展示个人项目和标签。
- 404 页：`app/not-found.tsx`，提供清晰返回路径。

设计实现：

- Tailwind CSS 使用 CSS variables 支持暗黑模式。
- `next-themes` 负责系统主题和手动切换。
- `components/ui/button.tsx` 采用 shadcn/ui 的 Slot、CVA、Tailwind Merge 模式。
- 视觉风格保持黑白灰、大留白、低噪音卡片和克制 hover 动效。

## 4. 博客系统

文章存放在 `content/posts/*.mdx`。新增文章时复制以下模板：

```mdx
---
title: "文章标题"
description: "文章摘要"
date: "2026-05-11"
tags: ["Next.js", "MDX"]
published: true
---

## 第一节标题

正文内容。
```

功能实现：

- Markdown/MDX 写作：`next-mdx-remote/rsc`
- 代码高亮：`rehype-pretty-code`
- GitHub Flavored Markdown：`remark-gfm`
- 目录导航：`lib/posts.ts` 提取 `##` 和 `###`
- 标签分类：`getAllTags()`
- 搜索功能：`components/blog-search.tsx`
- 阅读时间：`reading-time`

## 5. SEO

- 全站 metadata：`app/layout.tsx`
- 文章 SEO metadata：`app/blog/[slug]/page.tsx`
- Sitemap：`app/sitemap.ts`
- Robots：`app/robots.ts`
- RSS：`app/rss.xml/route.ts`

部署前把 `lib/site.ts` 里的 `url`、`author`、`email`、社交链接改成你的真实信息。也可以在 Vercel 设置：

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

## 6. 部署

推荐部署到 Vercel：

1. 推送代码到 GitHub。
2. 登录 Vercel，选择 `Add New Project`。
3. 导入该仓库。
4. Framework Preset 选择 `Next.js`。
5. 设置环境变量 `NEXT_PUBLIC_SITE_URL`。
6. 点击 Deploy。

Vercel 会自动执行：

```bash
npm install
npm run build
```

部署完成后检查：

- `/sitemap.xml`
- `/robots.txt`
- `/rss.xml`
- `/blog`
- 任意文章详情页

## 常用维护

更新站点信息：

```ts
// lib/site.ts
export const siteConfig = {
  name: "Your Name",
  url: "https://your-domain.com",
  author: "Your Name",
};
```

新增文章：

1. 在 `content/posts` 新建 `your-slug.mdx`。
2. 写入 frontmatter。
3. 执行 `npm run dev` 预览。
4. 推送到 GitHub，Vercel 自动部署。
