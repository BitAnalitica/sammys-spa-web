"use client";

import { LazyMotion, MotionConfig, domAnimation, m, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef, type ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  /** "up" fades in from below; "mask" reveals with a clip-path wipe. */
  variant?: "up" | "mask";
};

export function Reveal({ children, className, delay = 0, y = 28, variant = "up" }: RevealProps) {
  const reduce = useReducedMotion();
  const initial =
    variant === "mask"
      ? { opacity: 0, clipPath: "inset(0 0 100% 0 round 1.25rem)" }
      : { opacity: 0, y };
  const animate =
    variant === "mask"
      ? { opacity: 1, clipPath: "inset(0 0 0% 0 round 1.25rem)" }
      : { opacity: 1, y: 0 };

  // The observed element must never be clipped: a fully clipped element reports no
  // intersection, so the reveal would never trigger. Observe the wrapper and animate the child.
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <m.div
          className={className}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <m.div
            className={variant === "mask" ? "h-full w-full" : undefined}
            variants={{
              hidden: reduce ? {} : initial,
              visible: { ...animate, transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] } },
            }}
          >
            {children}
          </m.div>
        </m.div>
      </MotionConfig>
    </LazyMotion>
  );
}

/** Subtle vertical parallax on scroll; disabled when the user prefers reduced motion. */
export function Parallax({ children, className, distance = 40 }: { children: ReactNode; className?: string; distance?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [distance, -distance]);

  return (
    <LazyMotion features={domAnimation} strict>
      <div ref={ref} className={className}>
        <m.div style={reduce ? undefined : { y }} className="relative h-full w-full">
          {children}
        </m.div>
      </div>
    </LazyMotion>
  );
}
