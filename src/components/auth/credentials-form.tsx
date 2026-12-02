"use client";

import { useState } from "react";
import Link from "next/link";
import {
  CheckCircle2Icon,
  EyeIcon,
  EyeOffIcon,
  Loader2Icon,
} from "lucide-react";

import { useAuth } from "@/components/providers/auth-provider";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { BetaAccessStatus } from "@/lib/types";

export function CredentialsForm({ mode }: { mode: "login" | "register" }) {
  const { login, register } = useAuth();
  const isLogin = mode === "login";

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [emailUpdatesOptIn, setEmailUpdatesOptIn] = useState(false);
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [registeredMessage, setRegisteredMessage] = useState<string | null>(null);
  const [registeredBetaStatus, setRegisteredBetaStatus] =
    useState<BetaAccessStatus | undefined>();

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (!isLogin && password !== confirmPassword) {
      setError("Those passwords don't match.");
      return;
    }

    setLoading(true);
    try {
      if (isLogin) {
        // On success the auth provider redirects; keep the button busy meanwhile.
        await login(email.trim(), password);
      } else {
        // Registration doesn't sign you in — it sends a verification email and
        // returns a confirmation message. Show it and point the way to sign in.
        const result = await register(
          name.trim(),
          email.trim(),
          password,
          confirmPassword,
          emailUpdatesOptIn,
        );
        setRegisteredMessage(result.message);
        setRegisteredBetaStatus(result.betaAccessStatus);
        setLoading(false);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
      setLoading(false);
    }
  }

  // Register success: the account exists but must verify its email before it can
  // do anything, so we don't have a session — send them to sign in afterwards.
  if (registeredMessage) {
    return (
      <div className="space-y-4">
        <Alert>
          <CheckCircle2Icon className="size-4" />
          <AlertDescription>{registeredMessage}</AlertDescription>
        </Alert>
        <p className="text-sm text-muted-foreground">
          {registeredBetaStatus === "pending_review"
            ? "Your beta application is waiting for review. Verify your email from the link we sent, then sign in to check your application."
            : registeredBetaStatus === "waitlisted"
              ? "Your application is on the waitlist. Verify your email from the link we sent. If your access is approved, sign in with this same account."
              : "Check your inbox (and spam) for the verification link, then sign in."}
        </p>
        <Button asChild size="lg" className="w-full">
          <Link href="/login">Continue to sign in</Link>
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

      {!isLogin && (
        <div className="space-y-1.5">
          <Label htmlFor="name">Name</Label>
          <Input
            id="name"
            name="name"
            autoComplete="name"
            autoFocus
            required
            minLength={2}
            maxLength={50}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Alice"
          />
        </div>
      )}

      <div className="space-y-1.5">
        <Label htmlFor="email">Email</Label>
        <Input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          autoFocus={isLogin}
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="alice@example.com"
        />
      </div>

      <div className="space-y-1.5">
        <div className="flex items-center justify-between">
          <Label htmlFor="password">Password</Label>
          {isLogin && (
            <Link
              href="/forgot-password"
              className="text-xs text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
            >
              Forgot password?
            </Link>
          )}
        </div>
        <div className="relative">
          <Input
            id="password"
            name="password"
            type={show ? "text" : "password"}
            autoComplete={isLogin ? "current-password" : "new-password"}
            required
            minLength={isLogin ? undefined : 8}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            className="pr-9"
          />
          <button
            type="button"
            onClick={() => setShow((s) => !s)}
            aria-label={show ? "Hide password" : "Show password"}
            className="absolute inset-y-0 right-0 grid w-9 place-items-center text-muted-foreground hover:text-foreground"
          >
            {show ? (
              <EyeOffIcon className="size-4" />
            ) : (
              <EyeIcon className="size-4" />
            )}
          </button>
        </div>
      </div>

      {!isLogin && (
        <div className="space-y-1.5">
          <Label htmlFor="confirmPassword">Confirm password</Label>
          <Input
            id="confirmPassword"
            name="confirmPassword"
            type={show ? "text" : "password"}
            autoComplete="new-password"
            required
            minLength={8}
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="••••••••"
          />
          <p className="text-xs text-muted-foreground">
            Use at least 8 characters.
          </p>
        </div>
      )}

      {!isLogin && (
        <div className="space-y-4 rounded-lg border border-border/70 bg-muted/30 p-3">
          <label className="flex items-start gap-3 text-sm leading-5">
            <input
              type="checkbox"
              name="acceptTerms"
              checked={acceptedTerms}
              onChange={(event) => setAcceptedTerms(event.target.checked)}
              required
              className="mt-0.5 size-4 shrink-0 accent-primary"
            />
            <span>
              I agree to the{" "}
              <Link
                href="/terms"
                target="_blank"
                rel="noreferrer"
                className="font-medium underline underline-offset-4 hover:text-primary"
              >
                Terms and Conditions
              </Link>{" "}
              and acknowledge the{" "}
              <Link
                href="/privacy"
                target="_blank"
                rel="noreferrer"
                className="font-medium underline underline-offset-4 hover:text-primary"
              >
                Privacy Policy
              </Link>
              .
            </span>
          </label>
          <label className="flex items-start gap-3 text-sm leading-5 text-muted-foreground">
            <input
              type="checkbox"
              name="emailUpdatesOptIn"
              checked={emailUpdatesOptIn}
              onChange={(event) =>
                setEmailUpdatesOptIn(event.target.checked)
              }
              className="mt-0.5 size-4 shrink-0 accent-primary"
            />
            <span>
              Email me occasional product updates and tips. This is optional
              and can be changed later in Settings.
            </span>
          </label>
        </div>
      )}

      <Button type="submit" size="lg" className="w-full" disabled={loading}>
        {loading && <Loader2Icon className="animate-spin" />}
        {isLogin ? "Sign in" : "Create account"}
      </Button>
    </form>
  );
}
