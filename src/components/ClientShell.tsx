'use client';

import React from 'react';
import { ThemeProvider } from './ThemeProvider';
import { ErrorBoundary } from '@/components/ErrorBoundary';
import { ClientPerformanceInit } from '@/components/ClientPerformanceInit';
import { Navigation } from '@/components/Navigation';
import { PerformanceMonitor } from '@/components/PerformanceMonitor';
import Footer from '@/components/Footer';
import { useSectionReveal } from '@/utils/useSectionReveal';

export default function ClientShell({
  children,
}: {
  children: React.ReactNode;
}) {
  useSectionReveal();
  return (
    <ErrorBoundary>
      <ThemeProvider>
        <div className="site-frame">
          <ClientPerformanceInit />
          <a href="#portfolio-content" className="skip-link">
            Skip to content
          </a>
          <Navigation />
          <div id="portfolio-content" tabIndex={-1} className="min-h-screen">
            {children}
          </div>
          <Footer />
          <PerformanceMonitor />
        </div>
      </ThemeProvider>
    </ErrorBoundary>
  );
}
