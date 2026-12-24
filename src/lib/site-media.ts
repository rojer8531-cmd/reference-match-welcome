import demonstration from "@/assets/fluorite-demonstration.mp4.asset.json";
import demonstrationPoster from "@/assets/fluorite-demonstration-poster.jpg.asset.json";
import city from "@/assets/fluorite-city.png.asset.json";
import cover from "@/assets/fluorite-cover.png.asset.json";
import video from "@/assets/fluorite-login.mp4.asset.json";
import poster from "@/assets/fluorite-video-poster.jpg.asset.json";

// Absolute asset URLs also work when the app is exported to Vercel.
const assetOrigin = "https://reference-match-welcome.lovable.app";
export const demonstrationVideoUrl = new URL(demonstration.url, assetOrigin).href;
export const demonstrationPosterUrl = new URL(demonstrationPoster.url, assetOrigin).href;
export const loginBackgroundUrl = new URL(city.url, assetOrigin).href;
export const coverUrl = new URL(cover.url, assetOrigin).href;
export const videoUrl = new URL(video.url, assetOrigin).href;
export const posterUrl = new URL(poster.url, assetOrigin).href;
export const siteDescription = "FLUORITE | PROXY\n\nInstant installation with a one-time payment via valid credit card. Compatible with Free Fire (2026–2027).\n\n• IPA / OBB9";
