"use client";

import { useState, useEffect } from "react";

export function useActiveSection(ids: string[]): string {
  const [active, setActive] = useState(ids[0]);

  useEffect(() => {
    // Cache les références DOM une seule fois (évite getElementById à chaque scroll)
    const elements = ids.map((id) => document.getElementById(id));
    let rafId: number | null = null;

    const handleScroll = () => {
      // Throttle via rAF : au plus 1 calcul par frame (~16ms), pas 1 par pixel
      if (rafId !== null) return;
      rafId = requestAnimationFrame(() => {
        rafId = null;
        const scrollY = window.scrollY;
        const vh = window.innerHeight;
        let current = ids[0];

        for (let i = 0; i < elements.length; i++) {
          const el = elements[i];
          if (!el) continue;
          if (el.offsetTop <= scrollY + vh * 0.4) current = ids[i];
        }
        setActive(current);
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [ids]);

  return active;
}
