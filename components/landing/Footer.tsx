"use client";

import Link from "next/link";
import { Github, Twitter, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="mx-auto max-w-7xl px-6 pb-16">
      <div className="rounded-3xl border border-zinc-200/70 bg-white/80 p-8 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/60">

        {/* Top */}
        <div className="grid gap-10 md:grid-cols-4">

          {/* Brand */}
          <div>
            <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
              Codex UI
            </h2>
            <p className="mt-3 text-sm text-zinc-500 dark:text-zinc-400">
              A curated collection of premium UI components built with
              Tailwind CSS and shadcn/ui for modern applications.
            </p>
          </div>

          {/* Product */}
          <div>
            <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
              Product
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-zinc-500 dark:text-zinc-400">
              <li>
                <Link href="/docs" className="hover:text-zinc-900 dark:hover:text-zinc-100">
                  Documentation
                </Link>
              </li>
              <li>
                <Link href="/components" className="hover:text-zinc-900 dark:hover:text-zinc-100">
                  Components
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="hover:text-zinc-900 dark:hover:text-zinc-100">
                  Pricing
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
              Resources
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-zinc-500 dark:text-zinc-400">
              <li>
                <Link href="/blog" className="hover:text-zinc-900 dark:hover:text-zinc-100">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/changelog" className="hover:text-zinc-900 dark:hover:text-zinc-100">
                  Changelog
                </Link>
              </li>
              <li>
                <Link href="/support" className="hover:text-zinc-900 dark:hover:text-zinc-100">
                  Support
                </Link>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
              Connect
            </h3>

            <div className="mt-4 flex gap-3">

              <Link
                href="#"
                className="rounded-full border border-zinc-200 p-2 hover:bg-zinc-100 dark:border-zinc-800 dark:hover:bg-zinc-800"
              >
                <Github className="h-4 w-4" />
              </Link>

              <Link
                href="#"
                className="rounded-full border border-zinc-200 p-2 hover:bg-zinc-100 dark:border-zinc-800 dark:hover:bg-zinc-800"
              >
                <Twitter className="h-4 w-4" />
              </Link>

              <Link
                href="#"
                className="rounded-full border border-zinc-200 p-2 hover:bg-zinc-100 dark:border-zinc-800 dark:hover:bg-zinc-800"
              >
                <Mail className="h-4 w-4" />
              </Link>

            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-10 border-t border-zinc-200 pt-6 text-sm text-zinc-500 dark:border-zinc-800 dark:text-zinc-400 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© {new Date().getFullYear()} Codex UI. All rights reserved.</p>

          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-zinc-900 dark:hover:text-zinc-100">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-zinc-900 dark:hover:text-zinc-100">
              Terms
            </Link>
          </div>
        </div>

      </div>
    </footer>
  );
}