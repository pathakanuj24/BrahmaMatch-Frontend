import { BadgeCheck, MapPin, ShieldCheck, Users } from "lucide-react";

const FEATURES = [
  {
    Icon: BadgeCheck,
    title: "Verified Profiles",
    description: "Genuine connections, no fake profiles.",
  },
  {
    Icon: Users,
    outline: true,
    title: "Community-First Matchmaking",
    description: "Matches that understand your values and culture.",
  },
  {
    Icon: ShieldCheck,
    title: "Safe & Private Messaging",
    description: "Your information stays private. Always.",
  },
  {
    Icon: MapPin,
    title: "Location-Based Suggestions",
    description: "Find matches nearby, effortlessly.",
  },
];

export default function WhyChooseUs() {
  return (
    <section id="about" className="scroll-mt-20 bg-paper py-16 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <h2 className="text-xl font-medium text-ink sm:text-[22px]">Why Choose Us</h2>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:mt-10 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map(({ Icon, title, description, ...f }) => (
            <div key={title} className="rounded-sm bg-sand p-6 sm:p-7">
              <Icon
                className={`h-9 w-9 ${"outline" in f ? "text-moss" : "fill-moss text-sand"}`}
                strokeWidth={"outline" in f ? 2.25 : 1.75}
                aria-hidden="true"
              />
              <h3 className="mt-6 text-[15px] font-medium leading-snug text-ink">{title}</h3>
              <p className="mt-3 text-[13px] leading-relaxed text-ink/80">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
