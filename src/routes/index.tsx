import { useEffect, useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { toast } from "sonner";

import portrait from "@/assets/enlaz-portrait.png.asset.json";
import {
  AppleIcon,
  BrandMark,
  GithubIcon,
  GoogleIcon,
} from "@/components/login-icons";
import { Checkbox } from "@/components/ui/checkbox";
import {
  readRememberedEmail,
  saveRememberedEmail,
} from "@/lib/remember-email";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ENLAZ — Log in to your account" },
      {
        name: "description",
        content:
          "Log in to ENLAZ to share your work, grow your career and track every opportunity in one place.",
      },
      { property: "og:title", content: "ENLAZ — Log in to your account" },
      {
        property: "og:description",
        content:
          "A beautifully simple way to access your ENLAZ professional profile.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const rememberedEmail = readRememberedEmail();
    if (rememberedEmail) {
      setEmail(rememberedEmail);
      setRemember(true);
    }
    setReady(true);
  }, []);

  function showDemoNotice(feature: string) {
    toast.info(`${feature} is not connected yet`, {
      description: "This is an interactive design demo.",
    });
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    saveRememberedEmail(email, remember);
    showDemoNotice("Sign-in");
  }

  return (
    <main className="login-scene" data-ready={ready ? "true" : "false"}>
      <img
        className="login-background"
        src={portrait.url}
        alt="Black and white profile portrait"
        fetchPriority="high"
        draggable={false}
      />
      <div className="login-vignette" aria-hidden="true" />

      <div className="demo-label">
        <span className="demo-dot" aria-hidden="true" />
        Design demo · Not connected
      </div>

      <section className="login-card" aria-labelledby="login-title">
        <svg className="card-clip-defs" aria-hidden="true">
          <defs>
            <clipPath id="enlaz-card-clip" clipPathUnits="objectBoundingBox">
              <path d="M.0778.0017H.9222Q.9972.0017.9972.0467V.8917Q.9972.9983.8194.9983H.7833C.6722.9983.625.9133.5028.9133H.0778Q.0028.9133.0028.8683V.0467Q.0028.0017.0778.0017Z" />
            </clipPath>
          </defs>
        </svg>
        <svg
          className="login-card-outline"
          viewBox="0 0 360 600"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M28 1H332Q359 1 359 28V535Q359 599 295 599H282C242 599 225 548 181 548H28Q1 548 1 521V28Q1 1 28 1Z"
            vectorEffect="non-scaling-stroke"
          />
        </svg>

        <div className="login-content">
          <div className="brand" aria-label="ENLAZ">
            <BrandMark className="brand-mark" />
            <span className="brand-name">ENLAZ</span>
          </div>

          <header className="login-header">
            <h1 id="login-title">Log in the account</h1>
            <p>
              Build your career through what you actually do not just where you
              studied. Share work, ask anonymously, track applications with full
              visibility.
            </p>
          </header>

          <form className="login-form" onSubmit={handleSubmit}>
            <div className="field-group">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                name="email"
                type="email"
                inputMode="email"
                autoComplete="email"
                placeholder="you@gmail.com"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
              />
            </div>

            <div className="field-group">
              <label htmlFor="password">Password</label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                placeholder="Enter your password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                minLength={8}
                required
              />
            </div>

            <div className="form-options">
              <div className="remember-option">
                <Checkbox
                  id="remember"
                  className="remember-checkbox"
                  checked={remember}
                  onCheckedChange={(checked) => setRemember(checked === true)}
                  aria-label="Remember me"
                />
                <label htmlFor="remember">Remember me</label>
              </div>
              <button
                className="text-button forgot-button"
                type="button"
                onClick={() => showDemoNotice("Password recovery")}
              >
                Forget password?
              </button>
            </div>

            <button className="sign-in-button" type="submit">
              Sign in
            </button>
          </form>

          <p className="create-profile">
            New Here?{" "}
            <button
              className="text-button profile-button"
              type="button"
              onClick={() => showDemoNotice("Profile creation")}
            >
              Create your Profile
            </button>
          </p>

          <div className="social-login" aria-label="Social sign-in options">
            <button
              className="social-button google-button"
              type="button"
              aria-label="Continue with Google"
              onClick={() => showDemoNotice("Google sign-in")}
            >
              <GoogleIcon className="google-icon" />
            </button>
            <button
              className="social-button apple-button"
              type="button"
              aria-label="Continue with Apple"
              onClick={() => showDemoNotice("Apple sign-in")}
            >
              <AppleIcon className="apple-icon" />
            </button>
            <button
              className="social-button github-button"
              type="button"
              aria-label="Continue with GitHub"
              onClick={() => showDemoNotice("GitHub sign-in")}
            >
              <GithubIcon className="github-icon" />
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
