import { useRef } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';

export default function HorizontalSlider({ label, children }) {
  const trackRef = useRef(null);

  const scroll = (direction) => {
    const track = trackRef.current;
    if (!track) return;
    const slide = track.firstElementChild;
    const distance = slide ? slide.getBoundingClientRect().width + 20 : track.clientWidth;
    track.scrollBy({ left: direction * distance, behavior: 'smooth' });
  };

  return (
    <div role="region" aria-label={label} className="min-w-0">
      <div className="mb-3 flex justify-end gap-2">
        <button
          type="button"
          onClick={() => scroll(-1)}
          aria-label={`Previous ${label.toLowerCase()}`}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-ink-200 text-ink-600 transition hover:border-brand-400 hover:text-brand-600 dark:border-white/10 dark:text-ink-300 dark:hover:text-white"
        >
          <ArrowLeft size={17} />
        </button>
        <button
          type="button"
          onClick={() => scroll(1)}
          aria-label={`Next ${label.toLowerCase()}`}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-ink-200 text-ink-600 transition hover:border-brand-400 hover:text-brand-600 dark:border-white/10 dark:text-ink-300 dark:hover:text-white"
        >
          <ArrowRight size={17} />
        </button>
      </div>

      <div
        ref={trackRef}
        className="no-scrollbar -mx-4 overflow-x-auto px-4 pb-4 scroll-smooth snap-x snap-mandatory sm:mx-0 sm:px-0"
      >
        <div className="flex items-stretch gap-5">{children}</div>
      </div>
    </div>
  );
}
