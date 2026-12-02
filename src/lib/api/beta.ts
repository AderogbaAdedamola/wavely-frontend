import { apiRequest } from "@/lib/api/client";
import { ADMIN_PAGE_SIZE } from "@/lib/api/admin";
import type {
  AdminBetaApplicationsResponse,
  AdminBetaWaitlistResponse,
  BetaApplicationDecision,
  BetaWaitlistDecision,
} from "@/lib/types";

export function joinBetaWaitlist(email: string) {
  return apiRequest<{ message?: string }>("/api/beta/waitlist", {
    method: "POST",
    body: { email },
    auth: false,
  });
}

export function verifyBetaWaitlist(token: string) {
  return apiRequest<{ success?: boolean; message?: string }>(
    "/api/beta/waitlist/verify",
    {
      method: "POST",
      body: { token },
      auth: false,
    },
  );
}

export function getAdminBetaApplications(offset: number) {
  const params = new URLSearchParams({
    limit: String(ADMIN_PAGE_SIZE),
    offset: String(offset),
  });
  return apiRequest<AdminBetaApplicationsResponse>(
    `/api/admin/beta/applications?${params}`,
  );
}

export function decideAdminBetaApplication(
  userId: number | string,
  decision: BetaApplicationDecision,
) {
  return apiRequest<{ success: boolean; userId: number | string }>(
    `/api/admin/beta/applications/${encodeURIComponent(String(userId))}`,
    {
      method: "POST",
      body: { decision },
    },
  );
}

export function getAdminBetaWaitlist(offset: number) {
  const params = new URLSearchParams({
    limit: String(ADMIN_PAGE_SIZE),
    offset: String(offset),
  });
  return apiRequest<AdminBetaWaitlistResponse>(
    `/api/admin/beta/waitlist?${params}`,
  );
}

export function decideAdminBetaWaitlistEntry(
  entryId: number | string,
  decision: BetaWaitlistDecision,
) {
  return apiRequest<{ success: boolean; entryId: number | string }>(
    `/api/admin/beta/waitlist/${encodeURIComponent(String(entryId))}`,
    {
      method: "POST",
      body: { decision },
    },
  );
}

