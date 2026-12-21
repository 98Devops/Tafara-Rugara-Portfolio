'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ThemeToggle } from './ThemeProvider';
import { NavigationItem } from '@/types';

const navigationItems: NavigationItem[] = [
  { label: 'Home', href: '/' },
  { label: 'What I Do', href: '/what-i-do' },
  { label: 'Projects', href: '/projects' },
  { label: 'Experience', href: '/experience' },
  { label: 'Contact', href: '/contact' },
];

export function Navigation() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const current = pathname.replace(/\/+$/, '') || '/';
  const reducedMotion = useReducedMotion();
  const [primaryInView, setPrimaryInView] = useState(true);

  /* One primary action on screen at a time: while a page's own primary button
     is visible the call link stays quiet, and it takes over once none is. */
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const visible = new Set<Element>();
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) visible.add(entry.target);
        else visible.delete(entry.target);
      });
      setPrimaryInView(visible.size > 0);
    });
    const buttons = document.querySelectorAll('main .btn-solid');
    buttons.forEach(button => observer.observe(button));
    if (buttons.length === 0) setPrimaryInView(false);
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsMobileMenuOpen(false);
    };
    if (isMobileMenuOpen) {
      document.addEventListener('keydown', onKey);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  return (
    <nav
      className="portfolio-nav fixed left-0 right-0 top-0 z-50 border-b border-line"
      style={{
        background: 'color-mix(in srgb, var(--ink) 88%, transparent)',
        backdropFilter: 'blur(8px)',
      }}
    >
      <div className="wrap">
        <div
          className="flex items-center justify-between"
          style={{ height: 60 }}
        >
          <Link
            href="/"
            className="font-semibold text-bone"
            aria-label="Tafara Rugara – Home"
          >
            Tafara Rugara
          </Link>

          {/* Desktop nav */}
          <div className="hidden items-center gap-7 lg:flex">
            {navigationItems.map(item => {
              const isActive = current === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-sm transition-colors duration-150 hover:text-bone"
                  style={{
                    color: isActive ? 'var(--bone)' : 'var(--bone-dim)',
                  }}
                  aria-current={isActive ? 'page' : undefined}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>

          <div className="nav-actions">
            <ThemeToggle />
            {/* CTA (kept out of the nav-items group) */}
            <Link
              href="/contact#book"
              className={
                primaryInView
                  ? 'nav-cta hidden lg:inline-flex'
                  : 'nav-cta is-primary hidden lg:inline-flex'
              }
            >
              Book a call
            </Link>

            {/* Mobile hamburger */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-bone-dim transition-colors hover:text-bone lg:hidden"
              aria-label="Toggle menu"
              aria-expanded={isMobileMenuOpen}
            >
              <span className="flex h-4 w-5 flex-col justify-between">
                <span className="block h-px w-5 bg-current" />
                <span className="block h-px w-5 bg-current" />
                <span className="block h-px w-5 bg-current" />
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            key="menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: reducedMotion ? 0 : 0.2 }}
            className="border-b border-line lg:hidden"
            style={{ background: 'var(--ink)' }}
          >
            <div className="wrap flex flex-col py-4">
              {navigationItems.map(item => {
                const isActive = current === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="py-3 transition-colors hover:text-bone"
                    style={{
                      color: isActive ? 'var(--bone)' : 'var(--bone-dim)',
                      borderLeft: isActive
                        ? '2px solid var(--ember)'
                        : '2px solid transparent',
                      paddingLeft: '0.75rem',
                    }}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <Link href="/contact" className="text-link ml-3 mt-3 self-start">
                Book a call
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
