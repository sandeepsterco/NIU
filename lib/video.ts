// Turns any YouTube link into an embeddable URL
export function getYouTubeEmbedUrl(url: string) {
  try {
    const u = new URL(url);
    if (u.pathname.startsWith("/embed/")) return url;

    let id = "";
    if (u.hostname.includes("youtu.be")) id = u.pathname.slice(1);
    else if (u.pathname.startsWith("/shorts/")) id = u.pathname.split("/")[2];
    else id = u.searchParams.get("v") ?? "";

    return id ? `https://www.youtube.com/embed/${id}` : url;
  } catch {
    return url;
  }
}

// Priority: video_iframe -> video_url -> video
export function resolveVideo(item: {
  video_iframe: string | null;
  video_url: string | null;
  video: string | null;
}): { src: string; isEmbed: boolean } | null {
  if (item.video_iframe) return { src: getYouTubeEmbedUrl(item.video_iframe), isEmbed: true };
  if (item.video_url) return { src: item.video_url, isEmbed: false };
  if (item.video) return { src: item.video, isEmbed: false };
  return null;
}