"use client";

import { useState } from "react";
import { CheckCircle2Icon, Loader2Icon, ShieldCheckIcon } from "lucide-react";
import Link from "next/link";

import * as betaApi from "@/lib/api/beta";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";

export function WaitlistVerification({ token }: { token: string | null }) {
  const [loading, setLoading] = useState(false);
  const [verified, setVerified] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onVerify() {
    if (!token) return;
    setLoading(true);
    setError(null);
    try {
      await betaApi.verifyBetaWaitlist(token);
      setVerified(true);
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "This confirmation link could not be used. Request a new one.",
      );
    } finally {
      setLoading(false);
    }
  }

  if (verified) {
    return (
      <div className="space-y-4">
        <Alert>
          <CheckCircle2Icon className="size-4" />
          <AlertTitle>Email confirmed</AlertTitle>
          <AlertDescription>
            You’re on the Wavely waitlist. This confirms your email but does not
            create an account or give access to the console.
          </AlertDescription>
        </Alert>
        <p className="text-sm leading-6 text-muted-foreground">
          If your request is approved, create an account with this same email
          address. If you already registered before approval, sign in with that
          account after your access is approved.
        </p>
        <Button asChild size="lg" className="w-full">
          <Link href="/welcome">Return to Wavely</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {error && (
        <Alert variant="destructive">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}
      {!token ? (
        <Alert variant="destructive">
          <AlertTitle>Confirmation link is incomplete</AlertTitle>
          <AlertDescription>
            Open the full link from your email or request a new waitlist email.
          </AlertDescription>
        </Alert>
      ) : (
        <>
          <div className="flex items-start gap-3 rounded-lg bg-muted/50 p-4 text-sm leading-6">
            <ShieldCheckIcon className="mt-0.5 size-4 shrink-0 text-primary" />
            <p className="text-muted-foreground">
              Confirm that you own this email address to finish joining the
              waitlist. The link can only be used once.
            </p>
          </div>
          <Button
            size="lg"
            className="w-full"
            onClick={onVerify}
            disabled={loading}
          >
            {loading && <Loader2Icon className="animate-spin" />}
            Confirm my email
          </Button>
        </>
      )}
      <Button asChild variant="outline" className="w-full">
        <Link href="/waitlist">Request another confirmation email</Link>
      </Button>
    </div>
  );
}
