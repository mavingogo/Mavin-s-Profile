"use client"; // remove this line if you are not using the Next.js App Router

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { profile, type ViewId, type Source } from "@/data/profileData";

/* ------------------------------------------------------------------ */
/* Theme tokens. I could not see your codebase, so these use standard  */
/* Tailwind zinc + sky/emerald/violet with `dark:` variants. Retune    */
/* the strings in `ui` and `accents` to match your own tokens.         */
/* ------------------------------------------------------------------ */

const ui = {
  card: "rounded-xl border border-zinc-200 bg-white/80 dark:border-zinc-800 dark:bg-zinc-900/60",
  text: "text-zinc-900 dark:text-zinc-100",
  muted: "text-zinc-600 dark:text-zinc-400",
  btn: "inline-flex items-center justify-center rounded-lg border border-zinc-300 px-3.5 py-2 text-sm font-medium text-zinc-800 transition-colors hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 dark:border-zinc-700 dark:text-zinc-100 dark:hover:bg-zinc-800",
  chip: "rounded-md border border-zinc-200 px-2.5 py-1 text-xs font-medium text-zinc-700 dark:border-zinc-700 dark:text-zinc-300",
};

const accents: Record<
  ViewId,
  { tabActive: string; dot: string; chip: string; kind: string }
> = {
  software: {
    tabActive: "bg-sky-600 text-white dark:bg-sky-500 dark:text-zinc-950",
    dot: "bg-sky-500",
    chip: "border-sky-500/40 bg-sky-500/10 text-sky-800 dark:text-sky-200",
    kind: "text-sky-700 dark:text-sky-300",
  },
  data: {
    tabActive: "bg-emerald-600 text-white dark:bg-emerald-500 dark:text-zinc-950",
    dot: "bg-emerald-500",
    chip: "border-emerald-500/40 bg-emerald-500/10 text-emerald-800 dark:text-emerald-200",
    kind: "text-emerald-700 dark:text-emerald-300",
  },
  founder: {
    tabActive: "bg-violet-600 text-white dark:bg-violet-500 dark:text-zinc-950",
    dot: "bg-violet-500",
    chip: "border-violet-500/40 bg-violet-500/10 text-violet-800 dark:text-violet-200",
    kind: "text-violet-700 dark:text-violet-300",
  },
};

/* ------------------------------ helpers ----------------------------- */

const keep = <T extends { source: Source }>(items: T[]) =>
  profile.showSelfReported ? items : items.filter((i) => i.source === "linkedin");

const vcardEscape = (s: string) =>
  s.replace(/\\/g, "\\\\").replace(/\n/g, "\\n").replace(/,/g, "\\,").replace(/;/g, "\\;");

function buildVCard(): string {
  const parts = profile.name.split(" ");
  const family = parts[parts.length - 1];
  const given = parts.slice(0, -1).join(" ");
  const [city, country] = profile.location.split(",").map((s) => s.trim());
  const lines = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `FN:${vcardEscape(profile.name)}`,
    `N:${vcardEscape(family)};${vcardEscape(given)};;;`,
    `TITLE:${vcardEscape(profile.vcardTitle)}`,
    `ORG:${vcardEscape(profile.vcardOrg)}`,
    `TEL;TYPE=CELL:${profile.contact.phone}`,
    `EMAIL;TYPE=INTERNET:${profile.contact.email}`,
    `ADR;TYPE=HOME:;;;${vcardEscape(city ?? "")};;;${vcardEscape(country ?? "")}`,
  ];
  const { linkedin, github, portfolio } = profile.links;
  if (portfolio) lines.push(`URL;TYPE=Portfolio:${portfolio}`);
  if (linkedin) lines.push(`URL;TYPE=LinkedIn:${linkedin}`);
  if (github) lines.push(`URL;TYPE=GitHub:${github}`);
  lines.push("END:VCARD");
  return lines.join("\r\n");
}

function downloadVCard() {
  const blob = new Blob([buildVCard()], { type: "text/vcard;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${profile.name.replace(/\s+/g, "_")}.vcf`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand("copy");
      ta.remove();
      return ok;
    } catch {
      return false;
    }
  }
}

const wordCount = (s: string) => s.trim().split(/\s+/).length;

/* --------------------------- small components ------------------------ */

