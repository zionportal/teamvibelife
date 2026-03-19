type VideoPlayerProps = {
  isLive: boolean;
  className?: string;
};

const TWITCH_CHANNEL = "The_Vibe_Life";
const YOUTUBE_VIDEO_ID = "SeWSFqcerh4";
const YOUTUBE_PLAYLIST_ID = "PL3BzCytbqttMVnX1fybV5YV5DYBLdkFdJ";

export default function VideoPlayer({ isLive, className = "" }: VideoPlayerProps) {
  const twitchParent = process.env.NEXT_PUBLIC_TWITCH_PARENT ?? "localhost";

  const twitchEmbedUrl = `https://player.twitch.tv/?channel=${TWITCH_CHANNEL}&parent=${twitchParent}&autoplay=true`;
  const youtubeEmbedUrl = `https://www.youtube.com/embed/${YOUTUBE_VIDEO_ID}?list=${YOUTUBE_PLAYLIST_ID}&autoplay=1&mute=1&controls=1&rel=0&playsinline=1`;
  const containerClassName = [
    "group relative mx-auto aspect-video w-full max-w-6xl overflow-hidden rounded-[2rem] border border-white/10 bg-black shadow-neon",
    className
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={containerClassName}>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(56,189,248,0.18),transparent_28%),radial-gradient(circle_at_bottom_left,rgba(217,70,239,0.16),transparent_24%)] opacity-80" />
      <div className="screen-texture absolute inset-0 opacity-[0.22]" />

      <iframe
        src={isLive ? twitchEmbedUrl : youtubeEmbedUrl}
        title={isLive ? "The Vibe Life live stream" : "The Vibe Life fallback playlist"}
        allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
        allowFullScreen
        className="absolute inset-0 h-full w-full transition duration-500 group-hover:scale-[1.01]"
      />

      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(135deg,rgba(2,6,23,0.12),rgba(2,6,23,0.54))]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#05070d] via-[#05070d]/[0.45] to-transparent" />

      <div className="pointer-events-none absolute left-4 top-4 flex items-center gap-2 sm:left-6 sm:top-6">
        <span
          className={isLive
            ? "inline-flex items-center gap-2 rounded-full border border-orange-300/[0.35] bg-orange-400/[0.12] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.35em] text-orange-100 shadow-[0_0_18px_rgba(249,115,22,0.24)]"
            : "inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/[0.35] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.35em] text-zinc-200"
          }
        >
          <span className={isLive ? "h-2 w-2 animate-pulse rounded-full bg-orange-300" : "h-2 w-2 rounded-full bg-zinc-500"} />
          {isLive ? "Live Now" : "Offline Loop"}
        </span>
      </div>

      <div className="pointer-events-none absolute bottom-4 right-4 rounded-full border border-white/10 bg-black/[0.42] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.35em] text-zinc-200 sm:bottom-6 sm:right-6">
        {isLive ? "Signal: Twitch" : "Signal: Playlist"}
      </div>
    </div>
  );
}
