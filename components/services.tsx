"use client";

import { useState, useRef, useLayoutEffect } from "react";
import { motion, AnimatePresence, type Variants } from "motion/react";
import { cn } from "@/lib/utils";

// ─── Types ────────────────────────────────────────────────────────────────────

interface ServiceList {
  label: string;
  items: string[];
}

interface Service {
  id: string;
  tab: string;
  title: string;
  subtitle: string;
  description: string;
  list: ServiceList;
  tags?: string[];
}

interface ServicesProps {
  title?: string;
  intro?: string;
  services?: Service[];
}

// ─── Data ─────────────────────────────────────────────────────────────────────

const DEFAULT_SERVICES: Service[] = [
  {
    id: "sites-web",
    tab: "Sites web",
    title: "Création de sites web personnalisés",
    subtitle: "Sites vitrines · Landing pages · Boutiques e-commerce",
    description:
      "Vous avez besoin d'une présence en ligne professionnelle ? Je conçois des sites web sur-mesure qui reflètent votre identité et convertissent vos visiteurs en clients.",
    list: {
      label: "Technologies utilisées",
      items: [
        "WordPress pour une gestion autonome",
        "Payload CMS et Sanity pour des projets plus techniques",
        "Solutions e-commerce intégrées",
      ],
    },
    tags: ["TPE", "Artisans", "Indépendants", "Startups", "Vente en ligne"],
  },
  {
    id: "seo",
    tab: "SEO",
    title: "SEO technique",
    subtitle: "Optimisation pour les moteurs de recherche",
    description:
      "Un beau site ne sert à rien s'il n'est pas visible. J'optimise votre site pour qu'il soit bien référencé sur Google et attire naturellement vos clients potentiels.",
    list: {
      label: "Inclus",
      items: [
        "Audit SEO complet",
        "Optimisation technique des pages",
        "Amélioration de la vitesse de chargement",
        "Conseils en référencement local",
      ],
    },
  },
  {
    id: "automatisation",
    tab: "Automatisation & IA",
    title: "Automatisation & Intelligence Artificielle",
    subtitle: "Gagnez du temps, augmentez votre efficacité",
    description:
      "Automatisez vos tâches répétitives et intégrez l'IA dans vos processus d'entreprise. Moins de temps perdu, plus de productivité.",
    list: {
      label: "Solutions proposées",
      items: [
        "Automatisation de processus via n8n",
        "Intégration d'agents IA",
        "Formation de vos équipes à l'utilisation de l'IA",
        "Mise en place de workflows personnalisés",
      ],
    },
  },
];

// ─── Animation variants ───────────────────────────────────────────────────────

const slideVariants: Variants = {
  enter: (dir: number) => ({ x: dir * 48, opacity: 0 }),
  center: {
    x: 0,
    opacity: 1,
    transition: { duration: 0.35, ease: [0.21, 0.47, 0.32, 0.98] },
  },
  exit: (dir: number) => ({
    x: dir * -48,
    opacity: 0,
    transition: { duration: 0.25, ease: [0.21, 0.47, 0.32, 0.98] },
  }),
};

// ─── ServiceContent ───────────────────────────────────────────────────────────
// Extrait pour être réutilisé dans le layer de mesure et le layer visible

