import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export const metadata: Metadata = {
  title: "项目",
  description: "个人项目、产品实验和工程实践展示。",
};

const projects = [
  {
    name: "Knowledge OS",
    description: "一个面向长期写作的个人知识库模板，覆盖收集、整理、输出和复盘。",
    tags: ["MDX", "Next.js", "Writing"],
    href: "#",
  },
  {
    name: "Launch Notes",
    description: "用于小团队发布记录和项目复盘的轻量工作台。",
    tags: ["Product", "Dashboard", "Workflow"],
    href: "#",
  },
  {
    name: "Performance Playbook",
    description: "前端性能优化清单和真实案例库。",
    tags: ["Web Vitals", "DX", "Frontend"],
    href: "#",
  },
];

export default function ProjectsPage() {
  return (
    <main className="container-page py-20">
      <div className="max-w-3xl">
        <p className="text-sm font-medium text-muted-foreground">Projects</p>
        <h1 className="mt-4 text-5xl font-semibold tracking-tight">项目展示</h1>
        <p className="mt-6 text-lg leading-8 text-muted-foreground">
          这里展示我长期维护或正在实验的项目。每个项目都尽量记录动机、设计约束、技术选型和结果。
        </p>
      </div>
      <div className="mt-12 grid gap-4">
        {projects.map((project) => (
          <Link
            key={project.name}
            href={project.href}
            className="group rounded-lg border p-6 transition-colors hover:bg-muted/50"
          >
            <div className="flex items-start justify-between gap-6">
              <div>
                <h2 className="text-2xl font-semibold tracking-tight">{project.name}</h2>
                <p className="mt-3 max-w-2xl text-muted-foreground">{project.description}</p>
              </div>
              <ArrowUpRight className="h-5 w-5 text-muted-foreground transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span key={tag} className="rounded-md border px-2.5 py-1 text-xs text-muted-foreground">
                  {tag}
                </span>
              ))}
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}
