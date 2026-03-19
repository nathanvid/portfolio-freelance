import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";

// ─── Types ────────────────────────────────────────────────────────────────────

interface Value {
  emoji: string;
  label: string;
  description: string;
}

interface AboutProps {
  title?: string;
  ctaHref?: string;
  ctaLabel?: string;
}

// ─── Data ─────────────────────────────────────────────────────────────────────

const VALUES: Value[] = [
  {
    emoji: "🎯",
    label: "Transparence",
    description: "Devis clair, communication honnête",
  },
  {
    emoji: "🚀",
    label: "Innovation",
    description: "Technologies modernes et solutions créatives",
  },
  {
    emoji: "✨",
    label: "Qualité",
    description: "Code propre, design soigné, performance optimale",
  },
  {
    emoji: "⚡",
    label: "Réactivité",
    description: "Écoute active et délais respectés",
  },
];

// ─── Main component ───────────────────────────────────────────────────────────

export function About({
  title = "Développeur web, du technique au terrain",
  ctaHref = "#contact",
  ctaLabel = "Discutons de votre projet",
}: AboutProps) {
  return (
    <section
      id="a-propos"
      aria-labelledby="about-title"
      className="flex md:min-h-screen flex-col justify-center px-6 py-16 md:py-24"
    >
      <div className="mx-auto w-full max-w-6xl flex flex-col gap-10">

        {/* Top — photo + texte */}
        <div className="grid items-start gap-10 md:grid-cols-2 md:gap-24">

          {/* Right — texte (en premier dans le DOM = affiché en haut sur mobile) */}
          <div className="flex flex-col gap-6 md:order-last">
            <h2
              id="about-title"
              className="font-display font-normal text-4xl tracking-tight text-foreground sm:text-5xl"
            >
              {title}
            </h2>

            <div className="flex flex-col gap-4 text-base leading-relaxed text-foreground/80">
              <p>
                J'ai choisi le freelance pour une raison simple :{" "}
                <strong className="font-semibold text-foreground">
                  être au plus près des utilisateurs finaux
                </strong>
                . Je construis des solutions concrètes avec vous — je rencontre
                mes clients, j'écoute leurs besoins réels, et je vois
                directement l'impact de mon travail.
              </p>
              <p>
                <strong className="font-semibold text-foreground">
                  Ma philosophie ?
                </strong>{" "}
                Transparence totale et qualité irréprochable. Je combine
                expertise technique et approche humaine pour créer des sites qui
                ne sont pas seulement beaux, mais surtout{" "}
                <strong className="font-semibold text-foreground">
                  efficaces et adaptés à vos objectifs
                </strong>
                .
              </p>
            </div>

            <Button size="lg" asChild className="mt-2 self-start">
              <Link href={ctaHref}>{ctaLabel}</Link>
            </Button>
          </div>

          {/* Left — photo (en second dans le DOM = affiché en bas sur mobile, à gauche sur desktop) */}
          <div className="relative aspect-[4/3] md:aspect-square w-full overflow-hidden rounded-2xl">
            <Image
              src="/Photo de profil.jpg"
              alt="Nathan Vidal — Développeur web freelance"
              fill
              className="object-cover object-top"
              sizes="(max-width: 768px) 100vw, 50vw"
              priority
            />
          </div>

        </div>

        {/* Bottom — valeurs en bandeau horizontal */}
        <dl className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {VALUES.map((value) => (
            <div
              key={value.label}
              className="flex items-center gap-3 rounded-2xl border border-border bg-card px-4 py-3"
            >
              <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-primary" />
              <div className="flex flex-col gap-0.5 self-start">
                <dt className="text-sm font-semibold text-foreground">
                  {value.label}
                </dt>
                <dd className="text-xs leading-relaxed text-muted-foreground">
                  {value.description}
                </dd>
              </div>
            </div>
          ))}
        </dl>

      </div>
    </section>
  );
}
