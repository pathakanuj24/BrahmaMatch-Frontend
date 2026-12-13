"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import Logo from "@/components/Logo";
import { safeNextPath } from "@/lib/config";
import { saveSession } from "@/lib/session";

const PHONE_RE = /^\+?[1-9]\d{9,14}$/;

const COPY = {
  login: {
    title: "Welcome back",
    subtitle: "Log in with your phone number",
    switchText: "New here?",
    switchLabel: "Create an account",
    switchHref: "/signup",
  },
  signup: {
    title: "Create your account",
    subtitle: "Sign up with your phone number. We’ll send you a one-time code.",
    switchText: "Already have an account?",
    switchLabel: "Log in",
    switchHref: "/login",
  },
};

type Mode = keyof typeof COPY;

async function postJson(url: string, body: unknown) {
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(typeof data?.error === "string" ? data.error : "Something went wrong. Please try again.");
  return data;
}

export default function AuthForm({ mode }: { mode: Mode }) {
  const copy = COPY[mode];
  const router = useRouter();
  const next = safeNextPath(useSearchParams().get("next"));

  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);

  // Clear stale profile flags so an old session can't redirect the new user.
  useEffect(() => {
    try {
      localStorage.removeItem("profileComplete");
      localStorage.removeItem("userProfile");
    } catch {
      // ignore storage errors
    }
  }, []);

  async function sendOtp(e?: React.FormEvent) {
    e?.preventDefault();
    const cleaned = phone.replace(/[\s-]/g, "");
    if (!PHONE_RE.test(cleaned)) {
      setError("Please enter a valid phone number (e.g., +919876543210)");
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const data = await postJson("/api/auth/send", { phone: cleaned });
      setPhone(cleaned);
      setOtpSent(true);
      setInfo(data?.devOtp ? `OTP sent. (dev OTP: ${data.devOtp})` : "OTP sent. Please check your phone.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to send OTP");
    } finally {
      setLoading(false);
    }
  }

  async function verifyOtp(e: React.FormEvent) {
    e.preventDefault();
    if (!/^\d{6}$/.test(otp)) {
      setError("Please enter the 6-digit OTP");
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const data = await postJson("/api/auth/verify", { phone, code: otp });
      saveSession(data.token, data.userId);
      router.replace(next);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Verification failed");
      setLoading(false);
    }
  }

  const input =
    "mt-2 w-full rounded-md border border-black/10 bg-white px-3 py-3 text-ink outline-none focus:border-maroon focus:ring-2 focus:ring-maroon/20";

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-sand px-4 py-12">
      <Logo size="lg" />

      <div className="mt-8 w-full max-w-md rounded-lg bg-white p-6 shadow-sm sm:p-8">
        <h1 className="text-center font-serif text-xl text-ink sm:text-2xl">{copy.title}</h1>
        <p className="mt-2 text-center text-sm text-ink/70">{copy.subtitle}</p>

        {!otpSent ? (
          <form onSubmit={sendOtp} noValidate>
            <label htmlFor="phone" className="mt-6 block text-sm font-medium text-ink">
              Phone number
            </label>
            <input
              id="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+91 98xxxxxxxx"
              className={input}
            />
            {error && <p className="mt-3 text-sm text-red-700" role="alert">{error}</p>}
            <button
              type="submit"
              disabled={!phone || loading}
              className="mt-6 w-full rounded-full bg-maroon py-3 font-medium text-white transition-colors hover:bg-maroon-dark disabled:opacity-60"
            >
              {loading ? "Sending…" : "Send OTP"}
            </button>
          </form>
        ) : (
          <form onSubmit={verifyOtp} noValidate>
            {info && <p className="mt-6 text-sm text-moss">{info}</p>}
            <label htmlFor="otp" className="mt-4 block text-sm font-medium text-ink">
              Enter OTP sent to {phone}
            </label>
            <input
              id="otp"
              type="text"
              inputMode="numeric"
              autoComplete="one-time-code"
              value={otp}
              onChange={(e) => setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))}
              placeholder="6-digit code"
              maxLength={6}
              className={`${input} text-center tracking-[0.4em]`}
            />
            {error && <p className="mt-3 text-sm text-red-700" role="alert">{error}</p>}
            <button
              type="submit"
              disabled={otp.length !== 6 || loading}
              className="mt-6 w-full rounded-full bg-maroon py-3 font-medium text-white transition-colors hover:bg-maroon-dark disabled:opacity-60"
            >
              {loading ? "Verifying…" : "Verify & Continue"}
            </button>
            <div className="mt-4 flex justify-between text-sm text-ink/70">
              <button
                type="button"
                onClick={() => {
                  setOtpSent(false);
                  setOtp("");
                  setError(null);
                  setInfo(null);
                }}
                className="underline underline-offset-2 hover:text-maroon"
              >
                Change number
              </button>
              <button
                type="button"
                onClick={() => sendOtp()}
                disabled={loading}
                className="underline underline-offset-2 hover:text-maroon disabled:opacity-60"
              >
                Resend OTP
              </button>
            </div>
          </form>
        )}

        <p className="mt-6 text-center text-sm text-ink/70">
          {copy.switchText}{" "}
          <Link
            href={next === "/Onboarding" ? copy.switchHref : `${copy.switchHref}?next=${encodeURIComponent(next)}`}
            className="font-medium text-maroon hover:underline"
          >
            {copy.switchLabel}
          </Link>
        </p>
        <p className="mt-4 text-center text-[11px] text-ink/50">By continuing you agree to our Terms &amp; Privacy Policy.</p>
      </div>
    </main>
  );
}
