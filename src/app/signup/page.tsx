import type { Metadata } from "next";
import { Suspense } from "react";
import AuthForm from "@/components/auth/AuthForm";

export const metadata: Metadata = { title: "Sign up" };

export default function SignupPage() {
  // New users verify their phone, then land on /Onboarding to build their profile.
  return (
    <Suspense>
      <AuthForm mode="signup" />
    </Suspense>
  );
}
