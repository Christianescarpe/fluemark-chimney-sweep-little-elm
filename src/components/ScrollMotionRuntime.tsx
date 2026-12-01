'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

export function ScrollMotionRuntime() {
  const pathname = usePathname();
  const progressBarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // 1. Collect all explicit [data-reveal] elements and children inside [data-stagger] grids
    const staggerContainers = Array.from(
      document.querySelectorAll<HTMLElement>('[data-stagger]')
    );

    staggerContainers.forEach((container) => {
      const revealType = container.getAttribute('data-stagger') || 'fade-up';
      const stepMs = Number(container.getAttribute('data-stagger-step') || '70');
      const children = Array.from(container.children) as HTMLElement[];

      children.forEach((child, idx) => {
        if (!child.hasAttribute('data-reveal')) {
          child.setAttribute('data-reveal', revealType);
        }
        // Cap stagger delay at 350ms so grids never feel sluggish
        const delayMs = Math.min((idx % 6) * stepMs, 350);
        child.style.setProperty('--reveal-delay', `${delayMs}ms`);
      });
    });

    const revealTargets = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));

    let observer: IntersectionObserver | null = null;

    if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
      revealTargets.forEach((el) => {
        el.removeAttribute('data-reveal-pending');
        el.setAttribute('data-revealed', 'true');
      });
    } else {
      const viewportTriggerBottom = window.innerHeight * 0.93;

      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const target = entry.target as HTMLElement;
              target.removeAttribute('data-reveal-pending');
              target.setAttribute('data-revealed', 'true');
              observer?.unobserve(target);
            }
          });
        },
        {
          root: null,
          rootMargin: '0px 0px -7% 0px',
          threshold: 0.08,
        }
      );

      revealTargets.forEach((el) => {
        const delayAttr = el.getAttribute('data-delay');
        if (delayAttr) {
          el.style.setProperty('--reveal-delay', `${delayAttr}ms`);
        }

        const rect = el.getBoundingClientRect();
        // Reveal elements already in or above the initial viewport immediately without flicker
        if (rect.top <= viewportTriggerBottom) {
          el.removeAttribute('data-reveal-pending');
          el.setAttribute('data-revealed', 'true');
        } else {
          el.removeAttribute('data-revealed');
          el.setAttribute('data-reveal-pending', 'true');
          observer?.observe(el);
        }
      });
    }

    // 2. Scroll Progress Indicator & Desktop Parallax Loop (rAF throttled, passive listeners)
    const heroLayers = Array.from(
      document.querySelectorAll<HTMLElement>('[data-parallax-hero]')
    );
    const mediaLayers = Array.from(
      document.querySelectorAll<HTMLElement>('[data-parallax-media]')
    );

    let rafId = 0;
    let ticking = false;

    const updateScrollEffects = () => {
      ticking = false;
      const scrollY = window.scrollY || window.pageYOffset || 0;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(Math.max(scrollY / docHeight, 0), 1) : 0;

      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${progress.toFixed(4)})`;
      }

      if (prefersReducedMotion || window.innerWidth < 768) {
        heroLayers.forEach((layer) => layer.style.setProperty('--parallax-y', '0px'));
        mediaLayers.forEach((layer) => layer.style.setProperty('--parallax-y', '0px'));
        return;
      }

      const vh = window.innerHeight;

      heroLayers.forEach((layer) => {
        const parentSection = layer.closest('section') || layer.parentElement;
        if (!parentSection) return;
        const rect = parentSection.getBoundingClientRect();
        if (rect.bottom > 0 && rect.top < vh) {
          const offset = Math.min(Math.max(-rect.top * 0.22, -20), 88);
          layer.style.setProperty('--parallax-y', `${offset.toFixed(1)}px`);
        }
      });

      mediaLayers.forEach((layer) => {
        const container = layer.parentElement;
        if (!container) return;
        const rect = container.getBoundingClientRect();
        if (rect.bottom > -40 && rect.top < vh + 40) {
          const centerDelta = vh * 0.5 - (rect.top + rect.height * 0.5);
          const offset = Math.min(Math.max(centerDelta * 0.055, -18), 18);
          layer.style.setProperty('--parallax-y', `${offset.toFixed(1)}px`);
        }
      });
    };

    const requestTick = () => {
      if (!ticking) {
        ticking = true;
        rafId = window.requestAnimationFrame(updateScrollEffects);
      }
    };

    updateScrollEffects();
    window.addEventListener('scroll', requestTick, { passive: true });
    window.addEventListener('resize', requestTick, { passive: true });

    return () => {
      observer?.disconnect();
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener('scroll', requestTick);
      window.removeEventListener('resize', requestTick);
    };
  }, [pathname]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 right-0 top-0 z-[70] h-[3px] w-full bg-transparent"
    >
      <div
        ref={progressBarRef}
        className="h-full w-full origin-left scale-x-0 bg-gradient-to-r from-fluemark-steel via-fluemark to-fluemark-steel shadow-[0_0_8px_rgba(121,159,187,0.55)] will-change-transform"
      />
    </div>
  );
}
