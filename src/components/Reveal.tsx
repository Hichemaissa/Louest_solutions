import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { reveal } from "../lib/motion";

type RevealProps = { children: ReactNode; className?: string };

export default function Reveal({ children, className }: RevealProps) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      className={className}
      variants={reveal}
      initial={reduceMotion ? false : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount: 0.18 }}
    >
      {children}
    </motion.div>
  );
}
