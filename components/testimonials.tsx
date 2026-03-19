import { cn } from "@/lib/utils";

// ─── Types ────────────────────────────────────────────────────────────────────

interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
}

interface TestimonialsProps {
  title?: string;
  testimonials?: Testimonial[];
}

// ─── Data ─────────────────────────────────────────────────────────────────────

const DEFAULT_TESTIMONIALS: Testimonial[] = [
  {
    id: "sophie-d",
    quote:
      "Grâce à Nathan, j'ai enfin pu vendre mes tableaux en ligne. Le site est magnifique et super facile à utiliser !",
    author: "Sophie D.",
    role: "Artiste peintre",
  },
  {
    id: "marc-l",
    quote:
      "Un accompagnement professionnel du début à la fin. Mon site est exactement ce que je voulais, et les conseils SEO ont vraiment fait la différence.",
    author: "Marc L.",
    role: "Consultant indépendant",
  },
  {
    id: "julie-m",
    quote:
      "Réactif, à l'écoute et créatif. Le processus était clair et transparent, je recommande vivement !",
    author: "Julie M.",
    role: "Fondatrice startup",
  },
];

// ─── Sub-components ───────────────────────────────────────────────────────────

function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <figure
      aria-label={`Témoignage de ${testimonial.author}`}
      className={cn(
        "flex flex-1 flex-col justify-between gap-6 rounded-2xl border border-border bg-card p-6",
        "transition-shadow duration-200 hover:shadow-md"
      )}
    >
      <blockquote className="font-display text-base italic leading-relaxed text-foreground/80 before:content-['\u201C'] after:content-['\u201D'] before:text-3xl before:not-italic before:font-display before:leading-none before:text-primary/60 after:text-3xl after:not-italic after:font-display after:leading-none after:text-primary/60">
        {testimonial.quote}
      </blockquote>

      <figcaption className="flex items-center gap-3">
        <div
          aria-hidden="true"
          className="flex size-9 shrink-0 items-center justify-center rounded-full bg-muted text-xs font-semibold text-muted-foreground"
        >
          {testimonial.author[0]}
        </div>
        <div className="flex flex-col">
          <span className="text-sm font-semibold text-foreground">
            {testimonial.author}
          </span>
          <span className="text-xs text-muted-foreground">
            {testimonial.role}
          </span>
        </div>
      </figcaption>
    </figure>
  );
}

// ─── Main component ───────────────────────────────────────────────────────────

export function Testimonials({
  title = "Ce que disent mes clients",
  testimonials = DEFAULT_TESTIMONIALS,
}: TestimonialsProps) {
  return (
    <section
      id="temoignages"
      aria-labelledby="testimonials-title"
      className="flex min-h-screen flex-col justify-center px-6 py-24"
    >
      <div className="mx-auto w-full max-w-6xl">
        <h2
          id="testimonials-title"
          className="mb-12 font-display font-normal text-4xl tracking-tight text-foreground sm:text-5xl"
        >
          {title}
        </h2>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <TestimonialCard key={testimonial.id} testimonial={testimonial} />
          ))}
        </div>
      </div>
    </section>
  );
}
