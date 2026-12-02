"use client";

import { useEffect, useRef, useState } from "react";
import { THEME_SETTINGS, THEME_STORAGE_KEY, THEMES, type ThemeId } from "@/lib/theme";

/**
 * Floating switcher between the Wyzban themes (Midnight dark and light).
 * Turn it off with THEME_SETTINGS.showCustomizer = false in lib/theme.ts.
 * The choice is saved only in this browser, so nobody else sees it.
 */
export function ThemeCustomizer() {
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState<ThemeId>(THEME_SETTINGS.defaultTheme);
  const [copied, setCopied] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const tab = useRef<HTMLButtonElement>(null);

  // Pick up whatever the boot script already applied.
  useEffect(() => {
    const d = document.documentElement.dataset;
    if (THEMES.some((t) => t.id === d.theme)) setTheme(d.theme as ThemeId);
  }, []);

  const apply = (next: ThemeId) => {
    setTheme(next);
    document.documentElement.dataset.theme = next;
    try {
      if (next === THEME_SETTINGS.defaultTheme) localStorage.removeItem(THEME_STORAGE_KEY);
      else localStorage.setItem(THEME_STORAGE_KEY, JSON.stringify({ theme: next }));
    } catch {
      /* private mode: the choice just won't survive a reload */
    }
  };

  // Close on Escape or a click outside.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        tab.current?.focus();
      }
    };
    const onDown = (e: PointerEvent) => {
      const t = e.target as Node;
      if (!panel.current?.contains(t) && !tab.current?.contains(t)) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  const snippet = `defaultTheme: "${theme}",`;
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(snippet);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      /* clipboard blocked: the line is visible to copy by hand */
    }
  };
  const current = THEMES.find((t) => t.id === theme) ?? THEMES[0];

  return (
    <>
      <button
        ref={tab}
        className={`tc-tab${open ? " tc-tab-open" : ""}`}
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls="theme-panel"
      >
        <span className="tc-tab-dots" aria-hidden="true">
          <i style={{ background: current.swatches[0] }} />
          <i style={{ background: current.swatches[4] }} />
          <i style={{ background: current.swatches[5] }} />
        </span>
        <span className="tc-tab-label">Theme</span>
      </button>

      {open && (
        <div ref={panel} id="theme-panel" className="tc-panel" role="dialog" aria-label="Theme">
          <div className="tc-head">
            <strong>Theme</strong>
            <button className="tc-x" onClick={() => setOpen(false)} aria-label="Close theme panel">×</button>
          </div>

          <div role="radiogroup" aria-label="Theme" className="tc-themes">
            {THEMES.map((t) => (
              <button
                key={t.id}
                role="radio"
                aria-checked={theme === t.id}
                className={`tc-theme${theme === t.id ? " tc-theme-on" : ""}`}
                onClick={() => apply(t.id)}
              >
                <span className="tc-swatches" aria-hidden="true">
                  {t.swatches.map((c, i) => <i key={i} style={{ background: c }} />)}
                </span>
                <span className="tc-name">
                  <span className="tc-name-text">{t.name}</span>
                  <span className="tc-tags">
                    <em className="tc-mode">{t.mode}</em>
                    {t.id === THEME_SETTINGS.defaultTheme && <em>Live</em>}
                  </span>
                </span>
                <span className="tc-note">{t.note}</span>
              </button>
            ))}
          </div>

          <div className="tc-foot">
            <span className="tc-label">Make it the live theme</span>
            <span className="tc-help">
              In <code>lib/theme.ts</code> set:
            </span>
            <div className="tc-code">
              <code>{snippet}</code>
              <button onClick={copy}>{copied ? "Copied" : "Copy"}</button>
            </div>
            <span className="tc-help">
              Set <code>showCustomizer: false</code> to hide this tab. Your choice is saved in this browser only.
            </span>
          </div>
        </div>
      )}
    </>
  );
}
