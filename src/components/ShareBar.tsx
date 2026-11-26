"use client";

import { useState } from "react";
import { Svg } from "./ui";

export function ShareBar({ title }: { title: string }) {
  const [copied, setCopied] = useState(false);

  async function share() {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title, url });
        return;
      } catch {
        /* cancelled — fall through to copy */
      }
    }
    await navigator.clipboard?.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  }

  function tweet() {
    const url = new URL("https://x.com/intent/post");
    url.searchParams.set("text", title);
    url.searchParams.set("url", window.location.href);
    window.open(url.toString(), "_blank", "noopener,noreferrer,width=600,height=520");
  }

  return (
    <div className="flex items-center gap-8 text-nav font-medium text-black md:gap-12.5">
      <button onClick={share} className="group relative flex items-center gap-3 transition-colors hover:text-maroon">
        <Svg src="/img/ui/share.svg" width={21} height={18} className="transition-transform duration-300 group-hover:-rotate-12" />
        <span className="trim-cap">{copied ? "Link copied" : "Share"}</span>
      </button>
      <button onClick={tweet} className="group flex items-center gap-3 transition-colors hover:text-maroon">
        <Svg src="/img/ui/tweet.svg" width={20} height={18} className="transition-transform duration-300 group-hover:scale-110" />
        <span className="trim-cap">Tweet this Article</span>
      </button>
    </div>
  );
}
