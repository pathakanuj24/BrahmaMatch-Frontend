import Link from "next/link";
import { BRAND } from "@/lib/brand";

/** Two interlocking rings with a small stone, drawn in the brand maroon. */
function RingsMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 40" fill="none" aria-hidden="true" className={className}>
      <g stroke="currentColor" strokeWidth="2.4">
        <circle cx="17" cy="23" r="12" />
        <circle cx="31" cy="23" r="12" />
      </g>
      <path d="M13 9.5 L17 4.5 L21 9.5 L17 12 Z" fill="currentColor" />
    </svg>
  );
}

export default function Logo({ size = "md" }: { size?: "md" | "lg" }) {
  const [first, ...rest] = BRAND.name.split(" ");
  const mark = size === "lg" ? "h-10 w-12" : "h-8 w-10";
  const text = size === "lg" ? "text-lg" : "text-base";

  return (
    <Link href="/" className="inline-flex items-center gap-1.5 text-maroon" aria-label={`${BRAND.name} home`}>
      <RingsMark className={mark} />
      <span className={`font-script italic font-semibold leading-[1.15] ${text}`}>
        {first}
        <br />
        {rest.join(" ")}
      </span>
    </Link>
  );
}
