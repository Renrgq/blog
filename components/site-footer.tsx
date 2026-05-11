import Link from "next/link";
import { Rss } from "lucide-react";
import { siteConfig } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="border-t">
      <div className="container-page flex flex-col gap-6 py-10 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between">
        <p>© {new Date().getFullYear()} {siteConfig.author}. All rights reserved.</p>
        <div className="flex items-center gap-4">
          <Link href="/rss.xml" className="inline-flex items-center gap-2 hover:text-foreground">
            <Rss className="h-4 w-4" />
            RSS
          </Link>
          <a href={siteConfig.links.github} target="_blank" rel="noreferrer" className="hover:text-foreground">
            GitHub
          </a>
          <a href={`mailto:${siteConfig.email}`} className="hover:text-foreground">
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
