"use client";

import Image from "next/image";
import { useState } from "react";
import data from "@/data/skills.json";
import type { Skill } from "@/types/portfolio";

const skills: Skill[] = data;
const categories = ["All", ...new Set(skills.map(skill => skill.category))];
const face = "col-start-1 row-start-1 flex min-w-0 flex-col items-start rounded-xl border border-border bg-surface p-4 text-left shadow-sm backface-hidden group-hover:border-accent/50 group-hover:shadow-md md:p-5";
const label = "font-mono text-[0.67rem] uppercase tracking-widest";

function Note({ skill, number }: { skill: Skill; number: string }) {
  const [open, setOpen] = useState(false);
  const logo = skill.logo ? (
    <Image src={skill.logo} alt={skill.logoAlt} width={44} height={44} className="size-11 rounded-md bg-white p-1 object-contain" />
  ) : <span className="font-mono text-sm font-semibold text-heading">{skill.name}</span>;
  const title = "font-display text-xl font-bold leading-tight text-heading";

  return (
    <button type="button" aria-label={skill.name + " details"} aria-pressed={open}
      aria-describedby={open ? skill.id + "-description" : undefined}
      onClick={() => setOpen(!open)}
      className="group relative isolate grid min-h-68 cursor-pointer rounded-xl perspective-[1000px] transition-transform duration-200 motion-safe:hover:-translate-y-1">
      <span aria-hidden className="pointer-events-none absolute inset-0 -z-10 translate-y-1 rotate-[1.5deg] rounded-xl bg-accent/20 transition-transform motion-safe:group-hover:rotate-[2.5deg]" />
      <span className={`grid transform-3d transition-transform duration-[600ms] ease-in-out motion-reduce:transition-none ${open ? "rotate-y-180" : ""}`}>
        <span className={face} aria-hidden={open}>
          <span className="flex w-full items-start justify-between gap-2">{logo}<span className="font-display text-4xl font-bold leading-none text-heading/20">{number}</span></span>
          <span className={label + " mt-auto pt-5"}>{skill.category}</span>
          <span className={title + " mt-1"}>{skill.name}</span>
          <span className="mt-5 flex w-full flex-wrap justify-between gap-1 border-t border-border pt-3 text-xs"><span>Tap to view details</span><span className="font-medium text-heading">Details →</span></span>
        </span>
        <span className={face + " rotate-y-180"} aria-hidden={!open}>
          <span className="flex w-full items-center justify-between gap-2">{logo}<span className={label}>{number}</span></span>
          <span className={title + " mt-3"}>{skill.name}</span>
          <span id={skill.id + "-description"} className="my-2 text-sm leading-snug">{skill.description}</span>
          <span className="mt-auto w-full border-t border-border pt-2 text-xs font-medium text-heading">← Back</span>
        </span>
      </span>
    </button>
  );
}

export function TechnicalSkills() {
  const [category, select] = useState("All");
  return (
    <section aria-labelledby="skills-title" className="page-container py-12 md:py-20">
      <div className={label + " flex flex-wrap justify-between gap-3 border-t border-border pt-4"}>
        <span>02 / Technical skills</span><span>Stack / Technologies</span>
      </div>
      <h2 id="skills-title" className="mt-10 font-display text-[clamp(3rem,6vw,6rem)] leading-none font-bold tracking-tight text-heading">My technical toolkit<span className="text-accent">.</span></h2>
      <p className="mt-4 text-lg">The technologies behind my digital experiences.</p>
      <div role="group" aria-label="Filter technologies" className="my-8 flex flex-wrap gap-2">
        {categories.map(item => <button key={item} type="button" aria-pressed={category === item} onClick={() => select(item)}
          className="min-h-11 rounded-full border border-border px-3 text-sm transition-colors hover:border-accent aria-pressed:border-accent aria-pressed:bg-accent/10 aria-pressed:text-heading">{item}</button>)}
      </div>
      <div key={category} className="grid auto-rows-fr gap-5 pb-2 min-[420px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 2xl:grid-cols-5">
        {skills.map((skill, index) => (category === "All" || skill.category === category) &&
          <Note key={skill.id} skill={skill} number={String(index + 1).padStart(2, "0")} />)}
      </div>
    </section>
  );
}
