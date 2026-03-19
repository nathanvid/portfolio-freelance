"use client";

import type { CSSProperties } from "react";
import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { ThreeDMarquee } from "@/components/ui/3d-marquee";

// ─── Types ────────────────────────────────────────────────────────────────────

interface HeroCTAProps {
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel: string;
  secondaryHref: string;
}

interface HeroProps {
  title: string;
  subtitle: string;
  intro: string;
  cta: HeroCTAProps;
}

// ─── Animation variants ───────────────────────────────────────────────────────

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.14, delayChildren: 0.2 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.21, 0.47, 0.32, 0.98] as const },
  },
};

// ─── Marquee background ───────────────────────────────────────────────────────

// Hissés au niveau module : évite de recréer des objets style à chaque render
const overlayLeft: CSSProperties = {
  background: "linear-gradient(to right, var(--background) 30%, transparent 65%)",
};
const overlayTopBottom: CSSProperties = {
  background: "linear-gradient(to bottom, var(--background) 0%, transparent 15%, transparent 85%, var(--background) 100%)",
};

function HeroBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="absolute inset-y-0 right-0 w-3/4"
      >
        <ThreeDMarquee className="h-full rounded-none opacity-80" />
      </motion.div>

      {/* Overlay gauche — fondu depuis le bord gauche pour isoler le texte */}
      <div className="absolute inset-0" style={overlayLeft} />
      {/* Overlay bords haut/bas */}
      <div className="absolute inset-0" style={overlayTopBottom} />
    </div>
  );
}

// ─── Main component ───────────────────────────────────────────────────────────

const defaultProps: HeroProps = {
  title: "Créons ensemble votre présence digitale",
  subtitle:
    "Développeur web spécialisé dans la création de sites performants et sur-mesure pour TPE, startups et artisans",
  intro:
    "Je transforme vos idées en solutions web concrètes — de la landing page à la boutique e-commerce complète, avec transparence totale et des délais tenus.",
  cta: {
    primaryLabel: "Réserver un appel découverte",
    primaryHref: "https://calendly.com/nathanp-vidal/30min",
    secondaryLabel: "Appeler moi au 07 82 93 49 09",
    secondaryHref: "tel:+33782934909",
  },
};

export function Hero({
  title = defaultProps.title,
  subtitle = defaultProps.subtitle,
  intro = defaultProps.intro,
  cta = defaultProps.cta,
}: Partial<HeroProps> = {}) {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative flex min-h-screen flex-col items-start justify-center overflow-hidden px-6 md:px-16"
    >
      <HeroBackground />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="relative z-10 flex max-w-xl flex-col items-start gap-6"
      >
        <motion.p variants={fadeUp} className="text-xs font-semibold uppercase tracking-widest text-primary">
          {subtitle}
        </motion.p>

        <motion.h1
          id="hero-title"
          variants={fadeUp}
          className="font-display font-normal text-5xl tracking-tight text-foreground sm:text-6xl lg:text-7xl"
        >
          {title}
        </motion.h1>

        <motion.p variants={fadeUp} className="max-w-xl text-base leading-loose text-muted-foreground">
          {intro}
        </motion.p>

        <motion.div variants={fadeUp} className="mt-2 flex flex-col items-start gap-3 sm:flex-row">
          <Button size="lg" asChild>
            <a href={cta.primaryHref} target="_blank" rel="noopener noreferrer">{cta.primaryLabel}</a>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <a href={cta.secondaryHref}>{cta.secondaryLabel}</a>
          </Button>
        </motion.div>
      </motion.div>
    </section>
  );
}
