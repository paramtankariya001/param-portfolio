import { useEffect, useRef } from "react";

export function useProjectGallery() {
  const rail = useRef<HTMLDivElement>(null);
  const progress = useRef<HTMLSpanElement>(null);
  const previous = useRef<HTMLButtonElement>(null);
  const next = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const el = rail.current;
    if (!el) return;
    const track = el;
    const limit = () => Math.max(0, track.scrollWidth - track.clientWidth);
    const clamp = (n: number) => Math.min(limit(), Math.max(0, n));
    let frame = 0;
    let timer = 0;
    let target = 0;
    let wheelOrigin: number | null = null;
    let start: { x: number; left: number } | null = null;
    let dragged = false;

    function update() {
      const max = limit();
      const x = track.scrollLeft;
      if (progress.current) progress.current.style.transform = `scaleX(${max ? clamp(x) / max : 1})`;
      if (previous.current) previous.current.disabled = x <= 1;
      if (next.current) next.current.disabled = x >= max - 1;
    }
    function settle() {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        const origin = wheelOrigin;
        wheelOrigin = null;
        const card = track.firstElementChild;
        if (origin !== null && card && track.scrollLeft > 1 && track.scrollLeft < limit() - 1 && Math.abs(track.scrollLeft - origin) > 1) {
          const stride = card.getBoundingClientRect().width + parseFloat(getComputedStyle(track).columnGap);
          const position = track.scrollLeft / stride;
          let index = Math.round(position);
          if (index === Math.round(origin / stride)) {
            index = track.scrollLeft > origin ? Math.ceil(position) : Math.floor(position);
          }
          const destination = clamp(index * stride);
          track.scrollTo({ left: destination, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
          timer = window.setTimeout(() => { track.style.scrollSnapType = ""; }, 700);
        } else {
          track.style.scrollSnapType = "";
        }
      }, 180);
    }
    function stop() {
      wheelOrigin = null;
      cancelAnimationFrame(frame);
      frame = 0;
      clearTimeout(timer);
      track.style.scrollSnapType = "";
    }
    function advance() {
      const distance = clamp(target) - track.scrollLeft;
      if (Math.abs(distance) < 2) {
        track.scrollLeft = clamp(target);
        frame = 0;
        settle();
      } else {
        track.scrollLeft += distance * 0.24;
        frame = requestAnimationFrame(advance);
      }
    }
    function wheel(e: WheelEvent) {
      if (e.ctrlKey || e.shiftKey || Math.abs(e.deltaX) >= Math.abs(e.deltaY) || !e.cancelable) {
        stop();
        return;
      }
      const delta = e.deltaY * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? track.clientWidth : 1);
      if (delta > 0 ? track.scrollLeft >= limit() - 1 : track.scrollLeft <= 1) return;
      e.preventDefault();
      if (wheelOrigin === null || Math.sign(delta) !== Math.sign(target - wheelOrigin)) wheelOrigin = track.scrollLeft;
      clearTimeout(timer);
      track.style.scrollSnapType = "none";
      if (!frame || Math.sign(delta) !== Math.sign(target - track.scrollLeft)) target = track.scrollLeft;
      target = clamp(target + Math.sign(delta) * Math.min(Math.abs(delta), track.clientWidth * 0.8));
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
        track.scrollLeft = target;
        settle();
      } else if (!frame) frame = requestAnimationFrame(advance);
    }
    function down(e: PointerEvent) {
      stop();
      dragged = false;
      if (e.pointerType === "mouse" && e.button === 0) start = { x: e.clientX, left: track.scrollLeft };
    }
    function move(e: PointerEvent) {
      if (!start || !e.buttons) return;
      const dx = e.clientX - start.x;
      if (!dragged && Math.abs(dx) < 5) return;
      dragged = true;
      track.setPointerCapture(e.pointerId);
      track.style.scrollSnapType = "none";
      track.scrollLeft = start.left - dx;
    }
    function end() {
      start = null;
      if (dragged) settle();
    }
    function click(e: MouseEvent) {
      if (dragged && e.detail) { e.preventDefault(); e.stopPropagation(); }
      dragged = false;
    }
    const resize = new ResizeObserver(update);
    resize.observe(track);
    update();
    track.addEventListener("scroll", update);
    track.addEventListener("wheel", wheel, { passive: false });
    track.addEventListener("pointerdown", down);
    track.addEventListener("pointermove", move);
    track.addEventListener("pointerup", end);
    track.addEventListener("pointercancel", end);
    track.addEventListener("click", click, true);
    return () => {
      stop();
      resize.disconnect();
      track.removeEventListener("scroll", update);
      track.removeEventListener("wheel", wheel);
      track.removeEventListener("pointerdown", down);
      track.removeEventListener("pointermove", move);
      track.removeEventListener("pointerup", end);
      track.removeEventListener("pointercancel", end);
      track.removeEventListener("click", click, true);
    };
  }, []);

  function step(direction: number) {
    const track = rail.current;
    const card = track?.firstElementChild;
    if (!track || !card) return;
    const distance = card.getBoundingClientRect().width + parseFloat(getComputedStyle(track).columnGap);
    track.scrollBy({ left: direction * distance, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  }
  return { rail, progress, previous, next, step };
}
