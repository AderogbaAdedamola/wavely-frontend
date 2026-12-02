import type { Metadata } from "next";
import Link from "next/link";

import { LandingFooter } from "@/components/landing/landing-footer";
import { LandingNav } from "@/components/landing/landing-nav";
import { WaitlistForm } from "@/components/beta/waitlist-form";

export const metadata: Metadata = {
  title: "Join the beta waitlist",
  description:
    "Request a place on the Wavely beta waitlist and confirm your email to be considered for access.",
  alternates: { canonical: "/waitlist" },
};

export default function WaitlistPage() {
  return (
    <div className="flex min-h-svh flex-col bg-background">
      <LandingNav />
      <main className="relative flex flex-1 items-center overflow-hidden px-4 py-14 sm:px-6">
        <div
          className="console-grid pointer-events-none absolute inset-0 -z-10 opacity-70"
          aria-hidden="true"
        />
        <div className="mx-auto grid w-full max-w-5xl gap-10 lg:grid-cols-[1fr_0.85fr] lg:items-center">
          <section>
            <p className="eyebrow">Early access · Wavely</p>
            <h1 className="mt-4 max-w-xl font-display text-4xl font-semibold tracking-tight sm:text-5xl">
              Get in line for a clearer way to run WhatsApp.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-muted-foreground">
              Request a place on the beta waitlist. Confirm your email first;
              we’ll review verified requests as places become available.
            </p>
            <ol className="mt-8 grid gap-4 border-l border-border pl-5 text-sm sm:max-w-md">
              <li>
                <span className="font-medium text-foreground">01 · Request</span>
                <p className="mt-1 text-muted-foreground">
                  Enter the email you want to use for Wavely.
                </p>
              </li>
              <li>
                <span className="font-medium text-foreground">02 · Confirm</span>
                <p className="mt-1 text-muted-foreground">
                  Open the confirmation link we send. A verified email is needed
                  before your request can be reviewed.
                </p>
              </li>
              <li>
                <span className="font-medium text-foreground">03 · Get approved</span>
                <p className="mt-1 text-muted-foreground">
                  If approved, create an account with this same email. Waitlist
                  approval never creates an account for you.
                </p>
              </li>
            </ol>
            <p className="mt-7 text-sm text-muted-foreground">
              Already have an account?{" "}
              <Link
                href="/login"
                className="font-medium text-foreground underline underline-offset-4"
              >
                Sign in
              </Link>
              . Creating an account submits a separate beta application.
            </p>
          </section>

          <section
            aria-labelledby="waitlist-form-heading"
            className="relative rounded-2xl bg-card p-5 ring-1 ring-foreground/10 sm:p-7"
          >
            <div className="absolute inset-x-0 top-0 h-1 rounded-t-2xl bg-primary" />
            <p className="eyebrow">The waiting room</p>
            <h2
              id="waitlist-form-heading"
              className="mt-2 font-display text-2xl font-semibold tracking-tight"
            >
              Request a place
            </h2>
            <p className="mt-2 mb-6 text-sm leading-6 text-muted-foreground">
              We’ll send a one-time email link so we know the address belongs to
              you.
            </p>
            <WaitlistForm />
          </section>
        </div>
      </main>
      <LandingFooter />
    </div>
  );
}
