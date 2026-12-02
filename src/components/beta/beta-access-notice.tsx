"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  CheckCircle2Icon,
  Clock3Icon,
  Loader2Icon,
  ShieldAlertIcon,
  UsersRoundIcon,
} from "lucide-react";

import { useAuth } from "@/components/providers/auth-provider";
import { AuthCard } from "@/components/auth/auth-card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import type { BetaAccessStatus } from "@/lib/types";

const ACCESS_COPY: Record<
  Exclude<BetaAccessStatus, "approved">,
  { title: string; description: string; icon: typeof Clock3Icon }
> = {
  pending_review: {
    title: "Your application is being reviewed",
    description:
      "Your email is verified and your beta application is in the review queue. Check back here later; approval will unlock your account.",
    icon: Clock3Icon,
  },
  waitlisted: {
    title: "You’re on the waitlist",
    description:
      "There isn’t a beta place available for your application yet. If your place is approved, sign in with this same account to continue.",
    icon: UsersRoundIcon,
  },
  blocked: {
    title: "Beta access isn’t available",
    description:
      "This application was not approved for beta access. Contact Wavely support if you believe this decision was made in error.",
    icon: ShieldAlertIcon,
  },
};

export function BetaAccessNotice({
  status,
  supportEmail,
}: {
  status: Exclude<BetaAccessStatus, "approved">;
  supportEmail?: string;
}) {
  const { isAuthenticated, refreshUser, logout } = useAuth();
  const router = useRouter();
  const [checking, setChecking] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [currentStatus, setCurrentStatus] = useState(status);
  const content = ACCESS_COPY[currentStatus];
  const Icon = content.icon;

  async function recheck() {
    if (!isAuthenticated) return;
    setChecking(true);
    setMessage(null);
    setError(null);
    try {
      const user = await refreshUser();
      if (user.beta_access_status === "approved" || !user.beta_access_status) {
        router.replace("/");
        return;
      }
      setCurrentStatus(user.beta_access_status);
      setMessage(
        user.beta_access_status === "pending_review"
          ? "Your application is still being reviewed."
          : user.beta_access_status === "waitlisted"
            ? "Your application is still on the waitlist."
            : "Your beta access status has not changed.",
      );
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "We couldn't check your access just now.",
      );
    } finally {
      setChecking(false);
    }
  }

  return (
    <div className="grid min-h-svh place-items-center px-4 py-10">
      <AuthCard
        title={content.title}
        description="Wavely beta access"
        footer={
          isAuthenticated ? (
            <button
              type="button"
              onClick={logout}
              className="font-medium text-foreground underline underline-offset-4 hover:text-primary"
            >
              Sign out
            </button>
          ) : (
            <a
              href="/login"
              className="font-medium text-foreground underline underline-offset-4 hover:text-primary"
            >
              Sign in
            </a>
          )
        }
      >
        <div className="space-y-4">
          <div className="flex items-start gap-3 rounded-lg border border-border bg-muted/40 p-4">
            <Icon className="mt-0.5 size-5 shrink-0 text-primary" />
            <p className="text-sm leading-6 text-muted-foreground">
              {content.description}
            </p>
          </div>
          {error && (
            <Alert variant="destructive">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}
          {message && (
            <Alert>
              <CheckCircle2Icon className="size-4" />
              <AlertDescription>{message}</AlertDescription>
            </Alert>
          )}
          {isAuthenticated && (
            <Button
              size="lg"
              className="w-full"
              onClick={recheck}
              disabled={checking}
            >
              {checking && <Loader2Icon className="animate-spin" />}
              Check access again
            </Button>
          )}
          {currentStatus === "blocked" && supportEmail && (
            <Button asChild variant="outline" className="w-full">
              <a href={`mailto:${supportEmail}`}>Contact Wavely support</a>
            </Button>
          )}
        </div>
      </AuthCard>
    </div>
  );
}
