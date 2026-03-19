import FeatureCards from "@/components/FeatureCards";
import Hero from "@/components/Hero";
import { getLiveStatus } from "@/lib/live-status";

const liveLinks = {
  twitch: "https://www.twitch.tv/The_Vibe_Life",
  youtubeFallback:
    "https://www.youtube.com/watch?v=SeWSFqcerh4&list=PL3BzCytbqttMVnX1fybV5YV5DYBLdkFdJ",
  discord: "https://discord.gg/Sg3MF7UEec"
};

export default async function Home() {
  const liveStatus = await getLiveStatus();

  return (
    <main className="relative min-h-screen overflow-hidden bg-zinc-950 text-zinc-100 lg:h-screen">
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] [background-size:120px_120px] opacity-[0.06]" />
      <div className="absolute -top-24 left-1/2 h-[34rem] w-[34rem] -translate-x-1/2 rounded-full bg-fuchsia-500/15 blur-[140px] animate-float" />
      <div className="absolute left-0 top-1/3 h-80 w-80 rounded-full bg-sky-500/10 blur-[120px] animate-float [animation-delay:800ms]" />
      <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-pink-500/10 blur-[150px] animate-float [animation-delay:1400ms]" />

      <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-[1440px] flex-col justify-center px-4 py-4 sm:px-6 lg:h-screen lg:px-8 lg:py-3">
        <div className="flex flex-col gap-4 lg:grid lg:h-full lg:grid-rows-[minmax(0,1.5fr)_minmax(0,0.86fr)] lg:gap-3">
          <Hero
            twitchUrl={liveLinks.twitch}
            discordUrl={liveLinks.discord}
            initialIsLive={liveStatus.isLive}
          />
          <FeatureCards
            twitchUrl={liveLinks.twitch}
            youtubeFallbackUrl={liveLinks.youtubeFallback}
            discordUrl={liveLinks.discord}
          />
        </div>
      </div>
    </main>
  );
}
