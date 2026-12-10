"use client";

import { LazyMotion, domAnimation, m, useReducedMotion } from "framer-motion";

/** Subtle fade-up on first scroll into view. */
export default function Reveal({ children, delay = 0, y = 18, className = "", as = "div" }) {
  const reduce = useReducedMotion();
  const Tag = m[as] || m.div;
  return (
    <LazyMotion features={domAnimation} strict>
      <Tag
        className={className}
        initial={reduce ? false : { opacity: 0, y }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "0px 0px -60px 0px" }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay }}
      >
        {children}
      </Tag>
    </LazyMotion>
  );
}
