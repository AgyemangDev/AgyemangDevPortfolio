import { type ReactNode } from "react";
import { motion } from "framer-motion";

export const EASE = [0.22, 1, 0.36, 1] as const;

/** The one entrance used across the page: a slow, soft rise. */
export function Reveal({ children, delay = 0, x = 0, className }: { children: ReactNode; delay?: number; x?: number; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: x ? 0 : 44, x, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, x: 0, scale: 1 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.95, delay, ease: EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
