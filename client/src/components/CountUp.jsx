import { useCountUp, useInView } from '../lib/hooks';

export default function CountUp({ value, suffix = '', prefix = '', className = '' }) {
  const [ref, inView] = useInView({ threshold: 0.4 });
  const count = useCountUp(value, { start: inView });

  return (
    <span ref={ref} className={className}>
      {prefix}
      {count}
      {suffix}
    </span>
  );
}
