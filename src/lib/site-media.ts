import cover from "@/assets/fluorite-cover.png.asset.json";
import video from "@/assets/fluorite-login.mp4.asset.json";
import poster from "@/assets/fluorite-video-poster.jpg.asset.json";

// Absolute asset URLs also work when the app is exported to Vercel.
const assetOrigin = "https://reference-match-welcome.lovable.app";
export const coverUrl = new URL(cover.url, assetOrigin).href;
export const videoUrl = new URL(video.url, assetOrigin).href;
export const posterUrl = new URL(poster.url, assetOrigin).href;
export const siteDescription = "FLUORITE | PROXY\n\nInstant installation with a one-time payment via valid credit card. Compatible with Free Fire (2026–2027).\n\n• IPA / OBB9";
