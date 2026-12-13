import Image from "next/image";
import Link from "next/link";

// Couple photos for the running strip under the headline (public/).
const PHOTOS = [
  { src: "/c3.png", alt: "Couple walking hand in hand through a palace courtyard" },
  { src: "/c4.png", alt: "Smiling couple waving at the camera" },
  { src: "/c1.png", alt: "Bride and groom celebrating at their wedding" },
  { src: "/c2.png", alt: "Couple in traditional outfits walking together" },
];

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-paper pb-16 pt-14 sm:pb-24 sm:pt-20">
      <div className="mx-auto max-w-4xl px-5 text-center">
        <h1 className="font-serif text-balance text-[26px] leading-snug text-ink sm:text-[34px]">
          Create Your Story with Someone Who Truly Gets You
        </h1>
        <p className="mt-4 text-sm text-ink/90 sm:text-base">
          &ldquo;Find your life partner within your own values, traditions, and trust&rdquo;
        </p>
        <Link
          href="/signup"
          className="mt-8 inline-block rounded-full bg-maroon px-9 py-3 text-sm font-medium text-white shadow-sm transition-colors hover:bg-maroon-dark"
        >
          Find Your Partner
        </Link>
      </div>

      {/* Running photo strip */}
      <div className="relative mt-12 sm:mt-16">
        {/* soft grey glow behind the strip */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-1/2 h-[140%] -translate-y-1/2 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.07),transparent_65%)]"
        />
        <div className="marquee relative overflow-hidden" style={{ ["--marquee-duration" as string]: "35s" }}>
          <ul className="marquee-track gap-4 sm:gap-6">
            {[...PHOTOS, ...PHOTOS, ...PHOTOS, ...PHOTOS].map((p, i) => (
              <li
                key={i}
                aria-hidden={i >= PHOTOS.length}
                className="relative h-[230px] w-[200px] shrink-0 overflow-hidden rounded-md sm:h-[320px] sm:w-[280px]"
              >
                <Image
                  src={p.src}
                  alt={i < PHOTOS.length ? p.alt : ""}
                  fill
                  sizes="280px"
                  priority={i < 4}
                  className="object-cover"
                />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
