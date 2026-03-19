"use client";

import { motion } from "motion/react";

// ─── Types ────────────────────────────────────────────────────────────────────

interface Step {
  number: number;
  title: string;
  description: string;
}

// ─── Data ─────────────────────────────────────────────────────────────────────

const STEPS: Step[] = [
  {
    number: 1,
    title: "Échange & Clarification",
    description:
      "Discussion approfondie pour comprendre vos objectifs, vos contraintes et proposer la meilleure solution.",
  },
  {
    number: 2,
    title: "Devis & Proposition",
    description:
      "Présentation d'un devis détaillé avec la solution technique adaptée à votre projet et votre budget. Pas de surprises.",
  },
  {
    number: 3,
    title: "Validation & Démarrage",
    description:
      "Signature du devis et lancement du projet. Je définis avec vous un calendrier clair avec des points d'étape réguliers.",
  },
  {
    number: 4,
    title: "Développement & Suivi",
    description:
      "Exécution du projet avec des points de suivi adaptés à vos besoins. Vous restez impliqué à chaque étape importante.",
  },
  {
    number: 5,
    title: "Livraison & Maintenance",
    description:
      "Livraison finale, formation à votre outil, et maintenance en place.",
  },
];

// ─── StepRow ─────────────────────────────────────────────────────────────────

function StepContent({ step }: { step: Step }) {
  return (
    <>
      <span className="text-xs font-semibold uppercase tracking-wider text-primary">
        Étape {String(step.number).padStart(2, "0")}
      </span>
      <h3 className="text-base font-semibold text-foreground">{step.title}</h3>
      <p className="text-sm leading-relaxed text-muted-foreground">
        {step.description}
      </p>
    </>
  );
}

function StepRow({ step, index }: { step: Step; index: number }) {
  const isLeft = index % 2 === 0;

  return (
    <div className="grid grid-cols-[auto_1fr] items-start gap-x-4 md:grid-cols-[1fr_auto_1fr] md:items-center md:gap-x-10">
      {/* Left — desktop only, visible when isLeft */}
      <div className="hidden md:flex md:justify-end">
        {isLeft ? (
          <motion.div
            initial={{ opacity: 0, x: -44 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.9, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="flex max-w-xs flex-col gap-1.5"
          >
            <StepContent step={step} />
          </motion.div>
        ) : null}
      </div>

      {/* Dot */}
      <motion.div
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.4, ease: "backOut" }}
        className="relative z-10 mt-1 size-3 rounded-full bg-primary ring-4 ring-background md:mt-0"
        aria-hidden="true"
      />

      {/* Right — always visible on mobile, visible when !isLeft on desktop */}
      <div className="flex justify-start">
        {/* Mobile: always show content */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.9, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="flex flex-col gap-1.5 md:hidden"
        >
          <StepContent step={step} />
        </motion.div>

        {/* Desktop: only show when !isLeft */}
        {!isLeft ? (
          <motion.div
            initial={{ opacity: 0, x: 44 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.9, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="hidden md:flex max-w-xs flex-col gap-1.5"
          >
            <StepContent step={step} />
          </motion.div>
        ) : null}
      </div>
    </div>
  );
}

// ─── Main component ───────────────────────────────────────────────────────────

export function Process() {
  return (
    <section
      id="processus"
      aria-labelledby="process-title"
      className="px-6 py-16 md:py-24"
    >
      <div className="mx-auto w-full max-w-3xl">
        {/* Titre */}
        <motion.h2
          id="process-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.8 }}
          transition={{ duration: 0.7, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="mb-12 md:mb-20 font-display font-normal text-4xl tracking-tight text-foreground sm:text-5xl"
        >
          Un process simple et transparent
        </motion.h2>

        {/* Timeline */}
        <div className="relative">
          {/* Ligne — gauche sur mobile, centrée sur desktop */}
          <motion.div
            aria-hidden="true"
            className="absolute left-1.5 md:left-1/2 top-0 w-px -translate-x-1/2 bg-border"
            initial={{ height: 0 }}
            whileInView={{ height: "100%" }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 2.5, ease: "linear" }}
          />

          <div className="flex flex-col gap-10 md:gap-20">
            {STEPS.map((step, i) => (
              <StepRow key={step.number} step={step} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
