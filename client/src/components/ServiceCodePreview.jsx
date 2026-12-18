import { motion, useReducedMotion } from 'framer-motion';
import { Code2 } from 'lucide-react';

const CODE_LINES = [
  <><span className="text-accent-rose">const</span> delivery = {'{'}</>,
  <>  <span className="text-brand-300">scope</span>: <span className="text-accent-lime">'agreed requirements'</span>,</>,
  <>  <span className="text-brand-300">app</span>: <span className="text-accent-lime">'custom web software'</span>,</>,
  <>  <span className="text-brand-300">integrations</span>: [<span className="text-accent-lime">'APIs'</span>, <span className="text-accent-lime">'database'</span>],</>,
  <>  <span className="text-brand-300">review</span>: <span className="text-accent-lime">'test, refine, hand over'</span>,</>,
  <>{'};'}</>,
];

export default function ServiceCodePreview() {
  const prefersReducedMotion = useReducedMotion();
  const shouldAnimate = prefersReducedMotion !== true;

  return (
    <section aria-label="Example service workflow" className="pb-12">
      <div className="container">
        <div className="mx-auto max-w-3xl overflow-hidden rounded-2xl border border-white/10 bg-ink-900 shadow-lift">
          <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
            <span className="h-3 w-3 rounded-full bg-accent-rose" />
            <span className="h-3 w-3 rounded-full bg-accent-amber" />
            <span className="h-3 w-3 rounded-full bg-accent-green" />
            <span className="ml-2 flex items-center gap-2 text-xs text-ink-300">
              <Code2 size={14} className="text-brand-300" />
              Illustrative project workflow
            </span>
          </div>

          <pre className="overflow-x-auto p-5 text-xs leading-7 sm:px-7 sm:text-sm">
            <code className="grid min-w-max">
              {CODE_LINES.map((line, index) => (
                <motion.span
                  key={index}
                  initial={shouldAnimate ? { opacity: 0, x: -8 } : false}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: shouldAnimate ? 0.3 : 0,
                    delay: shouldAnimate ? index * 0.12 : 0,
                  }}
                  className="block text-ink-100"
                >
                  {line}
                </motion.span>
              ))}
            </code>
          </pre>
        </div>
      </div>
    </section>
  );
}
