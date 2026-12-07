import { motion, useReducedMotion } from 'framer-motion';
import { timeline } from '../data/about';

export default function Timeline() {
  const reduce = useReducedMotion();
  return (
    <ol className="relative mx-auto max-w-4xl">
      <span className="absolute left-4 top-2 h-[calc(100%-1rem)] w-px bg-sage/40 md:left-1/2" aria-hidden="true" />
      {timeline.map((item, i) => {
        const left = i % 2 === 0;
        return (
          <motion.li
            key={item.title}
            className="relative mb-10 pl-12 md:grid md:grid-cols-2 md:gap-14 md:pl-0"
            initial={reduce ? false : { opacity: 0, x: left ? -24 : 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5 }}
          >
            <span className="absolute left-[9px] top-6 h-4 w-4 rounded-full border-4 border-cream bg-terracotta md:left-1/2 md:-ml-2" aria-hidden="true" />
            <div className={`card bg-white p-6 ${left ? 'md:col-start-1 md:text-right' : 'md:col-start-2'}`}>
              <span className="badge">{item.period}</span>
              <h3 className="mt-3 text-xl font-semibold">{item.title}</h3>
              <div className="mt-2 space-y-2.5 leading-relaxed text-espresso/85">
                {item.paragraphs.map((p) => <p key={p}>{p}</p>)}
              </div>
            </div>
          </motion.li>
        );
      })}
    </ol>
  );
}
