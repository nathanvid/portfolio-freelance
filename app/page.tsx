import { Fragment } from "react";
import { About } from "@/components/about";
import { Contact } from "@/components/contact";
import { Hero } from "@/components/hero";
import { Process } from "@/components/process";
import { SectionReveal } from "@/components/section-reveal";
import { Services } from "@/components/services";
import type { ReactNode } from "react";

// Sections stacking AVANT Process (z: 1)
const preSections: ReactNode[] = [
  <Hero key="hero" />,
];

// Sections stacking APRÈS Process (z: 4, 5, 6)
const postSections: ReactNode[] = [
  <SectionReveal key="services"><Services /></SectionReveal>,
  <SectionReveal key="about"><About /></SectionReveal>,
  <SectionReveal key="contact"><Contact /></SectionReveal>,
];

export default function Home() {
  return (
    <main>
      {/* Sections stacking avant Process */}
      {preSections.map((section, i) => (
        <Fragment key={i}>
          <div
            id={["hero"][i]}
            className="md:sticky md:top-0 bg-background"
            style={{ zIndex: i + 1 }}
          >
            {section}
          </div>
          <div className="hidden md:block md:h-screen" aria-hidden="true" />
        </Fragment>
      ))}

      {/* Process — flux normal, z-[3] pour glisser par-dessus Portfolio (z:2) */}
      <div id="process" className="relative md:z-[3] bg-background">
        <Process />
      </div>

      {/* Sections stacking après Process */}
      {postSections.map((section, i) => (
        <Fragment key={i}>
          <div
            id={["services", "about", "contact"][i]}
            className="md:sticky md:top-0 bg-background"
            style={{ zIndex: i + 4 }}
          >
            {section}
          </div>
          <div className="hidden md:block md:h-screen" aria-hidden="true" />
        </Fragment>
      ))}
    </main>
  );
}
