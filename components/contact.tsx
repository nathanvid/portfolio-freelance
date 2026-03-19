"use client";

import { cn } from "@/lib/utils";

// ─── Types ────────────────────────────────────────────────────────────────────

interface ContactOption {
  emoji: string;
  label: string;
  description: string;
  href: string;
  linkLabel: string;
}

// ─── Sub-components ───────────────────────────────────────────────────────────

function ContactOptionCard({ option }: { option: ContactOption }) {
  return (
    <a
      href={option.href}
      target={option.href.startsWith("mailto") ? undefined : "_blank"}
      rel="noopener noreferrer"
      className={cn(
        "flex flex-col gap-2 rounded-2xl border border-border bg-card p-5",
        "transition-shadow duration-200 hover:shadow-md"
      )}
    >
      <span aria-hidden="true" className="text-2xl">
        {option.emoji}
      </span>
      <p className="text-sm font-semibold text-foreground">{option.label}</p>
      <p className="text-sm text-muted-foreground">{option.description}</p>
      <span className="mt-1 text-sm font-medium text-foreground underline underline-offset-4">
        {option.linkLabel}
      </span>
    </a>
  );
}

// ─── Main component ───────────────────────────────────────────────────────────

export function Contact({
  title = "Prêt à démarrer votre projet ?",
  subtitle = "Discutons de vos besoins et trouvons ensemble la meilleure solution pour votre activité.",
  emailAddress = "nathanp.vidal@gmail.com",
  calendarUrl = "https://calendly.com/nathanp-vidal/30min",
}: {
  title?: string;
  subtitle?: string;
  emailAddress?: string;
  calendarUrl?: string;
}) {
  const contactOptions: ContactOption[] = [
    {
      emoji: "📧",
      label: "Par email",
      description: "Envoyez-moi un message, je vous réponds sous 24h",
      href: `mailto:${emailAddress}`,
      linkLabel: emailAddress,
    },
    {
      emoji: "📅",
      label: "Réservez un créneau",
      description: "Prenez rendez-vous pour un appel découverte gratuit de 30 minutes",
      href: calendarUrl,
      linkLabel: "Accéder au calendrier",
    },
  ];

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="flex md:min-h-screen flex-col justify-center px-6 py-16 md:py-24"
    >
      <div className="mx-auto w-full max-w-2xl">
        <div className="flex flex-col gap-8">
          <div className="flex flex-col gap-4">
            <h2
              id="contact-title"
              className="font-display font-normal text-4xl tracking-tight text-foreground sm:text-5xl"
            >
              {title}
            </h2>
            <p className="text-base leading-relaxed text-muted-foreground">
              {subtitle}
            </p>
          </div>

          <div className="flex flex-col gap-4">
            {contactOptions.map((option) => (
              <ContactOptionCard key={option.label} option={option} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
