import Link from "next/link";
import type { Metadata } from "next";

import { AuthCard } from "@/components/auth/auth-card";
import { CredentialsForm } from "@/components/auth/credentials-form";

export const metadata: Metadata = {
  title: "Sign in",
  robots: { index: false, follow: false },
};

export default function LoginPage() {
  return (
    <AuthCard
      title="Sign in to the console"
      description="Enter your operator credentials to open the dispatch console."
      footer={
        <div className="space-y-2">
          <p>
            Don&apos;t have an account?{" "}
            <Link
              href="/register"
              className="font-medium text-foreground underline underline-offset-4 hover:text-primary"
            >
              Create one
            </Link>
          </p>
          <p>
            Review the{" "}
            <Link
              href="/terms"
              className="font-medium text-foreground underline underline-offset-4 hover:text-primary"
            >
              Terms and Conditions
            </Link>{" "}
            and{" "}
            <Link
              href="/privacy"
              className="font-medium text-foreground underline underline-offset-4 hover:text-primary"
            >
              Privacy Policy
            </Link>
            .
          </p>
        </div>
      }
    >
      <CredentialsForm mode="login" />
    </AuthCard>
  );
}
