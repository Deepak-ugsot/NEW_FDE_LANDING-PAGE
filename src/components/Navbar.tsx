"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ArrowSwap } from "@/components/icons";
import { applyHref, navLinks, site } from "@/lib/site";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);

  // Transparent over the hero; frosted once the page scrolls.
  // Slides away while scrolling down and returns on scroll up.
  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 8);
      if (Math.abs(y - lastY) > 6) {
        setHidden(y > lastY && y > 160);
        lastY = y;
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // While the mobile menu is open: lock page scroll, close on Escape,
  // and close if the window grows past the mobile breakpoint.
  useEffect(() => {
    if (!open) return;
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const mq = window.matchMedia("(min-width: 900px)");
    const onMq = () => mq.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header
      className={`sticky top-0 z-50 grid h-(--nav-h) grid-cols-[auto_1fr_auto] items-center gap-6 border-b border-ink/8 px-(--side) transition-[background-color,backdrop-filter,translate] duration-300 ease-out ${
        hidden && !open ? "-translate-y-full" : ""
      } ${
        open
          ? "bg-white"
          : scrolled
            ? "bg-white/82 backdrop-blur-[14px] backdrop-saturate-[1.4]"
            : "bg-transparent"
      }`}
    >
      <a href="#top" aria-label={`${site.org.name}: ${site.name} home`} onClick={close} className="block rounded-[4px]">
        <Image
          src={site.org.logo}
          alt={site.org.name}
          width={2000}
          height={640}
          priority
          sizes="140px"
          className="h-9 w-auto nav:h-10"
        />
      </a>

      {/* Desktop links */}
      <nav aria-label="Main" className="hidden justify-center nav:flex">
        <ul className="flex items-center gap-1 xl:gap-4">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="rounded-[4px] px-2 py-2 text-base font-medium text-ink-soft transition-colors hover:text-ink lg:px-4"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <a href={applyHref} className="btn btn-rim btn-dark hidden min-h-[46px] px-4 nav:inline-flex">
        Apply now
        <ArrowSwap />
      </a>

      {/* Mobile menu toggle */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? "Close menu" : "Open menu"}
        className="col-start-3 grid size-10 place-items-center rounded-[4px] border border-line bg-white nav:hidden"
      >
        <span aria-hidden="true" className="relative block h-3 w-4.5">
          <i
            className={`absolute left-0 h-[1.75px] w-full bg-ink transition-transform duration-300 ${
              open ? "top-1/2 -translate-y-1/2 rotate-45" : "top-0.5"
            }`}
          />
          <i
            className={`absolute left-0 h-[1.75px] w-full bg-ink transition-transform duration-300 ${
              open ? "top-1/2 -translate-y-1/2 -rotate-45" : "bottom-0.5"
            }`}
          />
        </span>
      </button>

      {/* Mobile menu panel */}
      <div
        id="mobile-menu"
        inert={!open}
        className={`absolute inset-x-0 top-full flex h-[calc(100dvh-100%)] flex-col bg-white transition-[opacity,visibility] duration-200 nav:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <nav aria-label="Mobile" data-lenis-prevent className="flex-1 overflow-y-auto px-(--side)">
          <ul>
            {navLinks.map((link) => (
              <li key={link.href} className="border-b border-line">
                <a
                  href={link.href}
                  onClick={close}
                  className="flex items-center justify-between py-4 text-xl font-medium tracking-tight text-ink"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="border-t border-line px-(--side) pt-4 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
          <a href={applyHref} onClick={close} className="btn btn-rim btn-dark w-full">
            Apply now
            <ArrowSwap />
          </a>
        </div>
      </div>
    </header>
  );
}
