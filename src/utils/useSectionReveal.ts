import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

/**
 * One fade-up per `.reveal` section, once. Sections are only hidden after
 * hydration and only when they start below the fold, so content stays readable
 * without JavaScript and with reduced motion.
 */
export function useSectionReveal() {
  const pathname = usePathname();
  useEffect(() => {
    if (
      typeof IntersectionObserver === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    )
      return;
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          (entry.target as HTMLElement).dataset.reveal = 'shown';
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: '0px 0px -10% 0px' }
    );
    document.querySelectorAll<HTMLElement>('.reveal').forEach(section => {
      if (section.getBoundingClientRect().top < window.innerHeight) return;
      section.dataset.reveal = 'pending';
      observer.observe(section);
    });
    return () => observer.disconnect();
  }, [pathname]);
}
