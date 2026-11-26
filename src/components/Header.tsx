"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { NAV, QUICK_LINKS, SITE, navKeyFromPath } from "@/lib/site";
import { Container, Svg } from "./ui";

function Socials({ className = "" }: { className?: string }) {
  // One Figma asset (X · Instagram · YouTube) with a hit area over each glyph.
  const hits = [
    { label: "X (Twitter)", href: SITE.social.x, cls: "left-0 w-6" },
    { label: "Instagram", href: SITE.social.instagram, cls: "left-11.75 w-5.5" },
    { label: "YouTube", href: SITE.social.youtube, cls: "left-23.25 w-6.5" },
  ];
  return (
    <div className={`relative h-5.25 shrink-0 ${className}`}>
      <Svg src="/img/ui/socials.svg" width={118.496} height={21.2803} />
      {hits.map((h) => (
        <a
          key={h.label}
          href={h.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={h.label}
          className={`absolute -inset-y-1.5 rounded-md transition-[background-color,transform] duration-300 hover:-translate-y-0.5 hover:bg-maroon/10 ${h.cls}`}
        />
      ))}
    </div>
  );
}

function SearchBox() {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const wrap = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (open) input.current?.focus();
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onClick = (e: MouseEvent) => {
      if (wrap.current && !wrap.current.contains(e.target as Node) && !q) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("mousedown", onClick);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("mousedown", onClick);
    };
  }, [open, q]);

  return (
    <form
      ref={wrap}
      role="search"
      onSubmit={(e) => {
        e.preventDefault();
        const term = q.trim();
        if (!term) return;
        router.push(`/search?q=${encodeURIComponent(term)}`);
        setOpen(false);
      }}
      className="relative h-8.5 w-12 xl:w-70"
    >
      {/* Closed state — Figma "Search / Property 1=Closed" */}
      <button
        type="button"
        aria-label="Open search"
        aria-expanded={open}
        onClick={() => setOpen(true)}
        className={`absolute left-0 top-0 h-8.5 w-12 overflow-hidden transition-opacity duration-300 ${open ? "pointer-events-none opacity-0" : "opacity-100"}`}
      >
        <Svg src="/img/ui/search.svg" width={280} height={34} className="transition-transform duration-300 hover:scale-110" />
      </button>

      {/* Open state — Figma "Search / Property 1=Open" */}
      <div
        className={`absolute left-0 top-0 z-50 flex h-8.5 w-70 items-center gap-3 rounded-search bg-field px-4 py-2.25 shadow-black/5 transition-[clip-path,opacity] duration-500 ease-editorial  ${
          open ? "opacity-100 shadow-lg clip-open xl:shadow-none" : "pointer-events-none opacity-0 clip-closed"
        }`}
      >
        <Svg src="/img/ui/search-icon-sm.svg" width={17} height={16} className="shrink-0 opacity-60" />
        <input
          ref={input}
          value={q}
          onChange={(e) => setQ(e.target.value)}
          tabIndex={open ? 0 : -1}
          placeholder="Search The Brahmans’ Journal"
          aria-label="Search The Brahmans’ Journal"
          className="min-w-0 flex-1 bg-transparent text-meta font-medium text-ink outline-none placeholder:text-subtle"
        />
      </div>
    </form>
  );
}

function Drawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const pathname = usePathname();
  const active = navKeyFromPath(pathname);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.documentElement.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  return (
    <div className={`fixed inset-0 z-60 ${open ? "" : "pointer-events-none"}`} aria-hidden={!open}>
      <div
        onClick={onClose}
        className={`absolute inset-0 bg-black/40 backdrop-blur-xs transition-opacity duration-500 ${open ? "opacity-100" : "opacity-0"}`}
      />
      <nav
        aria-label="Site menu"
        className={`absolute inset-y-0 left-0 flex w-80 flex-col overflow-y-auto bg-white px-8 pb-10 pt-8 transition-[transform,box-shadow] duration-500 ease-editorial ${
          open ? "translate-x-0 shadow-2xl" : "-translate-x-full shadow-none"
        }`}
      >
        <div className="flex items-center justify-between">
          <Link href="/" onClick={onClose} className="font-script text-display text-maroon">
            {SITE.name}
          </Link>
          <button onClick={onClose} aria-label="Close menu" className="relative size-8 transition-transform duration-300 hover:rotate-90">
            <span className="absolute left-1/2 top-1/2 h-0.5 w-5.5 -translate-1/2 rotate-45 rounded-full bg-icon" />
            <span className="absolute left-1/2 top-1/2 h-0.5 w-5.5 -translate-1/2 -rotate-45 rounded-full bg-icon" />
          </button>
        </div>
        <p className="mt-3 text-meta uppercase text-muted">{SITE.tagline.join(" • ")}</p>

        <ul className="mt-10 flex flex-col border-t border-rule">
          {NAV.map((n, i) => (
            <li
              key={n.key}
              className={`border-b border-rule transition-[opacity,transform] duration-500 ease-editorial ${open ? "translate-x-0 opacity-100" : "-translate-x-4 opacity-0"}`}
              style={{ transitionDelay: open ? `${120 + i * 40}ms` : "0ms" }}
            >
              <Link
                href={n.href}
                onClick={onClose}
                className={`group flex items-center justify-between py-4 text-nav transition-colors hover:text-maroon ${
                  active === n.key ? "font-semibold text-maroon" : "text-ink"
                }`}
              >
                <span className="trim-cap">{n.label}</span>
                <Svg
                  src="/img/ui/next.svg"
                  width={18}
                  height={15}
                  className="-translate-x-2 opacity-0 transition-[opacity,transform] duration-300 group-hover:translate-x-0 group-hover:opacity-40"
                />
              </Link>
            </li>
          ))}
        </ul>

        <p className="mt-10 text-card font-medium text-black">Quick Links</p>
        <ul className="mt-4 flex flex-col gap-3 text-meta text-ink-soft">
          {QUICK_LINKS.map((l) => (
            <li key={l.href}>
              <Link href={l.href} onClick={onClose} className="link-sweep hover:text-maroon">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-10">
          <Socials />
        </div>
      </nav>
    </div>
  );
}

function Navbar() {
  const pathname = usePathname();
  const active = navKeyFromPath(pathname);
  const idx = NAV.findIndex((n) => n.key === active);
  const scroller = useRef<HTMLDivElement>(null);
  const [stuck, setStuck] = useState(false);
  const sentinel = useRef<HTMLDivElement>(null);

  // keep the active tab in view on small screens
  useEffect(() => {
    const el = scroller.current?.querySelector<HTMLElement>(`[data-key="${active}"]`);
    el?.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
  }, [active]);

  useEffect(() => {
    const s = sentinel.current;
    if (!s) return;
    const io = new IntersectionObserver(([e]) => setStuck(!e.isIntersecting));
    io.observe(s);
    return () => io.disconnect();
  }, []);

  return (
    <>
      <div ref={sentinel} aria-hidden className="h-px" />
      <div
        className={`sticky top-0 z-40 -mt-px transition-[background-color,box-shadow] duration-300 ${
          stuck ? "bg-white/95 shadow-sm shadow-black/5 backdrop-blur-md" : "bg-white"
        }`}
      >
        <Container>
          <nav aria-label="Sections" ref={scroller} className="overflow-x-auto no-scrollbar">
            <div className="relative flex h-7.75 min-w-224 items-center border-y border-rule lg:min-w-0">
              {NAV.map((n) => {
                const isActive = n.key === active;
                return (
                  <Link
                    key={n.key}
                    href={n.href}
                    data-key={n.key}
                    aria-current={isActive ? "page" : undefined}
                    className={`flex h-full min-w-0 flex-1 items-center justify-center p-2.5 text-nav whitespace-nowrap transition-colors duration-300 ${
                      isActive ? "font-semibold text-maroon" : "text-ink hover:text-maroon"
                    }`}
                  >
                    <span className="trim-cap">{n.label}</span>
                  </Link>
                );
              })}
              {/* active indicator — slides between tabs */}
              <span
                aria-hidden
                className="absolute -top-px h-0.5 bg-maroon transition-[left] duration-500 ease-editorial"
                style={{ left: `${(idx * 100) / NAV.length}%`, width: `${100 / NAV.length}%` }}
              />
            </div>
          </nav>
        </Container>
      </div>
    </>
  );
}

export function Header() {
  const [menu, setMenu] = useState(false);
  return (
    <header>
      <Container>
        <div className="flex flex-wrap items-start xl:flex-nowrap">
          {/* left: menu + search */}
          <div className="order-1 flex flex-1 items-center gap-3.5 pt-5 xl:gap-6.75 xl:pt-14.5">
            <button
              aria-label="Open menu"
              onClick={() => setMenu(true)}
              className="group flex h-8.5 items-center transition-transform duration-300 hover:scale-110"
            >
              <Svg src="/img/ui/menu.svg" width={22} height={20} />
            </button>
            <SearchBox />
          </div>

          {/* center: masthead */}
          <div className="order-3 flex w-full animate-fade-up flex-col items-center pt-4 xl:order-2 xl:w-auto xl:pt-7.25">
            <Link href="/" className="font-script text-masthead-sm text-maroon transition-opacity duration-300 hover:opacity-85 md:text-masthead">
              <p className="whitespace-nowrap">{SITE.name}</p>
            </Link>
            <div className="mt-3 flex items-center gap-2 text-meta text-muted md:mt-3.5 md:gap-2.5 md:text-nav">
              <p className="whitespace-nowrap uppercase">{SITE.tagline[0]}</p>
              <Svg src="/img/ui/dot6.svg" width={6} height={6} />
              <p className="whitespace-nowrap uppercase">{SITE.tagline[1]}</p>
            </div>
          </div>

          {/* right: socials */}
          <div className="order-2 flex flex-1 justify-end pt-6.25 xl:order-3 xl:pt-16">
            <Socials />
          </div>
        </div>
      </Container>

      <div className="mt-5 md:mt-6.75">
        <Navbar />
      </div>
      <Drawer open={menu} onClose={() => setMenu(false)} />
    </header>
  );
}
