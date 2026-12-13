import type { Metadata } from "next";
import { Suspense } from "react";
import AuthForm from "@/components/auth/AuthForm";

export const metadata: Metadata = { title: "Log in" };

export default function LoginPage() {
  // AuthForm reads ?next= via useSearchParams, which needs a Suspense boundary for static builds.
  return (
    <Suspense>
      <AuthForm mode="login" />
    </Suspense>
  );
}
