"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import data from "@/data/projects.json";
import navigation from "@/data/navigation.json";
import type { Project } from "@/types/portfolio";
import { useProjectGallery } from "@/hooks/use-project-gallery";

const projects: Project[] = data.filter(p => p.featured).sort((a, b) => a.order - b.order);
const catalogue = navigation.find(item => item.href === "/projects" && !item.disabled);
const label = "font-mono text-[0.7rem] uppercase tracking-widest";
const control = "grid size-11 place-items-center rounded-full border border-border text-heading hover:border-accent disabled:opacity-35";
const number = (p: Project) => String(p.order).padStart(2, "0");

function Preview({ project }: { project: Project }) {
  return (
    <div className="relative grid aspect-[16/9] place-content-center overflow-hidden border-b border-border bg-background text-center">
      {project.preview ? <Image fill src={project.preview} alt={project.imageAlt} sizes="(max-width: 640px) 90vw, 640px" draggable={false} className="object-contain motion-safe:transition-transform motion-safe:group-hover:scale-[1.01]" /> : <>
        <span aria-hidden className="font-display text-6xl font-semibold tracking-tighter text-accent/65 md:text-8xl">{number(project)}</span>
        <span className={label + " mt-2"}>Temporary project preview</span>
      </>}
    </div>
  );
}

function Tags({ project }: { project: Project }) {
  return <ul aria-label="Technologies used" className="flex flex-wrap gap-2">{project.technologies.map(tag =>
    <li key={tag} className="rounded-full border border-border px-2.5 py-1 text-xs">{tag}</li>)}</ul>;
}

function Details({ project, dismiss }: { project: Project; dismiss: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current!;
    const trigger = document.activeElement;
    const root = document.documentElement;
    const overflow = root.style.overflow;
    dialog.showModal();
    root.style.overflow = "hidden";
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) dialog.animate([{ opacity: 0 }, { opacity: 1 }], 160);
    return () => {
      dialog.close();
      root.style.overflow = overflow;
      if (trigger instanceof HTMLElement) trigger.focus({ preventScroll: true });
    };
  }, []);

  async function close() {
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches)
      await ref.current?.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 120, fill: "forwards" }).finished;
    dismiss();
  }
  return <dialog ref={ref} aria-labelledby="project-title" onKeyDown={e => { if (e.key === "Escape") { e.preventDefault(); void close(); } }} onCancel={e => { e.preventDefault(); void close(); }}
    className="m-auto max-h-[88dvh] w-[min(92vw,40rem)] overscroll-contain border border-border bg-surface text-body backdrop:bg-black/55">
    <div className="flex items-center justify-between gap-3 p-4">
      <span className={label}>{number(project)} / {project.category}</span>
      <button type="button" aria-label="Close project details" onClick={close} className={control}><X size={18} /></button>
    </div>
    <Preview project={project} />
    <div className="space-y-5 p-5 md:p-8">
      <h2 id="project-title" className="font-display text-3xl font-bold text-heading">{project.title}</h2>
      <p>{project.overview ?? project.description}</p>
      <h3 className="font-semibold text-heading">Key features</h3>
      <ul className="list-disc space-y-1 pl-5">{project.features.map(x => <li key={x}>{x}</li>)}</ul>
      <Tags project={project} />
      {project.role && <p>Role: {project.role}</p>}
      {project.responsibilities.length > 0 && <ul>{project.responsibilities.map(x => <li key={x}>{x}</li>)}</ul>}
      {project.github && <a href={project.github} className="mr-4 underline">GitHub</a>}
      {project.website && <a href={project.website} className="underline">Live website</a>}
    </div>
  </dialog>;
}

export function FeaturedProjects() {
  const { rail, progress, previous, next, step } = useProjectGallery();
  const [selected, select] = useState<Project | null>(null);
  if (!projects.length) return null;
  return <section aria-labelledby="featured-heading" className="page-container py-12 md:py-20">
    <div className={label + " flex flex-wrap justify-between gap-3 border-t border-border pt-4"}>
      <span>03 / Featured projects</span><span>Selected work / Horizontal gallery</span>
    </div>
    <h2 id="featured-heading" className="mt-10 font-display text-[clamp(3rem,6vw,6rem)] leading-none font-bold tracking-tight text-heading">A gallery of work<span className="text-accent">.</span></h2>
    <p className="mt-4 text-lg">A selection of projects, built with purpose and designed for real experiences.</p>
    <div className="mt-8 mb-4 flex items-center justify-between">
      <span className={label}>Scroll to explore</span>
      <div className="flex gap-2">
        <button type="button" ref={previous} aria-label="Previous project" className={control} onClick={() => step(-1)}><ArrowLeft size={18} /></button>
        <button type="button" ref={next} aria-label="Next project" className={control} onClick={() => step(1)}><ArrowRight size={18} /></button>
      </div>
    </div>
    <div ref={rail} tabIndex={0} role="region" aria-label="Featured project gallery" className="flex cursor-grab snap-x snap-proximity gap-5 overflow-x-auto select-none [scrollbar-width:none] active:cursor-grabbing">
      {projects.map(p => <article key={p.id} className="group flex w-[90%] max-w-[37rem] shrink-0 snap-start flex-col border border-border bg-surface sm:w-[68%] lg:w-[53%]">
        <Preview project={p} />
        <div className="flex flex-1 flex-col gap-4 p-5 md:p-7">
          <span className={label}>{number(p)} / {p.category}</span>
          <h3 className="font-display text-3xl font-semibold tracking-tight text-heading">{p.title}</h3>
          <p>{p.description}</p>
          <div className="mt-auto"><Tags project={p} /></div>
          <button type="button" aria-haspopup="dialog" aria-label={`Project details: ${p.title}`} onClick={() => select(p)}
            className="group/action flex min-h-11 items-center gap-2 self-start text-sm font-semibold text-heading hover:underline">Project Details <ArrowUpRight size={16} className="motion-safe:transition-transform motion-safe:group-hover/action:-translate-y-0.5" /></button>
        </div>
      </article>)}
    </div>
    <div aria-hidden className="mt-5 h-0.5 bg-border"><span ref={progress} className="block h-full origin-left scale-x-0 bg-accent" /></div>
    <div className="mt-6 text-right text-sm">
      {catalogue ? <Link href={catalogue.href} className="underline">View All Projects ↗</Link> :
        <span role="link" aria-disabled="true" title="Projects page not yet available" className="cursor-not-allowed underline decoration-dotted underline-offset-4">View All Projects ↗</span>}
    </div>
    {selected && <Details project={selected} dismiss={() => select(null)} />}
  </section>;
}