function ServiceContent({ service }: { service: Service }) {
  return (
    <div className="grid gap-10 md:grid-cols-2 md:gap-16">
      {/* Gauche */}
      <div className="flex flex-col gap-4">
        <p className="text-xs font-semibold uppercase tracking-wider text-primary">
          {service.subtitle}
        </p>
        <h3 className="font-display font-normal text-2xl tracking-tight text-foreground md:text-3xl">
          {service.title}
        </h3>
        <p className="text-base leading-relaxed text-foreground/80">
          {service.description}
        </p>
        {service.tags && (
          <div className="mt-2 flex flex-wrap gap-2">
            {service.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-muted px-3 py-0.5 text-xs font-medium text-muted-foreground"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Droite */}
      <div className="flex flex-col gap-4">
        <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          {service.list.label}
        </p>
        <ul className="flex flex-col gap-3">
          {service.list.items.map((item) => (
            <li key={item} className="flex items-start gap-3">
              <span
                aria-hidden="true"
                className="mt-1.5 size-1.5 shrink-0 rounded-full bg-foreground"
              />
              <span className="text-sm leading-relaxed text-foreground/80">
                {item}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

// ─── Main component ───────────────────────────────────────────────────────────

export function Services({
  title = "Mes services",
  intro = "Des solutions web adaptées à votre activité et à votre budget.",
  services = DEFAULT_SERVICES,
}: ServicesProps) {
  const [activeId, setActiveId] = useState<string>(services[0].id);
  const [direction, setDirection] = useState<number>(1);
  const prevIndexRef = useRef<number>(0);

  // ── Mesure (C) ──────────────────────────────────────────────────────────────
  // Chaque panel est rendu invisible en absolu pour mesurer sa hauteur réelle.
  // useLayoutEffect s'exécute avant le premier paint → zéro flash.
  const [bodyHeight, setBodyHeight] = useState<number>(0);
  const measureRefs = useRef<(HTMLDivElement | null)[]>([]);

  useLayoutEffect(() => {
    function measure() {
      const heights = measureRefs.current.map((r) => r?.offsetHeight ?? 0);
      setBodyHeight(Math.max(...heights));
    }

    measure();

    // Recalcule si la fenêtre change de taille (responsive)
    const ro = new ResizeObserver(measure);
    measureRefs.current.forEach((ref) => { if (ref) ro.observe(ref); });
    return () => ro.disconnect();
  }, []);

  // ── Handlers ────────────────────────────────────────────────────────────────

  function handleChange(id: string) {
    const newIndex = services.findIndex((s) => s.id === id);
    setDirection(newIndex > prevIndexRef.current ? 1 : -1);
    prevIndexRef.current = newIndex;
    setActiveId(id);
  }

  const activeService = services.find((s) => s.id === activeId) ?? services[0];

  return (
    <section
      id="services"
      aria-labelledby="services-title"
      className="flex md:min-h-screen flex-col justify-center px-6 py-16 md:py-24"
    >
      <div className="mx-auto w-full max-w-6xl">
        {/* Header */}
        <div className="mb-8 md:mb-12 flex flex-col gap-3 md:gap-4">
          <h2
            id="services-title"
            className="font-display font-normal text-3xl tracking-tight text-foreground sm:text-4xl md:text-5xl"
          >
            {title}
          </h2>
          <p className="hidden md:block max-w-xl text-base leading-relaxed text-muted-foreground">
            {intro}
          </p>
        </div>

        {/* Card unifiée */}
        <div className="overflow-hidden rounded-2xl border border-border bg-card">

          {/* Tab bar — header de la card */}
          <div
            role="tablist"
            aria-label="Choisir un service"
            className="flex items-center gap-1 border-b border-border bg-muted/30 px-3 py-3"
          >
            {services.map((service) => (
              <button
                key={service.id}
                role="tab"
                id={`tab-${service.id}`}
                aria-selected={activeId === service.id}
                aria-controls={`panel-${service.id}`}
                onClick={() => handleChange(service.id)}
                className={cn(
                  "relative rounded-full px-2.5 md:px-4 py-1 md:py-1.5 text-xs md:text-sm font-medium outline-none",
                  "focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                  activeId === service.id
                    ? "text-background"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {activeId === service.id && (
                  <motion.span
                    layoutId="active-tab-pill"
                    className="absolute inset-0 rounded-full bg-foreground"
                    transition={{ type: "spring", stiffness: 380, damping: 34 }}
                  />
                )}
                <span className="relative z-10">{service.tab}</span>
              </button>
            ))}
          </div>

          {/* Body — hauteur fixée sur le panel le plus haut (D) */}
          <div
            role="tabpanel"
            id={`panel-${activeService.id}`}
            aria-labelledby={`tab-${activeService.id}`}
            className="relative overflow-hidden"
            style={{ height: bodyHeight || undefined }}
          >
            {/* Layer de mesure — invisible, absolu, toujours rendu */}
            <div
              aria-hidden="true"
              className="pointer-events-none invisible absolute inset-x-0 top-0"
            >
              {services.map((service, i) => (
                <div
                  key={service.id}
                  ref={(el) => { measureRefs.current[i] = el; }}
                  className="p-5 md:p-12"
                >
                  <ServiceContent service={service} />
                </div>
              ))}
            </div>

            {/* Contenu visible — slide directionnel */}
            <AnimatePresence mode="wait" custom={direction} initial={false}>
              <motion.div
                key={activeId}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                className="absolute inset-x-0 top-0 p-5 md:p-12"
              >
                <ServiceContent service={activeService} />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
