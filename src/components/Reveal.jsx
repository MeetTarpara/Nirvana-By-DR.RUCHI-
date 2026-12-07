import { motion, useReducedMotion } from 'framer-motion';

// Light fade-in on scroll. Respects reduced-motion.
export default function Reveal({ children, delay = 0, className = '', as = 'div', y = 14 }) {
  const reduce = useReducedMotion();
  const Comp = motion[as] || motion.div;
  if (reduce) return <Comp className={className}>{children}</Comp>;
  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay, ease: 'easeOut' }}
    >
      {children}
    </Comp>
  );
}
