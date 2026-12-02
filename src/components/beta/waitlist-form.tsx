"use client";

import { useState } from "react";
import { CheckCircle2Icon, Loader2Icon, MailCheckIcon } from "lucide-react";
import Link from "next/link";

import * as betaApi from "@/lib/api/beta";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function WaitlistForm() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await betaApi.joinBetaWaitlist(email.trim());
      setSubmitted(true);
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "We couldn't add you right now. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  }

  if (submitted) {
    return (
      <div className="space-y-4">
        <Alert>
          <MailCheckIcon className="size-4" />
          <AlertTitle>Check your inbox</AlertTitle>
          <AlertDescription>
            If this address can be added, we’ll send a confirmation link. Your
            email must be confirmed before Wavely can review your place on the
            waitlist.
          </AlertDescription>
        </Alert>
        <p className="text-sm text-muted-foreground">
          We show the same confirmation for every address. Check spam too, and
          use the same email when you create an account if your request is
          approved.
        </p>
        <Button
          variant="outline"
          className="w-full"
          onClick={() => setSubmitted(false)}
        >
          Use another email
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      {error && (
        <Alert variant="destructive">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}
      <div className="space-y-1.5">
        <Label htmlFor="waitlist-email">Email address</Label>
        <Input
          id="waitlist-email"
          name="email"
          type="email"
          autoComplete="email"
          autoCapitalize="none"
          spellCheck={false}
          required
          maxLength={254}
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="you@example.com"
        />
      </div>
      <Button type="submit" size="lg" className="w-full" disabled={loading}>
        {loading ? (
          <Loader2Icon className="animate-spin" />
        ) : (
          <CheckCircle2Icon />
        )}
        Request a place
      </Button>
      <p className="text-xs leading-5 text-muted-foreground">
        Joining the waitlist does not create an account or grant access. We’ll
        ask you to confirm your email before your request can be reviewed.
      </p>
      <p className="text-xs leading-5 text-muted-foreground">
        We use your email to process and confirm this request. Read the{" "}
        <Link
          href="/privacy"
          className="font-medium text-foreground underline underline-offset-4"
        >
          Privacy Policy
        </Link>
        .
      </p>
    </form>
  );
}
