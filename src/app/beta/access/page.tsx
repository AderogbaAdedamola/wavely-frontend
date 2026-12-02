import type { Metadata } from "next";

import { BetaAccessNotice } from "@/components/beta/beta-access-notice";
import type { BetaAccessStatus } from "@/lib/types";

export const metadata: Metadata = {
  title: "Beta access",
  robots: { index: false, follow: false },
};

const ACCESS_STATUSES = [
  "pending_review",
  "waitlisted",
  "blocked",
] as const satisfies readonly BetaAccessStatus[];

function isAccessStatus(
  status: string | undefined,
): status is (typeof ACCESS_STATUSES)[number] {
  return ACCESS_STATUSES.some((value) => value === status);
}

export default async function BetaAccessPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string | string[] }>;
}) {
  const params = await searchParams;
  const status = Array.isArray(params.status)
    ? params.status[0]
    : params.status;
  return (
    <BetaAccessNotice
      status={isAccessStatus(status) ? status : "pending_review"}
      supportEmail={process.env.NEXT_PUBLIC_SUPPORT_EMAIL}
    />
  );
}
