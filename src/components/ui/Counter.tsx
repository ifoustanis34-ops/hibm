"use client";

import { animate, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

export function Counter({ value, suffix = "", duration = 1.8 }: { value: number; suffix?: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const reduce = useReducedMotion();
  // Valeur réelle au rendu serveur (SEO, sans JavaScript) ; remise à zéro
  // côté client avant l'animation, uniquement si le mouvement est autorisé.
  const [display, setDisplay] = useState(value);
  const armed = useRef(false);

  useEffect(() => {
    if (!reduce && !armed.current) {
      armed.current = true;
      const rect = ref.current?.getBoundingClientRect();
      if (rect && rect.top > window.innerHeight) setDisplay(0);
    }
  }, [reduce]);

  useEffect(() => {
    if (!inView || reduce) return;
    const controls = animate(0, value, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setDisplay(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, value, duration, reduce]);

  return (
    <span ref={ref} aria-label={`${value}${suffix}`}>
      <span aria-hidden>
        {new Intl.NumberFormat("fr-FR").format(display)}
        {suffix}
      </span>
    </span>
  );
}
