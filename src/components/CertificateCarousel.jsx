import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { CERTIFICATES } from "../data/portfolioData";
import { useLang } from "../i18n/useLang";
import { formatIssueDate } from "../utils/date";
import CertificateFrame from "./CertificateFrame";

const SWIPE_THRESHOLD = 40;
const FLICK_VELOCITY = 0.5;
const TRANSITION_MS = 300;

const pad = (n) => String(n).padStart(2, "0");

export default function CertificateCarousel() {
  const { t, lang } = useLang();
  const total = CERTIFICATES.length;
  // Extended loop track of 3 * total slides: the real window spans
  // [minReal..maxReal], so every real position and one step beyond it in
  // either direction always has full neighbors during fast swipes.
  const minReal = total > 1 ? total : 0;
  const maxReal = total > 1 ? total * 2 - 1 : 0;
  const [pos, setPos] = useState(() => (CERTIFICATES.length > 1 ? CERTIFICATES.length : 0));
  const [wide, setWide] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia?.("(min-width: 1024px)").matches,
  );
  const [dragX, setDragX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [jumping, setJumping] = useState(false);
  const startX = useRef(null);
  const moves = useRef([]);
  const jumpTimer = useRef(null);

  // Desktop (lg): 3 full cards side by side. Mobile: one card + peeks.
  const basis = wide ? 100 / 3 : 70;
  // Track position minReal maps to real certificate 0.
  const activeIndex =
    total > 0 ? (((pos - minReal) % total) + total) % total : 0;
  const active = CERTIFICATES[activeIndex];

  useEffect(() => {
    const query = window.matchMedia?.("(min-width: 1024px)");
    if (!query) return;
    const onChange = (e) => setWide(e.matches);
    query.addEventListener?.("change", onChange);
    return () => query.removeEventListener?.("change", onChange);
  }, []);

  // Seamless loop: positions outside [minReal..maxReal] mirror a real
  // position, so snapping back is invisible. Effect cleanup clears the
  // pending jump if the user swipes again mid-window.
  useEffect(() => {
    if (total < 2) return;
    if (pos < minReal || pos > maxReal) {
      jumpTimer.current = setTimeout(() => {
        setJumping(true);
        setPos((cur) =>
          cur < minReal ? cur + total : cur > maxReal ? cur - total : cur,
        );
      }, TRANSITION_MS + 30);
      return () => clearTimeout(jumpTimer.current);
    }
    if (jumping) {
      const id = setTimeout(() => setJumping(false), 30);
      return () => clearTimeout(id);
    }
  }, [pos, total, minReal, maxReal, jumping]);

  // A navigation that lands mid-jump flushes the pending snap first, so no
  // input is ever swallowed inside the normalization window.
  const flushJump = () => {
    clearTimeout(jumpTimer.current);
    setJumping(false);
  };

  const go = (delta) => {
    if (total < 2) return;
    if (jumping) flushJump();
    setPos((cur) => {
      const base =
        cur < minReal ? cur + total : cur > maxReal ? cur - total : cur;
      return base + delta;
    });
  };
  const goTo = (i) => {
    if (total < 2) return;
    if (jumping) flushJump();
    setPos(i + minReal);
  };

  const onKeyDown = (e) => {
    if (total < 2) return;
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      go(-1);
    }
    if (e.key === "ArrowRight") {
      e.preventDefault();
      go(1);
    }
  };

  const onPointerDown = (e) => {
    if (total < 2) return;
    if (e.target.closest?.("button, a")) return;
    setIsDragging(true);
    startX.current = e.clientX;
    moves.current = [{ x: e.clientX, t: performance.now() }];
    setDragX(0);
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const onPointerMove = (e) => {
    if (startX.current === null) return;
    moves.current.push({ x: e.clientX, t: performance.now() });
    if (moves.current.length > 6) moves.current.shift();
    setDragX(e.clientX - startX.current);
  };

  const endDrag = (e) => {
    if (startX.current === null) return;
    const delta = e.clientX - startX.current;
    const history = moves.current;
    let velocity = 0;
    if (history.length > 1) {
      const first = history[0];
      const last = history[history.length - 1];
      const dt = last.t - first.t;
      if (dt > 0) velocity = (last.x - first.x) / dt;
    }
    startX.current = null;
    moves.current = [];
    setIsDragging(false);
    setDragX(0);
    if (total < 2) return;
    if (velocity <= -FLICK_VELOCITY) go(1);
    else if (velocity >= FLICK_VELOCITY) go(-1);
    else if (delta > SWIPE_THRESHOLD) go(-1);
    else if (delta < -SWIPE_THRESHOLD) go(1);
  };

  const onPointerUp = (e) => endDrag(e);
  const onPointerCancel = () => {
    startX.current = null;
    moves.current = [];
    setIsDragging(false);
    setDragX(0);
  };

  if (total === 0 || !active) return null;

  const order =
    total < 2
      ? [0]
      : Array.from(
          { length: total * 3 },
          (_, trackPos) => (((trackPos - minReal) % total) + total) % total,
        );
  const animating = isDragging || jumping;

  return (
    <div className="w-full" onKeyDown={onKeyDown}>
      <div
        role="region"
        aria-roledescription="carousel"
        aria-label={t("certificates.carouselLabel")}
        tabIndex={total > 1 ? 0 : undefined}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerCancel}
        className="relative w-full cursor-grab touch-pan-y overflow-hidden select-none active:cursor-grabbing"
      >
        <div
          className="flex items-center"
          style={{
            transform: `translateX(calc(${(100 - basis) / 2 - pos * basis}% + ${dragX}px))`,
            transition: animating
              ? "none"
              : `transform ${TRANSITION_MS}ms var(--ease-out)`,
          }}
        >
          {order.map((realIndex, trackPos) => {
            const certificate = CERTIFICATES[realIndex];
            const isClone =
              total >= 2 && (trackPos < minReal || trackPos > maxReal);
            const focused = trackPos === pos;
            return (
              <div
                key={`${certificate.id}-${trackPos}`}
                className="w-full shrink-0 grow-0"
                style={{ flexBasis: `${basis}%` }}
                role="group"
                aria-roledescription="slide"
                aria-label={t("certificates.slideStatus", {
                  n: realIndex + 1,
                  total,
                })}
                aria-hidden={isClone || !focused}
              >
                <div
                  className="w-full px-2"
                  style={{
                    transform: focused ? "scale(1)" : "scale(0.92)",
                    opacity: focused ? 1 : 0.75,
                    transition: animating
                      ? "none"
                      : `transform ${TRANSITION_MS}ms var(--ease-out), opacity ${TRANSITION_MS}ms var(--ease-out)`,
                  }}
                >
                  <CertificateFrame
                    certificate={certificate}
                    className="aspect-[3/2] w-full"
                    loading={isClone ? "lazy" : focused ? "eager" : "lazy"}
                  />
                </div>
              </div>
            );
          })}
        </div>

      </div>

      <div className="w-full px-2 text-left">
        <p className="mt-3 font-mono text-xs text-brand-bright">
          CERT-{active.id}
        </p>
        <h3 className="mt-1 min-h-[3rem] font-heading text-base font-bold text-ink dark:text-white">
          {active.title}
        </h3>
        {(active.issuer || active.issued) && (
          <p className="mt-1 font-mono text-[10px] uppercase tracking-widest text-dim dark:text-white/75">
            {[
              active.issuer,
              active.issued && formatIssueDate(active.issued, lang),
            ]
              .filter(Boolean)
              .join(" · ")}
          </p>
        )}

        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1">
          <a
            href={active.image}
            data-press
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${t("certificates.expand")}: ${active.title} (opens in new tab)`}
            className="inline-flex min-h-11 items-center py-1 font-mono text-[10px] uppercase tracking-widest text-dim transition-colors hover:text-brand-bright dark:text-white/75 dark:hover:text-brand-bright"
          >
            {t("certificates.expand")} ↗
          </a>
          {active.verifyUrl && (
            <a
              href={active.verifyUrl}
              data-press
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${t("certificates.verify")}: ${active.title} (opens in new tab)`}
              className="inline-flex min-h-11 items-center py-1 font-mono text-[10px] uppercase tracking-widest text-brand-bright hover:underline"
            >
              {t("certificates.verify")} ↗
            </a>
          )}
        </div>
      </div>

      {total > 1 && (
        <div className="mt-1 grid w-full grid-cols-[1fr_auto] items-center gap-x-2 gap-y-1 px-2 sm:flex sm:flex-wrap sm:justify-between">
          <p
            aria-hidden="true"
            className="order-2 font-mono text-[10px] tracking-widest text-dim sm:order-1"
          >
            {t("certificates.slideCount", {
              n: pad(activeIndex + 1),
              total: pad(total),
            })}
          </p>
          <div className="order-1 col-span-2 flex min-w-0 flex-wrap items-center justify-center gap-1 sm:order-2 sm:col-span-1 sm:flex-1">
            {CERTIFICATES.map((certificate, i) => (
              <button
                key={certificate.id}
                type="button"
                onClick={() => goTo(i)}
                aria-label={t("certificates.gotoSlide", { n: i + 1 })}
                aria-current={i === activeIndex ? "true" : undefined}
                className="flex h-11 w-11 items-center justify-center"
              >
                <span
                  aria-hidden="true"
                  className={`block h-2.5 w-2.5 border transition-[background-color,border-color,scale] duration-300 ${
                    i === activeIndex
                      ? "scale-x-[2.4] border-brand-bright bg-brand-bright"
                      : "scale-x-100 border-edge-strong bg-transparent hover:border-brand"
                  }`}
                />
              </button>
            ))}
          </div>
          <span className="order-3 flex items-center justify-end gap-1">
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label={t("certificates.prev")}
              className="flex h-11 w-11 items-center justify-center border border-edge text-dim transition-colors hover:border-brand hover:text-ink"
            >
              <ChevronLeft size={18} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label={t("certificates.next")}
              className="flex h-11 w-11 items-center justify-center border border-edge text-dim transition-colors hover:border-brand hover:text-ink"
            >
              <ChevronRight size={18} aria-hidden="true" />
            </button>
          </span>
        </div>
      )}

      <div aria-live="polite" className="sr-only">
        {t("certificates.slideStatus", { n: activeIndex + 1, total })}
      </div>
    </div>
  );
}
