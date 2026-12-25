import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { GithubIcon } from "@/components/login-icons";
import { coverUrl, demonstrationPosterUrl, demonstrationVideoUrl, siteDescription } from "@/lib/site-media";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Fluorite/Proxy — Demostración" },
      { name: "description", content: siteDescription },
      { property: "og:title", content: "Fluorite/Proxy — Demostración" },
      { property: "og:description", content: siteDescription },
      { property: "og:type", content: "website" },
      { property: "og:image", content: coverUrl },
      { property: "og:image:alt", content: "Fluorite | Próxy" },
      { name: "twitter:image", content: coverUrl },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: WelcomePage,
});

function WelcomePage() {
  return (
    <main className="welcome-scene">
      <div className="welcome-ambient" aria-hidden="true" />
      <div className="welcome-shell">
        <header className="welcome-header">
          <span className="welcome-eyebrow" translate="no">FLUORITE EXPERIENCE</span>
          <h1 translate="no">Fluorite<span>/proxy</span></h1>
          <p className="welcome-description notranslate" lang="en" translate="no">
            Instant installation with a one-time payment via valid credit card. Compatible with Free Fire (2026–2027).
          </p>
          <p className="welcome-formats notranslate" lang="en" translate="no">• IPA / OBB9</p>
        </header>
        <section className="welcome-demo" aria-labelledby="demonstration-title">
          <div className="welcome-demo-heading">
            <span className="welcome-demo-line" aria-hidden="true" />
            <h2 id="demonstration-title" translate="no">FLUORITE | DEMOSTRACIÓN</h2>
            <span className="welcome-demo-line" aria-hidden="true" />
          </div>
          <div className="welcome-video-frame">
            <video
              className="welcome-video"
              data-testid="demonstration-video"
              aria-label="Video de demostración de Fluorite/Proxy"
              src={demonstrationVideoUrl}
              poster={demonstrationPosterUrl}
              width={1564}
              height={720}
              controls
              playsInline
              preload="none"
            />
          </div>
        </section>
        <div className="welcome-actions">
          <Link to="/login" className="welcome-continue">
            <span>continuar</span>
            <span className="welcome-continue-arrow" aria-hidden="true"><ArrowRight size={19} /></span>
          </Link>
          <footer className="welcome-footer">
            <span className="welcome-terms" title="Pendiente de los términos oficiales">términos y condiciones</span>
            <span className="welcome-footer-divider" aria-hidden="true" />
            <span className="welcome-github"><GithubIcon className="welcome-github-icon" aria-hidden="true" /><span>github</span></span>
          </footer>
        </div>
      </div>
    </main>
  );
}
