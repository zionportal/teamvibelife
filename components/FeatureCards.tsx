import type { ReactNode, SVGProps } from "react";
import CTAButton from "@/components/CTAButton";

type FeatureCardsProps = {
  twitchUrl: string;
  youtubeFallbackUrl: string;
  discordUrl: string;
};

type FeatureCard = {
  eyebrow: string;
  title: string;
  description: string;
  cta: string;
  href: string;
  accent: string;
  footer: string;
  kind: "mission" | "loadout" | "community";
};

function TwitchIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M4.286 2 2 7.714v11.429h4.571V22l2.857-2.857h4L22 10.571V2H4.286Zm15.429 8L16.857 12.857h-4l-2.5 2.5v-2.5H6.571V4.286h13.144V10Zm-5.143-4.286H16V10h-1.428V5.714Zm-4 0H12V10h-1.428V5.714Z" />
    </svg>
  );
}

function DiscordIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M20.317 4.369A19.791 19.791 0 0 0 15.558 3c-.206.375-.444.88-.608 1.275a18.27 18.27 0 0 0-5.9 0A13.01 13.01 0 0 0 8.442 3a19.736 19.736 0 0 0-4.76 1.37C.675 8.905-.14 13.329.268 17.69a19.94 19.94 0 0 0 5.84 2.95c.473-.647.894-1.336 1.256-2.06a12.974 12.974 0 0 1-1.978-.96c.165-.12.327-.246.483-.375 3.812 1.79 7.95 1.79 11.717 0 .159.13.321.255.486.375-.626.369-1.288.69-1.98.96.362.724.783 1.413 1.255 2.06a19.885 19.885 0 0 0 5.842-2.95c.478-5.052-.817-9.435-3.03-13.321ZM8.024 14.998c-1.14 0-2.078-1.056-2.078-2.35 0-1.294.917-2.35 2.078-2.35 1.168 0 2.097 1.066 2.078 2.35 0 1.294-.92 2.35-2.078 2.35Zm7.951 0c-1.14 0-2.078-1.056-2.078-2.35 0-1.294.917-2.35 2.078-2.35 1.168 0 2.098 1.066 2.078 2.35 0 1.294-.92 2.35-2.078 2.35Z" />
    </svg>
  );
}

function IconLink({ href, label, children }: { href: string; label: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="relative rounded-2xl border border-white/10 bg-white/[0.04] p-2.5 text-zinc-100 transition-all duration-300 hover:-translate-y-0.5 hover:border-white/20 hover:bg-white/[0.08]"
    >
      {children}
    </a>
  );
}

function PreviewPanel({
  kind,
  twitchUrl,
  discordUrl
}: {
  kind: FeatureCard["kind"];
  twitchUrl: string;
  discordUrl: string;
}) {
  if (kind === "mission") {
    return (
      <div className="screen-texture relative h-20 overflow-hidden rounded-[1rem] border border-orange-300/[0.15] bg-[radial-gradient(circle_at_50%_100%,rgba(251,146,60,0.36),transparent_34%),linear-gradient(180deg,rgba(41,22,17,0.5),rgba(7,10,16,0.95)),linear-gradient(90deg,rgba(255,255,255,0.06),transparent)] lg:h-[4.75rem]">
        <div className="absolute inset-x-0 bottom-4 h-px bg-gradient-to-r from-transparent via-orange-300/80 to-transparent" />
        <div className="absolute inset-x-6 bottom-0 h-8 bg-[radial-gradient(circle_at_50%_0,rgba(251,191,36,0.28),transparent_55%)]" />
        <div className="absolute left-4 top-4 text-[10px] font-semibold uppercase tracking-[0.32em] text-orange-100/[0.85]">
          Quest accepted
        </div>
      </div>
    );
  }

  if (kind === "loadout") {
    return (
      <div className="screen-texture relative h-20 overflow-hidden rounded-[1rem] border border-sky-300/[0.15] bg-[radial-gradient(circle_at_78%_28%,rgba(34,211,238,0.2),transparent_24%),linear-gradient(180deg,rgba(14,25,43,0.92),rgba(7,10,16,0.96))] lg:h-[4.75rem]">
        <div className="absolute inset-x-4 top-5 grid grid-cols-6 gap-1 opacity-90">
          {Array.from({ length: 24 }).map((_, index) => (
            <span
              key={index}
              className={index % 5 === 0 ? "h-2 rounded-sm bg-cyan-300/[0.85]" : "h-2 rounded-sm bg-white/[0.12]"}
            />
          ))}
        </div>
        <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between gap-4">
          <div className="h-6 w-20 rounded-md border border-white/10 bg-white/[0.06]" />
          <div className="h-8 w-16 rounded-md border border-cyan-300/25 bg-cyan-300/10" />
        </div>
      </div>
    );
  }

  return (
    <div className="screen-texture relative flex h-20 items-center justify-center overflow-hidden rounded-[1rem] border border-fuchsia-300/[0.15] bg-[radial-gradient(circle_at_50%_50%,rgba(217,70,239,0.24),transparent_28%),linear-gradient(135deg,rgba(49,18,65,0.9),rgba(7,10,16,0.95))] lg:h-[4.75rem]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(249,115,22,0.16),transparent_24%),radial-gradient(circle_at_80%_20%,rgba(56,189,248,0.18),transparent_24%)]" />
      <div className="relative flex items-center gap-3">
        <IconLink href={twitchUrl} label="Open Twitch">
          <TwitchIcon className="h-5 w-5" />
        </IconLink>
        <IconLink href={discordUrl} label="Open Discord">
          <DiscordIcon className="h-5 w-5" />
        </IconLink>
      </div>
    </div>
  );
}

