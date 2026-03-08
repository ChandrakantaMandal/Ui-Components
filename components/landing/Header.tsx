"use client";

import { ArrowUpRight, Flame, PartyPopper } from "lucide-react";
import { usePathname } from "next/navigation";
import { Link } from "next-view-transitions";
import React from "react";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "../ui/theme-toggle";

type NavItem = {
  label: string;
  href: string;
  isNew?: boolean;
};

const navItems: NavItem[] = [
  { label: "Docs", href: "/docs" },
  { label: "Components", href: "/components" },
  { label: "Templates", href: "/templates", isNew: true },
  { label: "Pricing", href: "/pricing" },
];

function isNavActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

function NavNewBadge({ active }: { active: boolean }) {
  return (
    <span
      className={cn(
        "inline-flex h-5 shrink-0 items-center rounded-full border px-1.5 text-[10px] font-semibold uppercase tracking-[0.16em]",
        active
          ? "border-white/15 bg-white/15 text-white dark:border-zinc-900/10 dark:bg-zinc-900/10 dark:text-zinc-900"
          : "border-emerald-500/15 bg-emerald-500/10 text-emerald-700 dark:border-emerald-400/15 dark:bg-emerald-500/15 dark:text-emerald-300",
      )}
    >
      New
    </span>
  );
}

const Header = () => {
  const pathname = usePathname();
  const showNavNewBadge = pathname === "/";

  return (
    <>
      {/* Header For Mobile*/}
      <div className="sm:hidden w-full p-2.5 bg-white dark:bg-black/5">
        <Link
          href="/components"
          className="flex items-center justify-center gap-2"
        >
          <span className="flex items-center gap-2">
            <PartyPopper className="w-3.5 h-3.5" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-500 via-purple-500 to-pink-500">
              Explore New Components{" "}
            </span>
          </span>
          <div className="group relative inline-flex items-center gap-2 px-2 py-2 text-sm rounded-lg bg-zinc-900 dark:bg-zinc-100 transition-colors">
            <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-fuchsia-600 via-purple-500 to-pink-400 group-hover:opacity-80 blur-sm transition-opacity duration-500 " />
            <span className="text-white dark:text-zinc-900">CodeX UI</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-white/90 dark:text-zinc-900/90" />
          </div>
        </Link>
      </div>

      <div className="sticky top-0 right-0 z-50">
        <div className="bg-white dark:bg-black/5 w-full">
          {/*Rest of the Header content*/}
          <div className="flex w-full flex-col items-center justify-center px-4 sm:px-6">
            <div
              className={`
                flex items-center justify-between 
                bg-linear-to-b from-white via-gray-50/90 to-white/90 
                dark:from-zinc-900/90 dark:via-zinc-800/90 dark:to-zinc-900/90 
                shadow-[0_2px_20px_-2px _rgba(0,0,0,0.1,)] 
                backdrop-blur-md border-x border-b 
                border-[rgba(230,230,230,0.7)] dark:border-[rgba(70,70,70,0.7)]
                relative w-full max-w-[1200px] overflow-hidden
                rounded-b-[28px] px-4 py-2.5
                transition-all duration-300 ease-in-out
                `}
            >
              <div className="relative z-10 flex items-center justify-between w-full gap-2">
                {/*Logo section*/}
                <div className="flex min-w-0 items-center gap-6">
                  <Link href={"/"} className="flex items-center gap-2">
                    <Flame className="w-6 h-6 text-green-500 dark:text-green-400" />
                    <span className="hidden sm:block font-semibold">
                      CodeX UI
                    </span>
                  </Link>
                  <span className="text-zinc-300 dark:text-zinc-700">|</span>
                  {/*Desktop navigation*/}
                  <div className="hidden min-w-0 items-center gap-2 sm:flex">
                    {navItems.map((item) => {
                      const active = isNavActive(pathname, item.href);

                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          className={cn(
                            "inline-flex whitespace-nowrap items-center gap-2 rounded-full px-3 py-2 text-sm transition-all duration-200",
                            active
                              ? "bg-zinc-900 text-white shadow-sm dark:bg-zinc-100 dark:text-zinc-900"
                              : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100",
                          )}
                        >
                          <span>{item.label}</span>
                          {item.isNew && showNavNewBadge ? (
                            <NavNewBadge active={active} />
                          ) : null}
                        </Link>
                      );
                    })}
                  </div>
                </div>
                {/*Right side items*/}
                <div className="hidden sm:flex items-center gap-3">
                  <span className="text-zink-300 dark:text-zink-700">|</span>
                  <ThemeToggle />
                </div>
              </div>
            </div>

            <div className="w-full sm:hidden px-4 pb-3">
              <div className="mx-auto flex max-w-[1200px] gap-2 overflow-x-auto">
                {navItems.map((item) => {
                  const active = isNavActive(pathname, item.href);

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={cn(
                        "inline-flex shrink-0 items-center gap-2 rounded-full px-3 py-2 text-sm transition-colors",
                        active
                          ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900"
                          : "bg-zinc-100 text-zinc-700 dark:bg-zinc-900 dark:text-zinc-300",
                      )}
                    >
                      <span>{item.label}</span>
                      {item.isNew && showNavNewBadge ? (
                        <NavNewBadge active={active} />
                      ) : null}
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Header;
