import type { Metadata } from "next";
import Link from "next/link";

import { LandingFooter } from "@/components/landing/landing-footer";
import { LandingNav } from "@/components/landing/landing-nav";
import { CommandGuide } from "@/components/guide/command-guide";

export const metadata: Metadata = {
  title: "WhatsApp Command Guide",
  description:
    "A plain-language guide to Wavely WhatsApp commands, broadcasts, schedules, lists, and access rules.",
  alternates: { canonical: "/guide" },
  openGraph: {
    title: "WhatsApp Command Guide — Wavely",
    description:
      "Learn how to use Wavely commands step by step, with practical examples and clear safety notes.",
    url: "/guide",
    type: "article",
  },
};

export default function GuidePage() {
  return (
    <div className="flex min-h-svh flex-col bg-background">
      <LandingNav />
      <main className="flex-1">
        <CommandGuide />
        <div className="mx-auto max-w-6xl px-4 pb-14 sm:px-6">
          <div className="rounded-xl border border-border bg-card p-5 sm:flex sm:items-center sm:justify-between sm:gap-6 sm:p-6">
            <div>
              <p className="eyebrow">Ready to try it?</p>
              <h2 className="mt-2 font-display text-xl font-semibold">
                Open your Wavely console
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Connect your WhatsApp line to get started.
              </p>
            </div>
            <Link
              href="/register"
              className="mt-4 inline-flex h-9 items-center justify-center rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 sm:mt-0"
            >
              Create an account
            </Link>
          </div>
        </div>
      </main>
      <LandingFooter />
    </div>
  );
}
