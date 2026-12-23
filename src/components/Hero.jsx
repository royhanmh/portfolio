import { ArrowRight, Award, Github, Linkedin, Mail } from "lucide-react";
import { CREDLY_PROFILE } from "../data/portfolioData";
import useCanvasMesh from "../hooks/useCanvasMesh";
import { useLang } from "../i18n/useLang";
import profileAvatar from "../assets/profile-avatar-512.webp";

export default function Hero({ onNavigate }) {
  const { t } = useLang();
  const meshRef = useCanvasMesh("mesh");
  const particleRef = useCanvasMesh("particles");

  return (
    <section
      id="home"
      className="relative flex flex-col items-center justify-between gap-12 pt-6 md:min-h-[80dvh] md:flex-row"
    >
      <div className="hidden flex-col items-center gap-4 lg:flex">
        <span className="rotate-90 font-mono text-[10px] uppercase tracking-widest text-brand-bright">
          {t("hero.scroll")}
        </span>
        <div className="h-20 w-px bg-gradient-to-b from-brand/60 to-transparent"></div>
      </div>

      <div className="max-w-xl flex-1 space-y-6">
        <p className="font-mono text-xs uppercase tracking-widest text-brand-bright">
          {t("hero.greeting")}
        </p>

        <h1 className="break-words font-heading text-4xl font-extrabold leading-none tracking-tight text-ink [overflow-wrap:anywhere] sm:text-5xl lg:text-6xl">
          ZAYNUR<span className="text-brand-bright">ROY</span>HAN
          <span className="text-brand">.</span>
        </h1>

        <h2 className="font-mono text-xl font-semibold tracking-wide text-brand-bright sm:text-2xl">
          {t("hero.role")}
        </h2>

        <p className="max-w-lg text-base leading-relaxed text-dim">
          {t("hero.intro")}
        </p>

        <div className="flex flex-wrap items-center gap-4 pt-4">
          <button
            type="button"
            onClick={() => onNavigate("work")}
            className="group flex min-h-11 items-center justify-center border border-edge-strong bg-panel text-center transition-colors hover:border-brand"
          >
            <span className="flex items-center self-center px-6 py-3 font-mono text-xs font-semibold tracking-wider text-ink">
              {t("hero.workCta")}
            </span>
            <span className="flex items-center justify-center self-stretch bg-brand px-3 text-white transition-colors group-hover:bg-brand-hover">
              <ArrowRight size={16} aria-hidden="true" />
            </span>
          </button>
          <a
            href="https://drive.google.com/drive/folders/1m3ULva5XxiekpEmZEkx2rtxeguhYxHFl?usp=drive_link"
            data-press
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t("hero.resumeNewTab")}
            className="flex min-h-11 items-center justify-center border border-edge-strong px-6 py-3 text-center font-mono text-xs font-semibold tracking-wider text-dim transition-colors hover:border-brand hover:text-ink"
          >
            {t("hero.resume")}
            <span aria-hidden="true" className="ml-1.5 text-[10px]">↗</span>
          </a>
        </div>

        <ul
          className="flex flex-wrap items-center gap-x-5 gap-y-1 pt-1"
          aria-label={t("hero.quickLinks")}
        >
          <li>
            <a
              href="https://github.com/royhanmh"
              data-press
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub (opens in new tab)"
              className="flex min-h-11 items-center gap-1.5 font-mono text-xs text-dim transition-colors hover:text-ink"
            >
              <Github size={14} aria-hidden="true" />
              GitHub
            </a>
          </li>
          <li>
            <a
              href="https://linkedin.com/in/royhanmh"
              data-press
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn (opens in new tab)"
              className="flex min-h-11 items-center gap-1.5 font-mono text-xs text-dim transition-colors hover:text-ink"
            >
              <Linkedin size={14} aria-hidden="true" />
              LinkedIn
            </a>
          </li>
          <li>
            <a
              href={CREDLY_PROFILE}
              data-press
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Credly (opens in new tab)"
              className="flex min-h-11 items-center gap-1.5 font-mono text-xs text-dim transition-colors hover:text-ink"
            >
              <Award size={14} aria-hidden="true" />
              Credly
            </a>
          </li>
          <li>
            <a
              href="#contact"
              data-press
              onClick={(e) => {
                e.preventDefault();
                onNavigate("contact");
              }}
              className="flex min-h-11 items-center gap-1.5 font-mono text-xs text-dim transition-colors hover:text-ink"
            >
              <Mail size={14} aria-hidden="true" />
              {t("hero.emailLink")}
            </a>
          </li>
        </ul>
      </div>

      <div className="relative flex w-full max-w-md flex-1 items-center justify-center">
        <div className="relative h-auto w-full overflow-hidden border border-edge bg-panel/60 p-6 shadow-[0_0_30px_rgba(0,0,0,0.15)] dark:shadow-[0_0_30px_rgba(0,0,0,0.5)]">
          <canvas
            ref={meshRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
          />
          <canvas
            ref={particleRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{ zIndex: 1 }}
          />

          <div className="relative z-10 flex items-center justify-between gap-2 border-b border-edge pb-2 font-mono text-[10px] text-dim">
            <span className="flex items-center gap-2 text-ink">
              <span className="h-2 w-2 shrink-0 bg-ok" aria-hidden="true" />
              {t("hero.status")}
            </span>
            <span>{t("hero.frameTag")}</span>
          </div>

          <div className="relative my-10 self-center sm:my-16">
            <div className="relative mx-auto h-48 w-48 sm:h-56 sm:w-56">
              <span
                className="-left-1 -top-1 absolute z-20 h-2 w-2 border-l-2 border-t-2 border-brand-bright"
                aria-hidden="true"
              ></span>
              <span
                className="-right-1 -top-1 absolute z-20 h-2 w-2 border-r-2 border-t-2 border-brand-bright"
                aria-hidden="true"
              ></span>
              <span
                className="-bottom-1 -left-1 absolute z-20 h-2 w-2 border-b-2 border-l-2 border-brand-bright"
                aria-hidden="true"
              ></span>
              <span
                className="-bottom-1 -right-1 absolute z-20 h-2 w-2 border-b-2 border-r-2 border-brand-bright"
                aria-hidden="true"
              ></span>

              <div
                aria-hidden="true"
                className="absolute inset-0 border border-brand/40 bg-canvas"
              />
              <div className="absolute inset-0 overflow-hidden">
                <img
                  src={profileAvatar}
                  alt="Portrait of Muhammad Zaynurroyhan"
                  width="512"
                  height="512"
                  fetchpriority="high"
                  className="absolute inset-0 h-full w-full origin-top scale-[1.0] object-cover object-top"
                  style={{ zIndex: 2 }}
                />
              </div>
            </div>
          </div>

          <div className="relative z-10 flex items-center justify-between gap-2 border-t border-edge pt-2 font-mono text-[10px] text-dim">
            <span>SUKABUMI, ID</span>
            <span>{t("hero.stackSummary")}</span>
          </div>

          <span
            className="absolute left-2 top-2 h-1.5 w-1.5 bg-brand/50"
            aria-hidden="true"
          ></span>
          <span
            className="absolute right-2 top-2 h-1.5 w-1.5 bg-brand/50"
            aria-hidden="true"
          ></span>
          <span
            className="absolute bottom-2 left-2 h-1.5 w-1.5 bg-brand/50"
            aria-hidden="true"
          ></span>
          <span
            className="absolute bottom-2 right-2 h-1.5 w-1.5 bg-brand/50"
            aria-hidden="true"
          ></span>
        </div>
      </div>
    </section>
  );
}
