import { docs, meta } from "@/.source/server";
import { loader } from "fumadocs-core/source";
import { statusBadgesPlugin } from "fumadocs-core/source/status-badges";
import { toFumadocsSource } from "fumadocs-mdx/runtime/server";

import { icons } from "lucide-react";
import { createElement } from "react";

const statusBadgeStyles: Record<string, string> = {
  new: "ml-2 inline-flex items-center rounded-full border border-emerald-500/20 bg-emerald-500/10 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-emerald-700 dark:border-emerald-400/20 dark:bg-emerald-400/10 dark:text-emerald-300",
  beta: "ml-2 inline-flex items-center rounded-full border border-amber-500/20 bg-amber-500/10 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-amber-700 dark:border-amber-400/20 dark:bg-amber-400/10 dark:text-amber-300",
};

function renderStatusBadge(status: string) {
  const normalizedStatus = status.toLowerCase();
  const label =
    normalizedStatus.charAt(0).toUpperCase() + normalizedStatus.slice(1);

  return createElement(
    "span",
    {
      className:
        statusBadgeStyles[normalizedStatus] ??
        "ml-2 inline-flex items-center rounded-full border border-zinc-500/20 bg-zinc-500/10 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-zinc-700 dark:border-zinc-400/20 dark:bg-zinc-400/10 dark:text-zinc-300",
    },
    label,
  );
}

export const source = loader({
  baseUrl: "/docs",
  source: toFumadocsSource(docs, meta),
  plugins: [
    statusBadgesPlugin({
      renderBadge: renderStatusBadge,
    }),
  ],
  icon(icon) {
    if (!icon) {
      return createElement(icons.Library);
    }

    if (icon in icons) return createElement(icons[icon as keyof typeof icons]);
  },
});
