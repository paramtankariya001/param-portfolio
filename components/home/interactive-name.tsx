"use client";

import type { PointerEvent } from "react";
import styles from "./interactive-name.module.css";

function reveal(event: PointerEvent<HTMLHeadingElement>) {
  const heading = event.currentTarget;
  const bounds = heading.getBoundingClientRect();
  heading.style.setProperty("--x", `${event.clientX - bounds.left}px`);
  heading.style.setProperty("--y", `${event.clientY - bounds.top}px`);
  heading.dataset.reveal = "true";
}

function reset(event: PointerEvent<HTMLHeadingElement>) {
  delete event.currentTarget.dataset.reveal;
}

export function InteractiveName({ name }: { name: string }) {
  const [first, ...rest] = name.split(" ");
  const surname = rest.join(" ") + ".";
  return (
    <h1 id="hero-name" tabIndex={0} aria-label={name} onPointerMove={reveal} onPointerDown={reveal}
      onPointerLeave={reset} onPointerCancel={reset} onPointerUp={event => { if (event.pointerType !== "mouse") reset(event); }}
      className={styles.name + " relative w-fit font-display text-[clamp(2.5rem,min(17vw,20vh),13rem)] leading-[0.94] font-bold tracking-[-0.065em] whitespace-nowrap text-heading uppercase"}>
      <span className="block">{first}</span><span className={styles.outline}>{surname}</span>
      <span aria-hidden="true" className={styles.fill + " pointer-events-none absolute inset-0 text-accent"}>
        <span className="block">{first}</span>{surname}
      </span>
    </h1>
  );
}