function Tabs<T extends string>({
  label,
  tabs,
  value,
  onChange,
  activeClass,
  idPrefix,
}: {
  label: string;
  tabs: { id: T; label: string }[];
  value: T;
  onChange: (id: T) => void;
  activeClass: string;
  idPrefix: string;
}) {
  const onKey = (e: React.KeyboardEvent, i: number) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const next = (i + (e.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length;
    onChange(tabs[next].id);
    document.getElementById(`${idPrefix}-tab-${tabs[next].id}`)?.focus();
  };
  return (
    <div
      role="tablist"
      aria-label={label}
      className="flex flex-wrap gap-1 rounded-xl border border-zinc-200 p-1 dark:border-zinc-800"
    >
      {tabs.map((t, i) => {
        const active = t.id === value;
        return (
          <button
            key={t.id}
            id={`${idPrefix}-tab-${t.id}`}
            role="tab"
            type="button"
            aria-selected={active}
            aria-controls={`${idPrefix}-panel`}
            tabIndex={active ? 0 : -1}
            onClick={() => onChange(t.id)}
            onKeyDown={(e) => onKey(e, i)}
            className={`rounded-lg px-3 py-1.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 ${
              active ? activeClass : `${ui.muted} hover:bg-zinc-100 dark:hover:bg-zinc-800`
            }`}
          >
            {t.label}
          </button>
        );
      })}
    </div>
  );
}

/* ------------------------------ main -------------------------------- */

export default function ProfileSection() {
  const [view, setView] = useState<ViewId>("software");
  const [journey, setJourney] = useState<"experience" | "education">("experience");
  const [bioMenuOpen, setBioMenuOpen] = useState(false);
  const [toast, setToast] = useState("");
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  const current = useMemo(() => profile.views.find((v) => v.id === view)!, [view]);
  const accent = accents[view];

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(""), 2400);
  }, []);

  useEffect(() => () => {
    if (toastTimer.current) clearTimeout(toastTimer.current);
  }, []);

  // Close the bio menu on outside click or Escape.
  useEffect(() => {
    if (!bioMenuOpen) return;
    const onDown = (e: MouseEvent) => {
      if (!menuRef.current?.contains(e.target as Node)) setBioMenuOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setBioMenuOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [bioMenuOpen]);

  const copyBio = async (kind: "speaker" | "recruiter") => {
    const ok = await copyText(profile.bios[kind]);
    setBioMenuOpen(false);
    showToast(
      ok
        ? kind === "speaker"
          ? "Speaker bio copied"
          : "Recruiter summary copied"
        : "Copy failed. Select the text and copy it manually."
    );
  };

  const proof = keep(current.proof);
  const experience = keep(profile.experience);
  const education = keep(profile.education);
  const certs = keep(profile.certifications);
  const { links } = profile;

  return (
    <section
      id="profile"
      aria-labelledby="profile-heading"
      className={`mx-auto w-full max-w-4xl px-4 py-16 ${ui.text}`}
    >
      {/* Identity + availability */}
      <header className={`${ui.card} p-6 sm:p-8`}>
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
          <div
            aria-hidden="true"
            className="grid h-16 w-16 shrink-0 place-items-center rounded-xl border border-zinc-300 text-xl font-semibold tracking-tight dark:border-zinc-700"
          >
            {profile.monogram}
          </div>
          <div className="min-w-0">
            <h1 id="profile-heading" className="text-2xl font-semibold tracking-tight sm:text-3xl">
              {profile.name}
            </h1>
            {profile.alias && (
              <p className={`text-sm ${ui.muted}`}>Also written {profile.alias}</p>
            )}
            <p className={`mt-1 text-sm ${ui.muted}`}>{profile.location}</p>
            <p className={`text-sm ${ui.muted}`}>{profile.standing}</p>
          </div>
        </div>
        <p
          className={`mt-5 inline-flex items-center gap-2 rounded-full border px-3 py-1 text-sm font-medium ${accent.chip}`}
        >
          <span className="relative flex h-2 w-2" aria-hidden="true">
            <span
              className={`absolute inline-flex h-full w-full rounded-full opacity-60 motion-safe:animate-ping ${accent.dot}`}
            />
            <span className={`relative inline-flex h-2 w-2 rounded-full ${accent.dot}`} />
          </span>
          {profile.status}
        </p>
      </header>

      {/* View-as switcher */}
      <div className="mt-8">
        <p className={`mb-2 text-sm font-medium ${ui.muted}`}>View as</p>
        <Tabs
          label="View profile as"
          idPrefix="view"
          tabs={profile.views.map((v) => ({ id: v.id, label: v.label }))}
          value={view}
          onChange={setView}
          activeClass={accent.tabActive}
        />
        <div id="view-panel" role="tabpanel" aria-labelledby={`view-tab-${view}`} className={`${ui.card} mt-3 p-6`}>
          <h2 className="text-lg font-semibold">{current.headline}</h2>
          <p className={`mt-2 max-w-prose leading-relaxed ${ui.muted}`}>{current.bio}</p>

          <ul className="mt-4 flex flex-wrap gap-2" aria-label="Core focus">
            {current.focus.map((f) => (
              <li key={f} className={ui.chip}>
                {f}
              </li>
            ))}
          </ul>

          {proof.length > 0 && (
            <ul className="mt-6 grid gap-3 sm:grid-cols-2" aria-label="Highlighted work">
              {proof.map((p) => (
                <li key={p.title} className="rounded-lg border border-zinc-200 p-3 dark:border-zinc-800">
                  <p className={`text-xs font-medium ${accent.kind}`}>{p.kind}</p>
                  {p.href ? (
                    <a href={p.href} target="_blank" rel="noopener noreferrer" className="font-medium underline-offset-2 hover:underline">
                      {p.title}
                    </a>
                  ) : (
                    <p className="font-medium">{p.title}</p>
                  )}
                  {p.detail && <p className={`text-sm ${ui.muted}`}>{p.detail}</p>}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* Credentials & journey */}
      <div className="mt-8">
        <Tabs
          label="Credentials and journey"
          idPrefix="journey"
          tabs={[
            { id: "experience", label: "Experience & Leadership" },
            { id: "education", label: "Education & Certifications" },
          ]}
          value={journey}
          onChange={setJourney}
          activeClass={accent.tabActive}
        />
        <div
          id="journey-panel"
          role="tabpanel"
          aria-labelledby={`journey-tab-${journey}`}
          className={`${ui.card} mt-3 p-6`}
        >
          {journey === "experience" ? (
            <ol className="space-y-6">
              {experience.map((e) => (
                <li key={`${e.role}-${e.org}`}>
                  <h3 className="font-semibold">{e.role}</h3>
                  <p className={`text-sm ${ui.muted}`}>
                    {[e.org, e.period, e.location].filter(Boolean).join(", ")}
                  </p>
                  {e.points && (
                    <ul className={`mt-2 list-disc space-y-1 pl-5 text-sm ${ui.muted}`}>
                      {e.points.map((p) => (
                        <li key={p}>{p}</li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ol>
          ) : (
            <div className="space-y-6">
              <ul className="space-y-5">
                {education.map((e) => (
                  <li key={`${e.title}-${e.institution}`}>
                    <h3 className="font-semibold">{e.title}</h3>
                    <p className={`text-sm ${ui.muted}`}>
                      {[e.institution, e.period, e.note].filter(Boolean).join(", ")}
                    </p>
                  </li>
                ))}
              </ul>
              <div>
                <h3 className="mb-2 font-semibold">Certifications</h3>
                <ul className="flex flex-wrap gap-2">
                  {certs.map((c) => (
                    <li key={c.name} className={ui.chip}>
                      {c.name}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Action bar */}
      <div className={`${ui.card} mt-8 flex flex-wrap items-center gap-3 p-4`}>
        <button type="button" onClick={downloadVCard} className={ui.btn}>
          Download contact (.vcf)
        </button>

        <div className="relative" ref={menuRef}>
          <button
            type="button"
            className={ui.btn}
            aria-haspopup="menu"
            aria-expanded={bioMenuOpen}
            onClick={() => setBioMenuOpen((o) => !o)}
          >
            Copy bio
          </button>
          {bioMenuOpen && (
            <div
              role="menu"
              className="absolute left-0 z-10 mt-2 w-64 rounded-lg border border-zinc-200 bg-white p-1 shadow-lg dark:border-zinc-700 dark:bg-zinc-900"
            >
              {(
                [
                  ["speaker", "Speaker bio"],
                  ["recruiter", "Recruiter summary"],
                ] as const
              ).map(([kind, label]) => (
                <button
                  key={kind}
                  role="menuitem"
                  type="button"
                  onClick={() => copyBio(kind)}
                  className="flex w-full items-center justify-between rounded-md px-3 py-2 text-left text-sm hover:bg-zinc-100 dark:hover:bg-zinc-800"
                >
                  <span>{label}</span>
                  <span className={ui.muted}>{wordCount(profile.bios[kind])} words</span>
                </button>
              ))}
            </div>
          )}
        </div>

        {links.github && (
          <a href={links.github} target="_blank" rel="noopener noreferrer" className={ui.btn}>
            GitHub
          </a>
        )}
        {links.linkedin && (
          <a href={links.linkedin} target="_blank" rel="noopener noreferrer" className={ui.btn}>
            LinkedIn
          </a>
        )}
        {links.resume && (
          <a href={links.resume} download className={ui.btn}>
            Download CV
          </a>
        )}
      </div>

      {/* Toast */}
      <div aria-live="polite" role="status" className="pointer-events-none fixed inset-x-0 bottom-6 flex justify-center px-4">
        {toast && (
          <p className="rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white shadow-lg dark:bg-zinc-100 dark:text-zinc-900">
            {toast}
          </p>
        )}
      </div>
    </section>
  );
}
