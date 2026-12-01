'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronDown, Menu, Phone, X, ArrowRight, MapPin } from 'lucide-react';
import { SiteSettings } from '@/cms/types';

interface HeaderProps {
  site: SiteSettings;
}

export function Header({ site }: HeaderProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMobileSubmenu, setOpenMobileSubmenu] = useState<string | null>(null);
  const [openDesktopDropdown, setOpenDesktopDropdown] = useState<string | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    setMobileOpen(false);
    setOpenDesktopDropdown(null);
  }, [pathname]);

  useEffect(() => {
    let rafId = 0;
    const handleScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        const y = window.scrollY || window.pageYOffset || 0;
        // Hysteresis prevents flicker near the scroll threshold
        setIsScrolled((prev) => (prev ? y > 12 : y > 44));
      });
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDesktopDropdown(null);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full border-b transition-[background-color,box-shadow,border-color] duration-300 ${
        isScrolled
          ? 'border-smoke/90 bg-pure/[0.98] shadow-card backdrop-blur-lg'
          : 'border-smoke bg-pure/95 backdrop-blur-md'
      }`}
    >
      {/* Subtle Top Utility Strip */}
      <div
        className={`hidden overflow-hidden bg-fluemark-tint text-xs text-charcoal transition-all duration-300 lg:block ${
          isScrolled
            ? 'max-h-0 border-b border-transparent py-0 opacity-0'
            : 'max-h-9 border-b border-smoke/70 py-1.5 opacity-100'
        }`}
      >
        <div className="container-fluemark flex items-center justify-between">
          <div className="flex items-center gap-2 font-medium">
            <MapPin className="h-3.5 w-3.5 text-fluemark-steel" aria-hidden="true" />
            <span>Serving Little Elm, TX &amp; Neighboring Denton County Communities</span>
          </div>
          <div className="flex items-center gap-5">
            <span className="text-charcoal-muted">{site.businessHours}</span>
            <a
              href={site.phoneHref}
              title={`Call ${site.businessName}`}
              className="inline-flex items-center gap-1.5 font-semibold text-charcoal transition-colors hover:text-fluemark-steel"
            >
              <Phone className="h-3.5 w-3.5 text-fluemark-steel" aria-hidden="true" />
              <span>{site.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Navigation Bar */}
      <div
        className={`container-fluemark flex items-center justify-between gap-4 transition-[height] duration-300 ${
          isScrolled ? 'h-[72px] sm:h-20' : 'h-24 sm:h-28'
        }`}
      >
        <Link
          href="/"
          className="flex shrink-0 items-center py-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-fluemark"
          aria-label={`${site.businessName} — Home`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={site.logoLight.src}
            alt={site.logoLight.alt}
            width={site.logoLight.width}
            height={site.logoLight.height}
            className={`w-auto transition-[height,transform] duration-300 hover:scale-[1.02] ${
              isScrolled ? 'h-[58px] sm:h-[68px]' : 'h-[78px] sm:h-[92px]'
            }`}
          />
        </Link>

        {/* Desktop Nav */}
        <nav
          ref={navRef}
          aria-label="Primary Navigation"
          className="hidden items-center gap-1 lg:flex xl:gap-2"
        >
          {site.navigation.map((item) => {
            const isActive =
              item.href === '/'
                ? pathname === '/'
                : pathname === item.href ||
                  Boolean(item.children?.some((child) => child.href === pathname));

            if (item.children && item.children.length > 0) {
              const isOpen = openDesktopDropdown === item.label;
              const isAreasMenu = item.label === 'Service Areas';

              return (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setOpenDesktopDropdown(item.label)}
                  onMouseLeave={() =>
                    setOpenDesktopDropdown((prev) => (prev === item.label ? null : prev))
                  }
                >
                  <div className="flex items-center">
                    <Link
                      href={item.href}
                      className={`rounded-lg px-3 py-2 font-heading text-[15px] font-semibold transition-colors ${
                        isActive
                          ? 'text-fluemark-steel'
                          : 'text-charcoal hover:bg-fluemark-tint hover:text-fluemark-steel'
                      }`}
                    >
                      {item.label}
                    </Link>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-label={`Toggle ${item.label} submenu`}
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        setOpenDesktopDropdown((prev) => (prev === item.label ? null : item.label));
                      }}
                      className="rounded-md p-1 text-charcoal hover:bg-fluemark-tint hover:text-fluemark-steel focus-visible:outline focus-visible:outline-2 focus-visible:outline-fluemark"
                    >
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-fluemark-steel' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </div>

                  {isOpen && (
                    <div className="animate-dropdown-in absolute left-1/2 top-full w-[660px] -translate-x-1/2 pt-2">
                      <div className="rounded-2xl border border-smoke bg-pure p-5 shadow-elevated">
                        <div className="mb-3 flex items-center justify-between border-b border-smoke/70 pb-2.5">
                          <span className="font-heading text-xs font-bold uppercase tracking-wider text-fluemark-steel">
                            {isAreasMenu
                              ? 'Little Elm & Surrounding Denton County Areas'
                              : 'Little Elm Chimney & Fireplace Services'}
                          </span>
                          <Link
                            href={item.href}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-charcoal hover:text-fluemark-steel"
                          >
                            <span>
                              {isAreasMenu ? 'View All Service Areas' : 'View All 12 Services'}
                            </span>
                            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </Link>
                        </div>
                        <div className="grid grid-cols-2 gap-1.5">
                          {item.children.map((child) => {
                            const childActive = pathname === child.href;
                            return (
                              <Link
                                key={child.href}
                                href={child.href}
                                className={`group rounded-xl p-2.5 transition-colors ${
                                  childActive
                                    ? 'bg-fluemark-tint text-charcoal'
                                    : 'hover:bg-fluemark-tint'
                                }`}
                              >
                                <div className="font-heading text-sm font-semibold text-charcoal group-hover:text-fluemark-steel">
                                  {child.label}
                                </div>
                                {child.shortDesc && (
                                  <div className="mt-0.5 text-xs text-charcoal-muted">
                                    {child.shortDesc}
                                  </div>
                                )}
                              </Link>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            }

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-lg px-3 py-2 font-heading text-[15px] font-semibold transition-colors ${
                  isActive
                    ? 'bg-fluemark-tint text-fluemark-steel'
                    : 'text-charcoal hover:bg-fluemark-tint hover:text-fluemark-steel'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Call Now CTA */}
        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={site.phoneHref}
            title={`Call ${site.phoneDisplay}`}
            className="btn-primary !px-5 !py-2.5 text-sm"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            <span>{site.phoneDisplay}</span>
          </a>
        </div>

        {/* Mobile Hamburger Button */}
        <div className="flex items-center gap-2 lg:hidden">
          <a
            href={site.phoneHref}
            aria-label="Call Fluemark Chimney Sweep Little Elm"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-fluemark text-pure shadow-sm transition-colors hover:bg-fluemark-steel"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-smoke text-charcoal transition-colors hover:bg-fluemark-tint"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="animate-drawer-in max-h-[calc(100vh-5rem)] overflow-y-auto border-t border-smoke bg-pure px-4 pb-6 pt-3 shadow-elevated lg:hidden">
          <nav aria-label="Mobile Navigation" className="flex flex-col space-y-1">
            {site.navigation.map((item) => {
              if (item.children && item.children.length > 0) {
                const mobileExpanded = openMobileSubmenu === item.label;
                return (
                  <div
                    key={item.label}
                    className="rounded-xl border border-smoke/70 bg-smoke-light/60"
                  >
                    <div className="flex items-center justify-between">
                      <Link
                        href={item.href}
                        className="flex-1 px-4 py-3 font-heading text-base font-semibold text-charcoal"
                      >
                        {item.label}
                      </Link>
                      <button
                        type="button"
                        onClick={() =>
                          setOpenMobileSubmenu((prev) => (prev === item.label ? null : item.label))
                        }
                        aria-expanded={mobileExpanded}
                        aria-label={`Expand mobile ${item.label} list`}
                        className="px-4 py-3 text-charcoal"
                      >
                        <ChevronDown
                          className={`h-5 w-5 transition-transform ${
                            mobileExpanded ? 'rotate-180 text-fluemark-steel' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                    {mobileExpanded && (
                      <div className="grid grid-cols-1 gap-1 border-t border-smoke/70 bg-pure p-2">
                        {item.children.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            className={`rounded-lg px-3 py-2 text-sm font-medium ${
                              pathname === child.href
                                ? 'bg-fluemark-tint font-semibold text-fluemark-steel'
                                : 'text-charcoal hover:bg-fluemark-tint'
                            }`}
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded-xl px-4 py-3 font-heading text-base font-semibold ${
                    pathname === item.href
                      ? 'bg-fluemark-tint text-fluemark-steel'
                      : 'text-charcoal hover:bg-fluemark-tint'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="mt-5 flex flex-col gap-2.5 border-t border-smoke pt-4">
            <a href={site.phoneHref} className="btn-primary w-full">
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>Call Now: {site.phoneDisplay}</span>
            </a>
            <Link href="/contact-us" className="btn-secondary-dark w-full">
              Contact &amp; Service Map
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
