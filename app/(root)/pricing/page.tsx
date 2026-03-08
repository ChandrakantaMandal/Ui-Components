"use client";

import Link from "next/link";
import { Sparkles, Check, ArrowRight } from "lucide-react";

const plans = [
  {
    name: "Starter",
    description: "Perfect for individuals starting new projects.",
    price: "₹0",
    featured: false,
    href: "#",
    cta: "Get Started",
    features: [
      "10 UI Components",
      "Basic documentation",
      "Community support",
    ],
  },
  {
    name: "Pro",
    description: "Best for developers building production apps.",
    price: "₹19",
    featured: true,
    href: "#",
    cta: "Start Pro",
    features: [
      "100+ Premium Components",
      "Full documentation",
      "Lifetime updates",
      "Priority support",
    ],
  },
  {
    name: "Team",
    description: "For teams building large applications.",
    price: "₹49",
    featured: false,
    href: "#",
    cta: "Contact Sales",
    features: [
      "Everything in Pro",
      "Team license",
      "Advanced support",
      "Private Slack channel",
    ],
  },
];

export default function PricingPage() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24">
      
      {/* Heading */}
      <div className="mx-auto max-w-2xl text-center mb-16">
        <h1 className="text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100 sm:text-5xl">
          Pricing
        </h1>
        <p className="mt-4 text-lg text-zinc-600 dark:text-zinc-400">
          Choose the perfect plan for your project.
        </p>
      </div>

      {/* Pricing Cards */}
      <div className="rounded-3xl border border-zinc-200/70 bg-white/80 p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/60 sm:p-8">
        <div className="flex items-center gap-2 text-sm font-medium text-zinc-500 dark:text-zinc-400">
          <Sparkles className="h-4 w-4 text-sky-500" />
          Custom pricing for Codex
        </div>

        <div className="mt-6 grid gap-4 xl:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={[
                "rounded-2xl border p-5 transition-all duration-200",
                plan.featured
                  ? "border-zinc-900 bg-zinc-900 text-white shadow-lg dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900"
                  : "border-zinc-200 bg-zinc-50/80 dark:border-zinc-800 dark:bg-zinc-950/60",
              ].join(" ")}
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="text-xl font-semibold">{plan.name}</h2>
                  <p
                    className={[
                      "mt-2 text-sm leading-6",
                      plan.featured
                        ? "text-white/75 dark:text-zinc-700"
                        : "text-zinc-500 dark:text-zinc-400",
                    ].join(" ")}
                  >
                    {plan.description}
                  </p>
                </div>

                {plan.featured && (
                  <span className="rounded-full border border-white/15 bg-white/10 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-white dark:border-zinc-900/10 dark:bg-zinc-900/10 dark:text-zinc-900">
                    Popular
                  </span>
                )}
              </div>

              <div className="mt-6 flex items-end gap-2">
                <span className="text-4xl font-bold tracking-tight">
                  {plan.price}
                </span>
                <span
                  className={[
                    "pb-1 text-sm",
                    plan.featured
                      ? "text-white/70 dark:text-zinc-700"
                      : "text-zinc-500 dark:text-zinc-400",
                  ].join(" ")}
                >
                  /month
                </span>
              </div>

              <div className="mt-6 space-y-3">
                {plan.features.map((feature) => (
                  <div key={feature} className="flex items-start gap-3">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500 dark:text-emerald-400" />
                    <span className="text-sm">{feature}</span>
                  </div>
                ))}
              </div>

              <Link
                href={plan.href}
                className={[
                  "mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full px-4 py-3 text-sm font-medium transition-colors",
                  plan.featured
                    ? "bg-white text-zinc-900 hover:bg-zinc-100 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:bg-zinc-800"
                    : "bg-zinc-900 text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200",
                ].join(" ")}
              >
                {plan.cta}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}