import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { Link } from "next-view-transitions";

import meta from "@/content/docs/meta.json";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Templates",
  description: "Browse CodexUI templates and blocks.",
};

function formatDocTitle(slug: string) {
  return (
    slug
      .split("/")
      .at(-1)
      ?.split("-")
      .map((part) => {
        if (part === "ai") return "AI";
        return part.charAt(0).toUpperCase() + part.slice(1);
      })
      .join(" ") ?? slug
  );
}

const templateDocs = meta.pages
  .filter(
    (page): page is string =>
      !page.startsWith("---") && page.startsWith("blocks/"),
  )
  .map((slug) => ({
    slug,
    title: formatDocTitle(slug),
    href: `/docs/${slug}`,
  }));

const totalTemplates = templateDocs.length;

export default function TemplatesPage() {
  return (
    <main className="mx-auto min-h-screen w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <section className="rounded-3xl border border-zinc-200/70 bg-white/80 p-6 shadow-sm backdrop-blur-sm dark:border-zinc-800 dark:bg-zinc-900/60 sm:p-8">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="inline-flex items-center rounded-full border border-fuchsia-500/15 bg-fuchsia-500/[0.08] px-3 py-1 text-xs font-semibold tracking-wide text-fuchsia-700 dark:border-fuchsia-400/20 dark:bg-fuchsia-400/10 dark:text-fuchsia-300">
            Templates
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/15 bg-emerald-500/[0.08] px-3 py-1 text-[11px] font-semibold tracking-wide text-emerald-700 dark:border-emerald-400/20 dark:bg-emerald-400/10 dark:text-emerald-300">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 dark:bg-emerald-400" />
            New
          </span>
          <span className="inline-flex items-center rounded-full border border-zinc-200/80 bg-zinc-50/80 px-3 py-1 text-xs font-medium text-zinc-600 dark:border-zinc-700/80 dark:bg-zinc-800/80 dark:text-zinc-300">
            {totalTemplates} blocks
          </span>
        </div>

        <div className="mt-4 max-w-3xl space-y-3">
          <h1 className="text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100 sm:text-5xl">
            Ready-made blocks and template starters
          </h1>
          <p className="text-base text-zinc-600 dark:text-zinc-400 sm:text-lg">
            Explore larger sections and blocks you can use as templates for
            dashboards, auth flows, shops, and AI interfaces.
          </p>
        </div>
      </section>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {templateDocs.map((template, index) => (
          <Link
            key={template.slug}
            href={template.href}
            className="group block"
          >
            <Card className="relative h-full overflow-hidden border border-zinc-200/70 bg-white/80 py-0 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-zinc-300 hover:shadow-lg dark:border-zinc-800 dark:bg-zinc-900/70 dark:hover:border-zinc-700">
              <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-br from-fuchsia-500/12 via-fuchsia-500/5 to-transparent" />

              <CardHeader className="relative gap-4 border-b border-zinc-100/80 pt-5 dark:border-zinc-800/80">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex h-8 min-w-8 items-center justify-center rounded-full bg-zinc-900 px-2 text-xs font-semibold text-white dark:bg-zinc-100 dark:text-zinc-900">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="inline-flex items-center rounded-full border border-fuchsia-500/15 bg-fuchsia-500/[0.08] px-2.5 py-1 text-[11px] font-semibold tracking-wide text-fuchsia-700 dark:border-fuchsia-400/20 dark:bg-fuchsia-400/10 dark:text-fuchsia-300">
                      Template
                    </span>
                  </div>

                  <span className="rounded-full border border-zinc-200 bg-white/80 p-2 text-zinc-500 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900/80 dark:text-zinc-400 dark:group-hover:text-zinc-100">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>

                <div className="space-y-1.5">
                  <CardTitle className="text-lg font-semibold tracking-tight">
                    {template.title}
                  </CardTitle>
                  <CardDescription className="break-all text-xs sm:text-sm">
                    {template.href}
                  </CardDescription>
                </div>
              </CardHeader>

              <CardContent className="relative flex flex-1 flex-col gap-4 pt-5">
                <p className="text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                  Explore the full block structure, see the workflow, and
                  install {template.title} as a ready-made starting point.
                </p>
              </CardContent>

              <CardFooter className="justify-between border-t border-zinc-100/80 bg-zinc-50/80 dark:border-zinc-800/80 dark:bg-zinc-900/40">
                <span className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
                  Open template
                </span>
                <span className="text-xs text-zinc-500 dark:text-zinc-400">
                  Starter block
                </span>
              </CardFooter>
            </Card>
          </Link>
        ))}
      </div>
    </main>
  );
}
