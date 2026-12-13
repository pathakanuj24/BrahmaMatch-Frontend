const STORIES = [
  {
    text: "I wanted someone who shares the same values. With this platform, I finally felt understood everywhere. We matched in just a month and we’re planning our engagement!",
    name: "Kavya, 28",
    location: "Jaipur",
  },
  {
    text: "The location-based suggestions helped me discover someone from my hometown. We connected instantly. Also, I felt completely safe with the platform’s privacy settings and verified profiles.",
    name: "Rohit, 32",
    location: "Udaipur",
  },
  {
    text: "Being part of a community-first matchmaking experience made all the difference. The suggestions were thoughtful, and the whole process felt more human than algorithmic.",
    name: "Sneha, 27",
    location: "Chennai",
  },
  {
    text: "I was initially skeptical about online matchmaking, but this changed my perspective. I found someone who understands me and shares my values and dreams.",
    name: "Rohit M.",
    location: "Delhi",
  },
];

function Avatar({ name }: { name: string }) {
  return (
    <span
      aria-hidden="true"
      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-maroon/10 text-sm font-medium text-maroon"
    >
      {name.charAt(0)}
    </span>
  );
}

export default function Stories() {
  return (
    <section id="stories" className="scroll-mt-20 bg-paper py-16 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <h2 className="text-xl font-medium text-ink sm:text-[22px]">Stories That Started Here</h2>

        <div className="marquee fade-edges mt-8 overflow-hidden sm:mt-10" style={{ ["--marquee-duration" as string]: "45s" }}>
          <ul className="marquee-track gap-5 sm:gap-6">
            {[...STORIES, ...STORIES].map((s, i) => (
              <li
                key={i}
                aria-hidden={i >= STORIES.length}
                className="flex w-[280px] shrink-0 flex-col justify-between rounded-sm bg-sand p-6 sm:w-[380px] sm:p-7"
              >
                <p className="text-[13px] leading-relaxed text-ink/90">&ldquo;{s.text}&rdquo;</p>
                <div className="mt-6 flex items-center gap-3">
                  <Avatar name={s.name} />
                  <div className="leading-tight">
                    <p className="text-[13px] font-medium text-ink">{s.name}</p>
                    <p className="mt-1 text-xs text-ink/70">{s.location}</p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
