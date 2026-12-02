import Link from "next/link";
import type { Metadata } from "next";

import { AuthCard } from "@/components/auth/auth-card";
import { CredentialsForm } from "@/components/auth/credentials-form";

export const metadata: Metadata = {
  title: "Create an account",
  robots: { index: false, follow: false },
};

export default function RegisterPage() {
  return (
    <AuthCard
      title="Create an operator account"
      description="Set up credentials to run your own WhatsApp line from the console."
      footer={
        <div className="space-y-2">
          <p>
            Already have an account?{" "}
            <Link
              href="/login"
              className="font-medium text-foreground underline underline-offset-4 hover:text-primary"
            >
              Sign in
            </Link>
          </p>
          <p>
            Just want to join the waitlist?{" "}
            <Link
              href="/waitlist"
              className="font-medium text-foreground underline underline-offset-4 hover:text-primary"
            >
              Request a place
            </Link>
          </p>
        </div>
      }
    >
      <CredentialsForm mode="register" />
    </AuthCard>
  );
}
