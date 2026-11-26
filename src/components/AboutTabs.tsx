"use client";

import { useEffect, useState, type ReactNode } from "react";

const TABS = [
  { id: "about", label: "About Us" },
  { id: "awards", label: "Awards" },
  { id: "members", label: "Members" },
] as const;
type TabId = (typeof TABS)[number]["id"];

export function AboutTabs({ panels }: { panels: Record<TabId, ReactNode> }) {
  const [tab, setTab] = useState<TabId>("about");

  useEffect(() => {
    const fromHash = () => {
      const h = window.location.hash.replace("#", "") as TabId;
      if (TABS.some((t) => t.id === h)) setTab(h);
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, []);

  return (
    <>
      <div role="tablist" aria-label="About The Brahmans’ Journal" className="flex flex-wrap items-center gap-x-7.75 gap-y-3 text-section">
        {TABS.map((t) => {
          const active = t.id === tab;
          return (
            <button
              key={t.id}
              role="tab"
              aria-selected={active}
              aria-controls={`panel-${t.id}`}
              onClick={() => {
                setTab(t.id);
                history.replaceState(null, "", t.id === "about" ? window.location.pathname : `#${t.id}`);
              }}
              className={`transition-colors duration-300 ${active ? "font-medium text-black" : "text-muted hover:text-black"}`}
            >
              <span className="trim-cap inline-block">{t.label}</span>
            </button>
          );
        })}
      </div>
      {TABS.map((t) => (
        <div key={t.id} id={`panel-${t.id}`} role="tabpanel" hidden={t.id !== tab} className="animate-fade-in">
          {panels[t.id]}
        </div>
      ))}
    </>
  );
}
