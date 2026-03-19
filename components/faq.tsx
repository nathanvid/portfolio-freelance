// ─── Types ────────────────────────────────────────────────────────────────────

interface FaqItem {
  question: string;
  answer: string;
}

interface FaqProps {
  title?: string;
  items?: FaqItem[];
}

// ─── Data ─────────────────────────────────────────────────────────────────────

const DEFAULT_ITEMS: FaqItem[] = [
  {
    question: "Combien de temps prend un projet en moyenne ?",
    answer:
      "Cela dépend de la complexité, mais comptez entre 2 à 8 semaines pour un site vitrine standard et 6 à 12 semaines pour une boutique e-commerce.",
  },
  {
    question: "Proposez-vous des solutions de paiement échelonné ?",
    answer:
      "Oui, je peux définir avec vous un échéancier adapté à votre situation.",
  },
  {
    question: "Puis-je modifier mon site moi-même après la livraison ?",
    answer:
      "Absolument ! Je vous forme à l'utilisation de votre CMS pour que vous soyez autonome.",
  },
  {
    question: "Que comprend la maintenance mensuelle ?",
    answer:
      "Mises à jour de sécurité, corrections de bugs, petites modifications, support technique — soit 10h/mois dédiées à votre projet.",
  },
];

// ─── Main component ───────────────────────────────────────────────────────────

export function Faq({ title = "Questions fréquentes", items = DEFAULT_ITEMS }: FaqProps) {
  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
      className="flex min-h-screen flex-col justify-center px-6 py-24"
    >
      <div className="mx-auto w-full max-w-6xl">
      <h2
        id="faq-title"
        className="mb-10 font-display font-normal text-4xl tracking-tight text-foreground sm:text-5xl"
      >
        {title}
      </h2>

      <dl className="flex flex-col divide-y divide-border">
        {items.map((item) => (
          <details
            key={item.question}
            className="group py-5 marker:content-none"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 outline-none focus-visible:underline">
              <dt className="text-base font-semibold text-foreground">
                {item.question}
              </dt>
              <span
                aria-hidden="true"
                className="shrink-0 text-muted-foreground transition-transform duration-200 group-open:rotate-45"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M8 3v10M3 8h10"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </summary>
            <dd className="mt-3 text-sm leading-relaxed text-muted-foreground">
              {item.answer}
            </dd>
          </details>
        ))}
      </dl>
      </div>
    </section>
  );
}
