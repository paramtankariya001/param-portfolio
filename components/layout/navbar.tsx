"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import navigation from "@/data/navigation.json";
import profile from "@/data/profile.json";
import { ThemeToggle } from "@/components/ui/theme-toggle";

const glass = "border border-border/80 bg-surface/85 shadow-sm backdrop-blur-[16px]";

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    function dismissOutside(event: PointerEvent) {
      if (event.target instanceof Node && !header.current?.contains(event.target)) setOpen(false);
    }
    function dismissEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        trigger.current?.focus();
      }
    }
    const desktop = matchMedia("(min-width: 64rem)");
    const close = () => setOpen(false);
    desktop.addEventListener("change", close);
    document.addEventListener("pointerdown", dismissOutside);
    document.addEventListener("keydown", dismissEscape);
    return () => {
      desktop.removeEventListener("change", close);
      document.removeEventListener("pointerdown", dismissOutside);
      document.removeEventListener("keydown", dismissEscape);
    };
  }, [open]);

  const links = navigation.map(({ label, href, disabled }) => {
    const active = pathname === href || (href !== "/" && pathname.startsWith(href + "/"));
    const base = "relative flex min-h-11 items-center justify-center rounded-full px-4 text-sm font-medium";
    if (disabled) return <span key={href} role="link" aria-disabled="true" className={base + " cursor-not-allowed text-body opacity-65"}>{label}</span>;
    return (
      <Link key={href} href={href} onClick={() => setOpen(false)} aria-current={active ? "page" : undefined}
        className={base + " transition-colors duration-200 hover:bg-heading/5 hover:text-heading aria-[current=page]:bg-heading/8 aria-[current=page]:text-heading"}>
        {label}
        <span aria-hidden className={`absolute bottom-1 size-1 rounded-full bg-accent transition-opacity duration-200 ${active ? "opacity-100" : "opacity-0"}`} />
      </Link>
    );
  });

  return (
    <header ref={header} className="sticky top-0 z-50">
      <div className="page-container relative grid h-16 grid-cols-[1fr_auto] items-center lg:h-[72px] lg:grid-cols-[1fr_auto_1fr]">
        <Link href="/" onClick={() => setOpen(false)} className="inline-flex min-h-11 items-center justify-self-start font-display text-xl font-bold tracking-tight text-heading">
          {profile.brand.slice(0, -1)}<span className="text-accent">{profile.brand.slice(-1)}</span>
        </Link>
        <nav aria-label="Primary" className={glass + " hidden items-center rounded-full p-1 lg:flex"}>{links}</nav>
        <div className="flex items-center justify-self-end gap-2">
          <ThemeToggle />
          <button ref={trigger} type="button" aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open} aria-controls="mobile-navigation"
            onClick={() => setOpen(!open)} className="grid size-11 place-items-center rounded-full text-heading hover:bg-heading/5 lg:hidden">
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
        <nav id="mobile-navigation" aria-label="Primary" inert={!open}
          className={glass + " absolute inset-x-0 top-full grid rounded-3xl p-2 transition-[opacity,translate] duration-200 lg:hidden " +
            (open ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-1 opacity-0")}>
          {links}
        </nav>
      </div>
    </header>
  );
}
