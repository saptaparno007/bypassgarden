import { motion } from "motion/react";

export default function Reveal({
  children,
  className = "",
  delay = 0,
  amount = "some",
  y = 22,
  duration = 0.65,
  ease = "easeOut",
}) {
  return (
    <motion.div
      className={className}
      initial={{ y, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      transition={{ duration, delay, ease }}
      viewport={{ once: true, amount }}
    >
      {children}
    </motion.div>
  );
}
