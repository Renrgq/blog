import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="container-page flex min-h-[calc(100vh-8rem)] flex-col items-start justify-center py-20">
      <p className="text-sm font-medium text-muted-foreground">404</p>
      <h1 className="mt-4 text-5xl font-semibold tracking-tight">页面不存在</h1>
      <p className="mt-5 max-w-xl text-muted-foreground">
        这个页面可能已经移动，或者链接地址有误。
      </p>
      <Button className="mt-8" asChild>
        <Link href="/">返回首页</Link>
      </Button>
    </main>
  );
}
