const TWITCH_UPTIME_URL = "https://decapi.me/twitch/uptime/The_Vibe_Life";

export type LiveStatus = {
  isLive: boolean;
  checkedAt: string;
  source: "decapi";
};

export async function getLiveStatus(): Promise<LiveStatus> {
  try {
    const response = await fetch(TWITCH_UPTIME_URL, {
      cache: "no-store",
      headers: {
        Accept: "text/plain"
      }
    });

    const text = (await response.text()).trim().toLowerCase();
    const isLive = response.ok && text.length > 0 && !text.includes("offline") && !text.includes("not found");

    return {
      isLive,
      checkedAt: new Date().toISOString(),
      source: "decapi"
    };
  } catch {
    return {
      isLive: false,
      checkedAt: new Date().toISOString(),
      source: "decapi"
    };
  }
}
