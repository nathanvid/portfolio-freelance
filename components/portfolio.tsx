"use client";

import Image from "next/image";
import { motion, type Variants } from "motion/react";
import { cn } from "@/lib/utils";

// ─── Types ────────────────────────────────────────────────────────────────────

type ProjectStatus = "completed" | "in_progress";

interface ProjectSection {
  label: string;
  content: string;
}

interface ProjectImage {
  src: string;
  alt: string;
}

interface Project {
  id: string;
  title: string;
  status: ProjectStatus;
  image?: ProjectImage;
  sections: ProjectSection[];
}

interface PortfolioProps {
  title?: string;
  intro?: string;
  projects?: Project[];
}

// ─── Data ─────────────────────────────────────────────────────────────────────

const DEFAULT_PROJECTS: Project[] = [
  {
    id: "artiste-peintre",
    title: "Boutique e-commerce pour artiste peintre",
    status: "completed",
    image: {
      src: "/projects/artiste-peintre.png",
      alt: "Capture d'écran de la boutique e-commerce pour artiste peintre",
    },
    sections: [
      {
        label: "Le défi",
        content: "Vendre ses œuvres en ligne avec un parcours d'achat simple.",
      },
      {
        label: "La solution",
        content: "Boutique e-commerce sur-mesure, du catalogue au paiement.",
      },
      {
        label: "Le résultat",
        content: "Gestion autonome des ventes, dans un univers visuel fidèle à son art.",
      },
    ],
  },
  {
    id: "acupunctrice",
    title: "Site de prise de rendez-vous pour acupunctrice",
    status: "in_progress",
    image: {
      src: "/projects/acupunctrice.png",
      alt: "Capture d'écran du site de prise de rendez-vous pour acupunctrice",
    },
    sections: [
      {
        label: "Le besoin",
        content:
          "Simplifier la prise de rendez-vous et offrir une présence professionnelle en ligne.",
      },
      {
        label: "La solution",
        content:
          "Développement d'un site vitrine avec système de réservation intégré, optimisé pour le référencement local.",
      },
    ],
  },
];

// ─── Animation variants ───────────────────────────────────────────────────────

const container: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.25, delayChildren: 0.15 },
  },
};

const slideLeft: Variants = {
  hidden: { opacity: 0, x: -40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 1.1, ease: [0.21, 0.47, 0.32, 0.98] },
  },
};

// ─── Sub-components ───────────────────────────────────────────────────────────

function StatusBadge({ status }: { status: ProjectStatus }) {
  if (status === "completed") return null;

  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-medium text-amber-700 dark:bg-amber-900/30 dark:text-amber-400">
      <span
        aria-hidden="true"
        className="size-1.5 animate-pulse rounded-full bg-amber-500"
      />
      En cours
    </span>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <motion.article
      variants={slideLeft}
      aria-label={project.title}
      className={cn(
        "flex flex-1 flex-col gap-6 rounded-2xl border border-border bg-card p-6",
        "transition-shadow duration-200 hover:shadow-md"
      )}
    >
      {/* Image */}
      <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-muted">
        {project.image ? (
          <Image
            src={project.image.src}
            alt={project.image.alt}
            fill
            className="object-cover object-top"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-sm text-muted-foreground">
            Aperçu à venir
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-col gap-4">
        <header className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
          <h3 className="text-base font-semibold leading-snug text-card-foreground">
            {project.title}
          </h3>
          <StatusBadge status={project.status} />
        </header>

        <dl className="grid grid-cols-2 gap-4 sm:grid-cols-3">
          {project.sections.map((section) => (
            <div key={section.label} className="flex flex-col gap-1">
              <dt className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                {section.label}
              </dt>
              <dd className="text-sm leading-relaxed text-foreground/80">
                {section.content}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </motion.article>
  );
}

// ─── Main component ───────────────────────────────────────────────────────────

export function Portfolio({
  title = "Mes réalisations",
  intro = "Des solutions sur-mesure pour des clients réels.",
  projects = DEFAULT_PROJECTS,
}: PortfolioProps) {
  return (
    <section
      id="realisations"
      aria-labelledby="portfolio-title"
      className="flex md:min-h-screen flex-col justify-center px-6 py-16 md:py-24"
    >
      <motion.div
        className="mx-auto w-full max-w-6xl"
        variants={container}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        {/* Header */}
        <div className="mb-12 flex flex-col gap-4">
          <motion.h2
            id="portfolio-title"
            variants={slideLeft}
            className="font-display font-normal text-4xl tracking-tight text-foreground sm:text-5xl"
          >
            {title}
          </motion.h2>
          <motion.p variants={slideLeft} className="max-w-xl text-base leading-relaxed text-muted-foreground">
            {intro}
          </motion.p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </motion.div>
    </section>
  );
}
