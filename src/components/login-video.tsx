import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { posterUrl, videoUrl } from "@/lib/site-media";

export function LoginVideo() {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => {
      if (preference.matches) video.current?.pause();
      else void video.current?.play().catch(() => setPlaying(false));
    };
    apply();
    preference.addEventListener("change", apply);
    return () => preference.removeEventListener("change", apply);
  }, []);
  return <>
    <video ref={video} className="login-background login-video" data-testid="login-video"
      src={videoUrl} poster={posterUrl} muted loop playsInline preload="auto"
      onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onError={() => setFailed(true)}
      aria-hidden="true" />
    <button type="button" className="video-toggle" disabled={failed} onClick={() => {
      if (playing) video.current?.pause();
      else void video.current?.play().catch(() => setPlaying(false));
    }}>{playing ? <Pause size={13} /> : <Play size={13} />}
      {failed ? "Video no disponible" : playing ? "Pausar fondo" : "Reproducir fondo"}
    </button>
  </>;
}
