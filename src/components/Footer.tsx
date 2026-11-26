import Image from "next/image";
import Link from "next/link";
import { NAV, QUICK_LINKS, SITE } from "@/lib/site";
import { Container } from "./ui";
import { Reveal } from "./Reveal";

const colHead = "text-card font-medium leading-4.5 text-black";
const colLink = "text-meta leading-4.5 text-ink-soft";

export function Footer() {
  const socials = [
    { label: "Facebook", href: SITE.social.facebook },
    { label: "X (Twitter)", href: SITE.social.x },
    { label: "Instagram", href: SITE.social.instagram },
    { label: "YouTube", href: SITE.social.youtube },
  ];

  return (
    <footer className="mb-7.25 mt-16">
      <Container>
        <Reveal className="relative isolate overflow-hidden bg-white px-6 pb-8 pt-6.75 md:min-h-82.5 md:px-12.5 md:pb-8">
          <Image
            src="/img/ui/footer-bg.webp"
            alt=""
            fill
            sizes="(min-width: 1352px) 1352px, 100vw"
            className="-z-10 object-cover opacity-15"
          />

          <div className="flex flex-col gap-10 lg:flex-row lg:gap-0">
            {/* brand */}
            <div className="lg:w-80 lg:shrink-0">
              <Link href="/" className="font-script text-display text-black transition-colors hover:text-maroon">
                <span className="trim-cap">{SITE.name}</span>
              </Link>
              <p className="mt-6.25 text-meta leading-4.5 text-ink-soft">
                Founded in 2014, The Brahmans’ Journal serves as the voice of the student body, delivering insightful stories,
                investigative reports, and creative expressions that reflect realities within and beyond the university. With a
                commitment to truth, integrity, and responsible journalism, we strive to inform, inspire, and empower the UB
                Lipa community.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:ml-16 lg:flex lg:gap-0 lg:pt-5.75">
              {/* site directory */}
              <nav aria-label="Site directory" className="lg:w-28.75">
                <p className={colHead}>Site Directory</p>
                <ul className="mt-5 flex flex-col gap-3">
                  {NAV.map((n) => (
                    <li key={n.key}>
                      <Link href={n.href} className={`${colLink} link-sweep block w-fit trim-cap transition-colors hover:text-maroon`}>
                        {n.footer}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>

              {/* quick links */}
              <nav aria-label="Quick links" className="lg:ml-22 lg:w-31.5">
                <p className={colHead}>Quick Links</p>
                <ul className="mt-5 flex flex-col gap-3">
                  {QUICK_LINKS.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} className={`${colLink} link-sweep block w-fit trim-cap transition-colors hover:text-maroon`}>
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>

              {/* contact */}
              <address className="col-span-2 not-italic sm:col-span-1 lg:ml-21.5 lg:w-69.5">
                <p className={colHead}>Contact Us</p>
                <p className={`mt-5 ${colLink}`}>Office: {SITE.office}</p>
                <p className={`mt-6.25 ${colLink}`}>
                  Email:{" "}
                  <a href={`mailto:${SITE.email}`} className="link-sweep transition-colors hover:text-maroon">
                    {SITE.email}
                  </a>
                </p>
                <p className={`mt-5.25 ${colLink}`}>
                  Phone Number:{" "}
                  <a href={SITE.phoneHref} className="link-sweep transition-colors hover:text-maroon">
                    {SITE.phone}
                  </a>
                </p>
              </address>
            </div>
          </div>

          <div className="mt-12 flex flex-col-reverse gap-4 md:absolute md:inset-x-12.5 md:bottom-8.25 md:mt-0 md:flex-row md:items-end md:justify-between">
            <p className="text-micro text-date">Copyright 2014 The Brahmans’ Journal. All rights reserved.</p>
            <ul className="flex flex-wrap gap-x-10 gap-y-2">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-micro font-medium text-date underline decoration-1 underline-offset-2 transition-colors hover:text-maroon"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </Container>
    </footer>
  );
}
