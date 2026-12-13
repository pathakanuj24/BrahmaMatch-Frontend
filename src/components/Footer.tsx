import Link from "next/link";
import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone, Twitter } from "lucide-react";
import Logo from "@/components/Logo";
import { BRAND } from "@/lib/brand";

const QUICK_LINKS = [
  { href: "/#about", label: "About Us" },
  { href: "/#about", label: "How It Works" },
  { href: "/#stories", label: "Success Stories" },
  { href: "/#faqs", label: "FAQs" },
  { href: "#contact", label: "Contact" },
];

const SUPPORT_LINKS = [
  { href: "#", label: "Privacy Policy" },
  { href: "#", label: "Terms & Conditions" },
  { href: `mailto:${BRAND.email}`, label: "Help & Support" },
];

const SOCIAL = [
  { href: BRAND.social.linkedin, label: "LinkedIn", Icon: Linkedin },
  { href: BRAND.social.twitter, label: "Twitter", Icon: Twitter },
  { href: BRAND.social.facebook, label: "Facebook", Icon: Facebook },
  { href: BRAND.social.instagram, label: "Instagram", Icon: Instagram },
];

function ColumnHeading({ children }: { children: React.ReactNode }) {
  return (
    <h4 className="inline-block border-b-2 border-ink/60 pb-1.5 text-[13px] font-medium text-ink">{children}</h4>
  );
}

export default function Footer() {
  return (
    <footer id="contact" className="scroll-mt-20 bg-sand">
      <div className="mx-auto max-w-[1200px] px-5 pt-12 sm:px-8 sm:pt-14">
        <div className="grid gap-10 lg:grid-cols-[1fr_auto]">
          {/* Brand */}
          <div className="flex flex-col items-center lg:items-start">
            <div className="lg:pl-16">
              <Logo size="lg" />
            </div>
            <p className="mt-5 text-lg font-semibold italic text-ink">&ldquo;{BRAND.tagline}&rdquo;</p>
          </div>

          {/* Link columns */}
          <div className="grid grid-cols-2 gap-x-10 gap-y-8 sm:grid-cols-3 lg:gap-x-16">
            <div>
              <ColumnHeading>Quick Links</ColumnHeading>
              <ul className="mt-4 space-y-2.5 text-[13px] text-ink/90">
                {QUICK_LINKS.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} className="hover:text-maroon">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <ColumnHeading>Support</ColumnHeading>
              <ul className="mt-4 space-y-2.5 text-[13px] text-ink/90">
                {SUPPORT_LINKS.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} className="hover:text-maroon">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <ColumnHeading>Contact Info</ColumnHeading>
              <ul className="mt-4 space-y-2.5 text-[13px] text-ink/90">
                <li className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 fill-ink text-ink" aria-hidden="true" />
                  <a href={`tel:${BRAND.phone.replace(/\s/g, "")}`} className="hover:text-maroon">
                    {BRAND.phone}
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-ink" aria-hidden="true" />
                  <a href={`mailto:${BRAND.email}`} className="hover:text-maroon">
                    {BRAND.email}
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-ink" aria-hidden="true" />
                  <span>
                    {BRAND.address.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center gap-4 border-t border-ink/10 py-5 sm:flex-row sm:justify-between">
          <p className="text-xs text-ink/80">
            {BRAND.name.replace(" ", "")} © {new Date().getFullYear()}. All rights reserved.
          </p>
          <ul className="flex items-center gap-8">
            {SOCIAL.map(({ href, label, Icon }) => (
              <li key={label}>
                <a href={href} aria-label={label} className="text-moss transition-colors hover:text-maroon">
                  <Icon className="h-5 w-5" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
