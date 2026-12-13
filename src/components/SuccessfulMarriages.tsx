import Image from "next/image";

// Wedding photos for the curved running carousel (public/).
// Swap these for real couples' photos (with their permission) when you have them.
const PHOTOS = [
  { src: "/c1.png", alt: "Bride and groom celebrating at their wedding" },
  { src: "/c2.png", alt: "Couple in traditional outfits" },
  { src: "/c3.png", alt: "Couple in a palace courtyard" },
  { src: "/c4.png", alt: "Happy couple smiling together" },
];

export default function SuccessfulMarriages() {
  return (
    <section id="marriages" className="scroll-mt-20 bg-paper py-16 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <h2 className="text-xl font-medium text-ink sm:text-[22px]">Successful Marriages</h2>

        {/* The strip runs left continuously; the mask bends it into a concave "curved screen". */}
        <div
          className="marquee curved-strip mt-8 overflow-hidden sm:mt-12"
          style={{ ["--marquee-duration" as string]: "30s" }}
        >
          <ul className="marquee-track gap-4 sm:gap-5">
            {[...PHOTOS, ...PHOTOS, ...PHOTOS, ...PHOTOS].map((p, i) => (
              <li
                key={i}
                aria-hidden={i >= PHOTOS.length}
                className="relative h-[240px] w-[260px] shrink-0 overflow-hidden sm:h-[380px] sm:w-[380px]"
              >
                <Image src={p.src} alt={i < PHOTOS.length ? p.alt : ""} fill sizes="380px" className="object-cover" />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
