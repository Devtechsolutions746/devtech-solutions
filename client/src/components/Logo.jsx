import { Link } from 'react-router-dom';
import { site } from '../data/site';
import { useTheme } from '../context/ThemeContext';

/**
 * Official DevTech Solutions mark. The source artwork ships on a black canvas with a white
 * wordmark, so two pre-processed transparent variants are used: dark lettering on light
 * backgrounds, white lettering on dark ones.
 *
 * variant="full"   - the complete stacked artwork (use at 72px or taller so the wordmark reads)
 * variant="lockup" - the isolated "D" mark beside typeset wording (compact, for the header)
 * variant="mark"   - the isolated "D" mark on its own
 */
export default function Logo({ variant = 'full', className = '', height = 46 }) {
  const { isDark } = useTheme();

  const markImg = (size) => (
    <img
      src="/devtech-mark.png"
      alt=""
      style={{ height: size }}
      width={494}
      height={544}
      className="w-auto transition-transform duration-300 group-hover:scale-[1.06]"
    />
  );

  const linkProps = {
    to: '/',
    'aria-label': `${site.name} home`,
    className: `group inline-flex shrink-0 items-center ${className}`,
  };

  if (variant === 'lockup') {
    return (
      <Link {...linkProps} className={`${linkProps.className} gap-2.5`}>
        {markImg(height)}
        <span className="leading-none">
          <span className="block font-display text-[17px] font-extrabold tracking-tight text-ink-900 dark:text-white">
            DEVTECH
          </span>
          <span className="mt-1 block text-[9.5px] font-bold uppercase tracking-[0.34em] text-ink-500 dark:text-ink-400">
            Solutions
          </span>
        </span>
      </Link>
    );
  }

  if (variant === 'mark') {
    return <Link {...linkProps}>{markImg(height)}</Link>;
  }

  return (
    <Link {...linkProps}>
      <img
        src={isDark ? '/devtech-logo-dark.png' : '/devtech-logo-light.png'}
        alt={`${site.name} - ${site.tagline}`}
        style={{ height }}
        width={635}
        height={776}
        className="w-auto transition-transform duration-300 group-hover:scale-[1.03]"
      />
    </Link>
  );
}
