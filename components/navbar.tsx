"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { useActiveSection } from "@/hooks/use-active-section";
import { cn } from "@/lib/utils";

const links = [
  { id: "hero",      label: "Accueil" },
  { id: "process",   label: "Process" },
  { id: "services",  label: "Services" },
  { id: "about",     label: "À propos" },
  { id: "contact",   label: "Contact" },
];

const SECTION_IDS = links.map((l) => l.id);

// Tangente hyperbolique normalisée sur [0, 1]
function tanhEase(t: number, k = 5): number {
  const a = Math.tanh(-k / 2);
  const b = Math.tanh(k / 2);
  return (Math.tanh(k * (t - 0.5)) - a) / (b - a);
}

function scrollToSection(id: string, cachedTops: Record<string, number>) {
  const target = cachedTops[id] ?? 0;
  const start = window.scrollY;
  const distance = target - start;
  const duration = 900;
  let startTime: number | null = null;

  function step(timestamp: number) {
    if (!startTime) startTime = timestamp;
    const elapsed = timestamp - startTime;
    const t = Math.min(elapsed / duration, 1);
    window.scrollTo(0, start + distance * tanhEase(t));
    if (t < 1) requestAnimationFrame(step);
  }

  requestAnimationFrame(step);
}

const navPill =
  "flex items-center gap-1 rounded-full border border-border/60 bg-background/80 backdrop-blur-md px-2 py-2 shadow-lg shadow-black/[0.08]";

export function Navbar() {
  const active = useActiveSection(SECTION_IDS);
  const cachedTops = useRef<Record<string, number>>({});
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const measure = () => {
      const tops: Record<string, number> = {};
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el) tops[id] = el.getBoundingClientRect().top + window.scrollY;
      }
      cachedTops.current = tops;
    };

    measure();
    window.addEventListener("resize", measure, { passive: true });
    return () => window.removeEventListener("resize", measure);
  }, []);

  const handleNavClick = (id: string) => {
    scrollToSection(id, cachedTops.current);
    setMenuOpen(false);
  };

  const logoBtn = (
    <button
      onClick={() => handleNavClick("hero")}
      className="flex items-center gap-2 px-3 py-1"
    >
      <Image
        src="/Logo Nathan Vidal.svg"
        alt="Logo Nathan Vidal"
        width={20}
        height={20}
      />
      <span className="hidden sm:inline text-sm font-semibold tracking-tight">Nathan Vidal</span>
    </button>
  );

  return (
    <div className="fixed top-4 md:top-6 left-1/2 -translate-x-1/2 z-50">
      {/* ── Desktop nav ────────────────────────────────────────────── */}
      <nav className={cn(navPill, "hidden md:flex")}>
        <div className="mr-1">{logoBtn}</div>
        <div className="w-px h-4 bg-border mx-1" />

        <LayoutGroup>
          {links.map(({ id, label }) => (
            <button
              key={id}
              onClick={() => handleNavClick(id)}
              className={cn(
                "relative rounded-full px-4 py-1.5 text-sm font-medium transition-colors duration-200",
                active === id
                  ? "text-background"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {active === id && (
                <motion.div
                  layoutId="active-pill"
                  className="absolute inset-0 bg-foreground rounded-full"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              <span className="relative z-10">{label}</span>
            </button>
          ))}
        </LayoutGroup>

        <div className="hidden lg:block w-px h-4 bg-border mx-1" />
        <a
          href="tel:+33782934909"
          className="hidden lg:flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
        >
          07 82 93 49 09
        </a>
      </nav>

      {/* ── Mobile nav ─────────────────────────────────────────────── */}
      <nav className={cn(navPill, "md:hidden")}>
        {logoBtn}
        <div className="w-px h-4 bg-border mx-1" />
        <button
          onClick={() => setMenuOpen((o) => !o)}
          className="rounded-full p-2 text-muted-foreground hover:text-foreground transition-colors"
          aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          >
            {menuOpen ? (
              <>
                <line x1="3" y1="3" x2="13" y2="13" />
                <line x1="13" y1="3" x2="3" y2="13" />
              </>
            ) : (
              <>
                <line x1="2" y1="4" x2="14" y2="4" />
                <line x1="2" y1="8" x2="14" y2="8" />
                <line x1="2" y1="12" x2="14" y2="12" />
              </>
            )}
          </svg>
        </button>
      </nav>

      {/* ── Mobile dropdown ────────────────────────────────────────── */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="md:hidden mt-2 rounded-2xl border border-border/60 bg-background/80 backdrop-blur-md p-2 shadow-lg shadow-black/[0.08]"
          >
            {links.map(({ id, label }) => (
              <button
                key={id}
                onClick={() => handleNavClick(id)}
                className={cn(
                  "w-full rounded-xl px-4 py-2.5 text-left text-sm font-medium transition-colors",
                  active === id
                    ? "bg-foreground text-background"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
                )}
              >
                {label}
              </button>
            ))}
            <a
              href="tel:+33782934909"
              className="flex w-full rounded-xl px-4 py-2.5 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted"
            >
              📞 07 82 93 49 09
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
