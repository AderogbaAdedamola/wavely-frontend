import type { Metadata } from "next";
import Link from "next/link";

import { AuthCard } from "@/components/auth/auth-card";
import { WaitlistVerification } from "@/components/beta/waitlist-verification";

export const metadata: Metadata = {
  title: "Confirm waitlist email",
  robots: { index: false, follow: false },
};

export default async function VerifyWaitlistPage({
  searchParams,
}: {
  searchParams: Promise<{ token?: string | string[] }>;
}) {
  const params = await searchParams;
  const token = Array.isArray(params.token) ? params.token[0] : params.token;

  return (
    <div className="relative grid min-h-svh place-items-center overflow-hidden px-4 py-10">
      <div
        className="console-grid pointer-events-none absolute inset-0 -z-10"
        aria-hidden="true"
      />
      <AuthCard
        title="Confirm your waitlist email"
        description="One last step to put your request in line."
        footer={
          <>
            Back to{" "}
            <Link
              href="/waitlist"
              className="font-medium text-foreground underline underline-offset-4 hover:text-primary"
            >
              the waitlist
            </Link>
          </>
        }
      >
        <WaitlistVerification token={token ?? null} />
      </AuthCard>
    </div>
  );
}
