"use client";

import { useEffect, useState } from "react";
import CTAButton from "@/components/CTAButton";
import VideoPlayer from "@/components/VideoPlayer";

type HeroProps = {
  twitchUrl: string;
  discordUrl: string;
  initialIsLive: boolean;
};

function ModeChip({ children }: { children: string }) {
  return <span className="hud-chip">{children}</span>;
}

export default function Hero({ twitchUrl, discordUrl, initialIsLive }: HeroProps) {
  const [isLive, setIsLive] = useState<boolean>(initialIsLive);

  useEffect(() => {
    let cancelled = false;

    async function refreshLiveStatus() {
      try {
        const response = await fetch("/api/live-status", {
          cache: "no-store"
        });

        if (!response.ok) {
          return;
        }

        const data = (await response.json()) as { isLive?: boolean };

        if (!cancelled && typeof data.isLive === "boolean") {
          setIsLive(data.isLive);
        }
      } catch {
        // Keep the last known state if the check fails.
      }
    }

    const intervalId = window.setInterval(refreshLiveStatus, 60000);

    refreshLiveStatus();

    return () => {
      cancelled = true;
      window.clearInterval(intervalId);
    };
  }, []);

  return (
    <section className="relative h-full">
      <div className="mx-auto h-full max-w-7xl animate-reveal [animation-delay:120ms]">
        <div className="hud-frame flex h-full flex-col overflow-hidden rounded-[2rem] sm:rounded-[2.4rem]">
          <div className="flex flex-col gap-3 border-b border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.06),rgba(255,255,255,0.015))] px-4 py-3 sm:px-5 lg:flex-row lg:items-center lg:justify-between lg:py-4">
            <div className="min-w-0 space-y-1.5 lg:pl-1">
              <p className="brand-gradient font-display text-lg font-black uppercase leading-none tracking-[0.12em] sm:text-xl lg:text-[1.58rem] xl:text-[1.68rem]">
                The Vibe Life
              </p>
              <p className="text-[9px] font-semibold uppercase tracking-[0.34em] text-zinc-400 sm:text-[10px] lg:text-[9px] xl:text-[10px]">
                Play. Build. Profit.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 lg:justify-end">
              <ModeChip>Live Mode</ModeChip>
              <ModeChip>Build Mode</ModeChip>
              <CTAButton href={discordUrl} variant="secondary" className="px-4 py-2">
                Join the Squad
              </CTAButton>
            </div>
          </div>

          <div className="relative flex-1 min-h-0 p-2.5 sm:p-3 lg:p-4">
            <div className="grid h-full gap-3 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:items-center lg:gap-4 lg:pt-3 xl:grid-cols-[minmax(0,0.95fr)_minmax(0,2.05fr)]">
              <div className="hud-panel order-2 flex flex-col overflow-hidden rounded-[1.45rem] border-white/[0.08] p-4 transition-all duration-300 sm:p-5 lg:order-1 lg:min-h-0 lg:translate-x-3 lg:self-center lg:justify-center lg:bg-black/[0.46] lg:px-5 lg:py-[1.15rem] xl:px-6">
                <h1 className="font-display font-bold uppercase leading-[0.98] tracking-[0.02em] text-white">
                  <span className="block text-[1.32rem] sm:text-[1.45rem] lg:text-[1.28rem] xl:text-[1.4rem]">
                    Play live
                  </span>
                  <span className="brand-gradient block whitespace-nowrap text-[1.18rem] tracking-[0.01em] sm:text-[1.3rem] lg:text-[1.14rem] xl:text-[1.24rem]">
                    Build in public
                  </span>
                </h1>

                <p className="mt-3 max-w-[34ch] text-[13px] leading-5 text-zinc-300 sm:text-[14px] lg:text-[12px] xl:text-[13px]">
                  A live digital hangout for gaming, creative hacking, and building in public.
                </p>

                <p className="mt-2 max-w-[34ch] text-[13px] leading-5 text-zinc-400 sm:text-[14px] lg:text-[12px] xl:text-[13px]">
                  {isLive
                    ? "Join Twitch for the stream, the build session, and the conversation live."
                    : "Offline right now; the playlist keeps the room warm until the next stream."}
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <CTAButton href={twitchUrl} className="px-4 text-[9px]">
                    Join the Conversation
                  </CTAButton>
                  {!isLive ? (
                    <a
                      href={discordUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-zinc-300 transition-all duration-300 hover:border-white/20 hover:bg-white/[0.07]"
                    >
                      Join the Crew
                      <span aria-hidden>-&gt;</span>
                    </a>
                  ) : null}
                </div>
              </div>

              <div className="relative order-1 min-h-[14rem] lg:order-2 lg:flex lg:min-h-0 lg:items-center lg:justify-end">
                <VideoPlayer
                  isLive={isLive}
                  className="rounded-[1.55rem] border-white/[0.15] lg:mx-0 lg:w-full lg:max-w-none"
                />

                <div className="pointer-events-none absolute bottom-2 left-3 right-3 hidden items-center justify-between gap-2 text-[9px] font-semibold uppercase tracking-[0.34em] text-zinc-500 lg:flex">
                  <span>Live digital hangout / cinematic presence</span>
                  <span>{isLive ? "Twitch feed active" : "YouTube fallback active"}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
