// ─── Types ────────────────────────────────────────────────────────────────────

interface TrustItem {
  label: string;
}

interface TrustBannerProps {
  items?: TrustItem[];
}

// ─── Data ─────────────────────────────────────────────────────────────────────

const DEFAULT_ITEMS: TrustItem[] = [
  { label: "Devis sous 48h" },
  { label: "Projets livrés dans les délais" },
  { label: "Suivi direct avec le développeur" },
  { label: "Next.js · WordPress · n8n" },
];

// ─── Main component ───────────────────────────────────────────────────────────

export function TrustBanner({ items = DEFAULT_ITEMS }: TrustBannerProps) {
  return (
    <div
      aria-label="Gages de confiance"
      className="border-y border-border bg-muted/40 px-6 py-5"
    >
      <ul className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-10 gap-y-3">
        {items.map((item) => (
          <li
            key={item.label}
            className="flex items-center gap-2 text-sm font-medium text-foreground/80"
          >
            <span
              aria-hidden="true"
              className="flex size-4 shrink-0 items-center justify-center rounded-full bg-foreground text-background text-[10px] font-bold"
            >
              ✓
            </span>
            {item.label}
          </li>
        ))}
      </ul>
    </div>
  );
}