export default function FeatureCards({ twitchUrl, youtubeFallbackUrl, discordUrl }: FeatureCardsProps) {
  const cards: FeatureCard[] = [
    {
      eyebrow: "Build log",
      title: "Current Mission",
      description: "What I'm building, playing, and pushing right now.",
      cta: "View Objectives",
      href: twitchUrl,
      accent: "from-orange-400/80 via-fuchsia-400/[0.55] to-transparent",
      footer: "New goals - secret projects",
      kind: "mission"
    },
    {
      eyebrow: "Behind the setup",
      title: "The Loadout",
      description: "Tools, systems, and tech behind the scenes.",
      cta: "See the Tech",
      href: youtubeFallbackUrl,
      accent: "from-sky-400/90 via-cyan-300/70 to-transparent",
      footer: "Tools - tech - skills",
      kind: "loadout"
    },
    {
      eyebrow: "Community links",
      title: "Enter My World",
      description: "Streams, community, and where we connect.",
      cta: "Connect Now",
      href: discordUrl,
      accent: "from-pink-500/90 via-fuchsia-400/75 to-transparent",
      footer: "Live streams - community",
      kind: "community"
    }
  ];

  return (
    <section className="relative h-full lg:-mt-1">
      <div className="mx-auto flex h-full max-w-6xl flex-col">
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2 px-1 text-[9px] font-semibold uppercase tracking-[0.34em] text-zinc-500 lg:mb-1.5">
          <span>Choose your portal</span>
          <span>Mission / loadout / world</span>
        </div>

        <div className="grid gap-3 lg:h-full lg:grid-cols-3">
          {cards.map((card, index) => (
            <article
              key={card.title}
              className="hud-panel group animate-reveal relative flex h-full overflow-hidden rounded-[1.35rem] p-3 transition-all duration-300 hover:-translate-y-1 hover:border-white/20 sm:p-4"
              style={{ animationDelay: `${index * 140}ms` }}
            >
              <div className={`absolute inset-x-5 top-0 h-px bg-gradient-to-r ${card.accent}`} />

              <div className="relative flex h-full flex-col">
                <span className="text-[10px] font-semibold uppercase tracking-[0.35em] text-zinc-400">
                  {card.eyebrow}
                </span>

                <h3 className="mt-2 font-display text-[1.7rem] font-bold uppercase tracking-[0.05em] text-white lg:text-[1.5rem] xl:text-[1.7rem]">
                  {card.title}
                </h3>

                <p className="mt-1.5 text-[13px] leading-5 text-zinc-300 lg:text-[12px] xl:text-[13px]">
                  {card.description}
                </p>

                <div className="mt-3">
                  <PreviewPanel kind={card.kind} twitchUrl={twitchUrl} discordUrl={discordUrl} />
                </div>

                <div className="mt-3 text-[9px] font-semibold uppercase tracking-[0.32em] text-zinc-500">
                  {card.footer}
                </div>

                <CTAButton href={card.href} variant="secondary" className="mt-3 w-full justify-center">
                  {card.cta}
                </CTAButton>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
