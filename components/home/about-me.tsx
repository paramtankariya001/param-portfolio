import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import navigation from "@/data/navigation.json";
import profileData from "@/data/profile.json";
import type { Profile } from "@/types/portfolio";
import { AboutReveal } from "./about-reveal";

const profile: Profile = profileData;
const label = "font-mono text-[0.7rem] tracking-widest uppercase";

export function AboutMe() {
  const { about, name } = profile;
  const location = profile.location.split(", ");
  const initials = name.split(" ").map(part => part[0]).join("");
  const available = navigation.some(item => item.href === about.cta.href && !item.disabled);
  const action = <>{about.cta.label}<ArrowUpRight aria-hidden size={17} className="transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5" /></>;

  return (
    <section aria-labelledby="about-heading" className="page-container py-12 md:py-20">
      <div className={label + " flex flex-wrap justify-between gap-3 border-t border-border pt-4"}>
        <span>{about.label}</span><span>{about.identity}</span>
      </div>
      <div className="mt-10 grid items-center gap-10 md:grid-cols-2 md:gap-[clamp(2rem,7vw,7rem)]">
        <AboutReveal>
          <figure className="border border-border bg-surface p-3 md:p-4">
            <Image {...about.portrait} alt={about.portrait.alt} sizes="(min-width: 1280px) 540px, (min-width: 768px) 42vw, 92vw" className="h-auto w-full" />
            <figcaption className={label + " flex justify-between pt-3"}><span>{initials} / Portrait</span><span>01</span></figcaption>
          </figure>
        </AboutReveal>
        <AboutReveal>
          <h2 id="about-heading" className="font-display text-[clamp(4rem,8vw,8rem)] leading-[0.95] font-bold tracking-tight text-heading">
            {about.heading}<br />{name.split(" ")[0]}<span className="text-accent">.</span>
          </h2>
          <div className="mt-7 max-w-md space-y-4 text-base leading-relaxed md:text-lg">
            {about.paragraphs.map(text => <p key={text}>{text}</p>)}
          </div>
          <div className="mt-8 border-t border-border pt-5">
            <p className={label}>Based in</p>
            <p className="mt-1 text-lg text-heading">{location[0]}, {location.at(-1)}</p>
          </div>
          {available ? (
            <Link href={about.cta.href} className="group mt-5 inline-flex min-h-11 items-center gap-2 text-heading underline decoration-border underline-offset-8 transition-colors hover:decoration-accent">{action}</Link>
          ) : (
            <span role="link" aria-disabled="true" title="About page not yet available" className="mt-5 inline-flex min-h-11 cursor-not-allowed items-center gap-2 underline decoration-dotted underline-offset-8">{action}</span>
          )}
        </AboutReveal>
      </div>
    </section>
  );
}
