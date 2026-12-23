import { useCallback, useEffect, useRef, useState } from "react";
import { X, ArrowUpRight, Check, Copy, Github } from "lucide-react";
import { useLang } from "../i18n/useLang";

const EXIT_MS = 220;

async function writeClipboard(text) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const input = document.createElement("input");
    input.value = text;
    document.body.appendChild(input);
    input.select();
    document.execCommand("copy");
    document.body.removeChild(input);
  }
}

export default function ProjectModal({ project, onClose }) {
  const { t, lang } = useLang();
  const dialogRef = useRef(null);
  const closeButtonRef = useRef(null);
  const closeTimer = useRef(null);
  const copyTimer = useRef(null);
  const closingRef = useRef(false);
  const [entered, setEntered] = useState(false);
  const [closing, setClosing] = useState(false);
  const [copiedKey, setCopiedKey] = useState("");

  useEffect(() => {
    const id = requestAnimationFrame(() => setEntered(true));
    return () => cancelAnimationFrame(id);
  }, []);

  useEffect(() => {
    const previouslyFocused =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    closeButtonRef.current?.focus();
    return () => previouslyFocused?.focus();
  }, []);

  const requestClose = useCallback(() => {
    if (closingRef.current) return;
    closingRef.current = true;
    setClosing(true);
    const reduce = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    closeTimer.current = setTimeout(onClose, reduce ? 0 : EXIT_MS);
  }, [onClose]);

  useEffect(
    () => () => {
      clearTimeout(closeTimer.current);
      clearTimeout(copyTimer.current);
    },
    [],
  );

  const handleCopy = useCallback(async (key, value) => {
    await writeClipboard(value);
    setCopiedKey(key);
    clearTimeout(copyTimer.current);
    copyTimer.current = setTimeout(() => setCopiedKey(""), 2500);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        requestClose();
        return;
      }
      if (e.key !== "Tab" || !dialogRef.current) return;

      const focusables = dialogRef.current.querySelectorAll(
        'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
      );
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [requestClose]);

  const visible = entered && !closing;
  const hasDemo = Boolean(project.demoAccess);
  const caseEntries = project.caseStudy
    ? [
        { key: "problem", label: t("projects.problem"), text: project.caseStudy.problem[lang] },
        {
          key: "architecture",
          label: t("projects.architecture"),
          text: project.caseStudy.architecture[lang],
        },
        {
          key: "challenge",
          label: t("projects.challenge"),
          text: project.caseStudy.challenge[lang],
        },
      ]
    : [];

  const techBlock = (
    <div>
      <h4 className="mb-2 font-mono text-xs uppercase tracking-wider text-ink">
        {t("projects.techUsed")}
      </h4>
      <ul className="flex flex-wrap gap-2" aria-label={t("projects.techUsed")}>
        {project.tags.map((tag) => (
          <li
            key={tag}
            className="border border-edge bg-panel-soft px-2.5 py-1 font-mono text-xs text-dim"
          >
            {tag}
          </li>
        ))}
      </ul>
    </div>
  );

  const demoBlock = hasDemo ? (
    <div className="space-y-2.5 border border-edge-strong bg-panel-soft p-3.5">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h4 className="font-mono text-xs uppercase tracking-wider text-ink">
            {t("projects.demoTitle")}
          </h4>
          <div aria-live="polite" className="min-h-[1rem]">
            {copiedKey && (
              <p className="font-mono text-[10px] text-ok">
                {t("projects.copiedValue")}
              </p>
            )}
          </div>
        </div>
        <p className="mt-1 font-mono text-[11px] text-dim">
          {project.demoAccess.note[lang]}
        </p>
      </div>

      <div className="divide-y divide-edge border border-edge bg-panel">
        {project.demoAccess.accounts.map((account) => {
          const idKey = `${account.role.en}-id`;
          const secretKey = `${account.role.en}-secret`;
          const showIdCopy = account.identifier !== "PIN";
          return (
            <div
              key={account.role.en}
              className="flex flex-col gap-1.5 p-2.5"
            >
              <p className="font-mono text-xs font-semibold text-ink">
                {account.role[lang]}
              </p>
              <div className="flex flex-wrap items-center gap-2">
                {showIdCopy ? (
                  <button
                    type="button"
                    onClick={() => handleCopy(idKey, account.identifier)}
                    aria-label={t("projects.copyAria", {
                      value: account.identifier,
                    })}
                    className="flex min-h-11 max-w-full items-center gap-2 border border-edge bg-panel-soft px-3 font-mono text-xs text-ink transition-colors hover:border-brand"
                  >
                    <span className="truncate">{account.identifier}</span>
                    {copiedKey === idKey ? (
                      <Check
                        size={13}
                        className="shrink-0 text-ok"
                        aria-hidden="true"
                      />
                    ) : (
                      <Copy
                        size={13}
                        className="shrink-0 text-dim"
                        aria-hidden="true"
                      />
                    )}
                  </button>
                ) : (
                  <span className="font-mono text-[11px] uppercase tracking-wider text-dim">
                    {account.identifier}
                  </span>
                )}

                <button
                  type="button"
                  onClick={() => handleCopy(secretKey, account.secret)}
                  aria-label={t("projects.copyAria", {
                    value: account.secret,
                  })}
                  className="flex min-h-11 items-center gap-2 border border-edge bg-panel-soft px-3 font-mono text-xs text-ink transition-colors hover:border-brand"
                >
                  <span>{account.secret}</span>
                  {copiedKey === secretKey ? (
                    <Check
                      size={13}
                      className="shrink-0 text-ok"
                      aria-hidden="true"
                    />
                  ) : (
                    <Copy
                      size={13}
                      className="shrink-0 text-dim"
                      aria-hidden="true"
                    />
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  ) : null;

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 transition-opacity duration-200 ${
        visible ? "opacity-100" : "opacity-0"
      }`}
      onClick={(e) => {
        if (e.target === e.currentTarget) requestClose();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        className={`relative flex max-h-[88vh] w-full max-w-5xl flex-col overflow-hidden border border-edge-strong bg-panel transition-[opacity,scale] duration-[220ms] ease-[var(--ease-out)] ${
          visible ? "scale-100 opacity-100" : "scale-[0.98] opacity-0"
        }`}
      >
        <div className="flex shrink-0 items-start justify-between gap-4 border-b border-edge px-6 py-4 sm:px-7">
          <div>
            <p className="font-mono text-xs text-brand-bright">
              {project.id} / {t("projects.modalTitle")}
            </p>
            <h3
              id="project-modal-title"
              className="mt-1 font-heading text-2xl font-bold text-ink"
            >
              {project.title}
            </h3>
            <p className="font-mono text-xs text-dim">
              {project.type[lang]}
              {project.role?.[lang] ? ` · ${project.role[lang]}` : ""}
            </p>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={requestClose}
            aria-label={t("projects.close")}
            className="flex h-11 w-11 shrink-0 items-center justify-center border border-edge text-dim transition-colors hover:text-ink"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-6 py-4 text-sm leading-relaxed text-dim sm:px-7">
          {hasDemo ? (
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
              <div className="space-y-4 lg:col-span-7">
                <p>{project.description[lang]}</p>

                {caseEntries.length > 0 && (
                  <div className="space-y-2.5">
                    <h4 className="font-mono text-xs uppercase tracking-wider text-ink">
                      {t("projects.caseStudyTitle")}
                    </h4>
                    <dl className="divide-y divide-edge border border-edge bg-panel-soft">
                      {caseEntries.map((entry) => (
                        <div key={entry.key} className="px-4 py-3">
                          <dt className="font-mono text-[10px] uppercase tracking-widest text-brand-bright">
                            {entry.label}
                          </dt>
                          <dd className="mt-1 text-xs leading-relaxed text-dim">
                            {entry.text}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                )}
              </div>

              <div className="space-y-4 lg:col-span-5">
                {demoBlock}
                {techBlock}
              </div>
            </div>
          ) : (
            <div className="space-y-5">
              <p>{project.description[lang]}</p>

              {caseEntries.length > 0 && (
                <div className="space-y-3 border-t border-edge pt-4">
                  <h4 className="font-mono text-xs uppercase tracking-wider text-ink">
                    {t("projects.caseStudyTitle")}
                  </h4>
                  <dl className="grid grid-cols-1 gap-3 md:grid-cols-3">
                    {caseEntries.map((entry) => (
                      <div
                        key={entry.key}
                        className="border border-edge bg-panel-soft px-4 py-3"
                      >
                        <dt className="font-mono text-[10px] uppercase tracking-widest text-brand-bright">
                          {entry.label}
                        </dt>
                        <dd className="mt-1.5 text-xs leading-relaxed text-dim">
                          {entry.text}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              )}

              {techBlock}
            </div>
          )}
        </div>

        <div className="flex shrink-0 flex-wrap justify-end gap-3 border-t border-edge bg-panel px-6 py-3.5 sm:px-7">
          <button
            type="button"
            onClick={requestClose}
            className="min-h-[44px] border border-edge-strong px-5 py-2.5 font-mono text-xs text-dim transition-colors hover:text-ink"
          >
            {t("projects.close")}
          </button>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              data-press
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${t("projects.live")}: ${project.title} (opens in new tab)`}
              className="flex min-h-[44px] items-center gap-1.5 bg-brand px-5 py-2.5 font-mono text-xs font-semibold text-white transition-colors hover:bg-brand-bright"
            >
              {t("projects.live")} <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          )}
          <a
            href={project.githubUrl}
            data-press
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${t("projects.github")}: ${project.title} (opens in new tab)`}
            className="flex min-h-[44px] items-center gap-1.5 border border-edge-strong px-5 py-2.5 font-mono text-xs text-ink transition-colors hover:border-brand"
          >
            <Github size={14} aria-hidden="true" /> {t("projects.github")}
          </a>
        </div>
      </div>
    </div>
  );
}
