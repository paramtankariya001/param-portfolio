import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import profile from "@/data/profile.json";
import navigation from "@/data/navigation.json";
import { InteractiveName } from "./interactive-name";

export function Hero() {
  const location = profile.location.split(", ");
  const country = location.at(-1);
  const projects = navigation.find(item => item.href === "/projects" && !item.disabled);
  const resume = navigation.find(item => item.href === "/resume" && !item.disabled);
  const resumeHref = profile.resume ?? resume?.href;

  return (
    <section aria-labelledby="hero-name" className="page-container flex min-h-[calc(100vh-var(--nav-height))] flex-col justify-between gap-8 py-6 [--nav-height:4rem] supports-[height:100dvh]:min-h-[calc(100dvh-var(--nav-height))] lg:[--nav-height:72px]">
      <p className="flex items-center gap-3 border-t border-border pt-4 font-mono text-xs tracking-widest uppercase">
        <span aria-hidden className="size-2 rounded-full bg-accent" />
        {profile.designation} / {country}
      </p>
      <InteractiveName name={profile.name} />
      <div className="flex flex-wrap items-end justify-between gap-6 border-t border-border pt-6">
        <div className="max-w-md">
          <h2 className="font-display text-3xl font-medium tracking-tight text-heading md:text-4xl">{profile.designation}.</h2>
          <p className="mt-3 leading-relaxed">{profile.description}</p>
        </div>
        <div className="flex flex-wrap items-center gap-6 text-sm font-medium">
          <Link href={projects?.href ?? profile.github} className="group inline-flex min-h-11 items-center gap-3 text-heading transition-colors hover:text-body">
            Explore My Work
            <span className="grid size-10 place-items-center rounded-full border border-border transition-colors group-hover:border-accent">
              <ArrowUpRight size={17} aria-hidden className="transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5" />
            </span>
          </Link>
          {resumeHref ? <Link href={resumeHref} className="py-3 underline underline-offset-4">View Résumé</Link> :
            <span role="link" aria-disabled="true" title="Résumé not yet available" className="cursor-not-allowed decoration-dotted underline underline-offset-4">View Résumé</span>}
        </div>
      </div>
      <div className="flex justify-between gap-4 border-t border-border pt-4 font-mono text-[0.7rem] tracking-widest uppercase">
        <span>{location[0]}, {country}</span><span>Scroll to explore</span>
      </div>
    </section>
  );
}
