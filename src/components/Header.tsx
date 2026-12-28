import { useEffect, useRef, useState } from 'react';
import { Clock, Mail, MapPin, Menu, Phone, X } from 'lucide-react';
import { getEmailUrl, getPhoneUrl, pharmacyConfig } from '../data/pharmacyConfig';
import { BrandLogo } from './BrandLogo';

export function Header() {
  const stickyRef = useRef<HTMLDivElement>(null);
  const popoverRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  // State-aware sticky header fallback for browsers without container scroll-state queries
  useEffect(() => {
    const el = stickyRef.current;
    if (!el) return;

    const handleScroll = () => {
      el.classList.toggle('is-stuck', window.scrollY > 18);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Scrollspy aria-current sync + IntersectionObserver fallback
  useEffect(() => {
    const navEl = navRef.current;
    if (!navEl) return;
    const links = Array.from(navEl.querySelectorAll<HTMLAnchorElement>('a[href^="#"]'));
    const sections = links
      .map((link) => {
        const id = link.getAttribute('href')?.slice(1);
        return id ? document.getElementById(id) : null;
      })
      .filter((sec): sec is HTMLElement => sec !== null);

    if (sections.length === 0) return;

    const supportsNative =
      typeof CSS !== 'undefined' &&
      typeof CSS.supports === 'function' &&
      CSS.supports('scroll-target-group: auto');

    if (supportsNative) {
      const syncAriaCurrent = () => {
        const currentLink = navEl.querySelector('a:target-current');
        links.forEach((link) => {
          link.setAttribute('aria-current', link === currentLink ? 'true' : 'false');
        });
      };
      syncAriaCurrent();
      document.addEventListener('scrollend', syncAriaCurrent);
      return () => document.removeEventListener('scrollend', syncAriaCurrent);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            links.forEach((link) => {
              const isActive = link.getAttribute('href') === `#${id}`;
              link.classList.toggle('target-current', isActive);
              link.setAttribute('aria-current', isActive ? 'true' : 'false');
            });
          }
        });
      },
      { rootMargin: '-40% 0px -55% 0px', threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  // Sync mobile popover open state when dismissed natively via Escape or backdrop click
  useEffect(() => {
    const popover = popoverRef.current;
    if (!popover) return;

    const handleToggle = (event: Event) => {
      const toggleEvent = event as ToggleEvent;
      setMenuOpen(toggleEvent.newState === 'open');
    };
    popover.addEventListener('toggle', handleToggle);
    return () => popover.removeEventListener('toggle', handleToggle);
  }, []);

  const closeMobileMenu = () => {
    const popover = popoverRef.current as (HTMLDivElement & { hidePopover?: () => void }) | null;
    if (popover && typeof popover.hidePopover === 'function') {
      try {
        popover.hidePopover();
      } catch {
        // Ignore if already closed
      }
    }
    setMenuOpen(false);
  };

  const toggleFallbackClick = () => {
    const popover = popoverRef.current as (HTMLDivElement & { togglePopover?: () => void }) | null;
    if (!popover || typeof popover.togglePopover === 'function') return;
    // Minimal fallback only if browser lacks Popover API completely
    popover.classList.toggle(':popover-open');
    setMenuOpen(popover.classList.contains(':popover-open'));
  };

  return (
    <>
      {/* Top utility ribbon */}
      <div className="bg-[#0B1F3A] text-white/90">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-6 gap-y-1.5 px-4 py-2 text-xs sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-teal-300" aria-hidden="true" />
              <span>{pharmacyConfig.locationShort}</span>
            </span>
            <span className="hidden items-center gap-1.5 sm:inline-flex">
              <Clock className="h-3.5 w-3.5 text-teal-300" aria-hidden="true" />
              <span>{pharmacyConfig.hoursSummary}</span>
            </span>
          </div>
          <div className="flex items-center gap-4">
            {pharmacyConfig.email && (
              <a
                href={getEmailUrl()}
                className="hidden items-center gap-1.5 text-white/85 transition-colors hover:text-teal-200 md:inline-flex"
              >
                <Mail className="h-3.5 w-3.5 text-teal-300" aria-hidden="true" />
                <span>{pharmacyConfig.email}</span>
              </a>
            )}
            {pharmacyConfig.isDemoMode && (
              <span className="inline-flex items-center rounded-full bg-teal-500/20 px-2.5 py-0.5 text-[11px] font-medium tracking-wide text-teal-100 ring-1 ring-inset ring-teal-400/35">
                Demo Template
              </span>
            )}
          </div>
        </div>
      </div>

      {/* State-aware sticky navigation header */}
      <div ref={stickyRef} className="sticky-header-container">
        <header className="site-header-surface">
          <div className="mx-auto flex h-[4.75rem] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
            <BrandLogo variant="light" />

            {/* Desktop navigation */}
            <nav
              ref={navRef}
              aria-label="Primary"
              className="scrollspy-nav hidden items-center gap-1 lg:flex"
            >
              {pharmacyConfig.navLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="relative rounded-md px-3.5 py-2 text-[0.92rem] font-medium text-[#334155] transition-colors hover:text-[#0B1F3A] after:absolute after:inset-x-3.5 after:bottom-1 after:h-0.5 after:origin-left after:scale-x-0 after:rounded-full after:bg-[#0D7A7E] after:opacity-0 after:transition-all after:duration-200"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            {/* Right actions */}
            <div className="flex items-center gap-2.5">
              <a
                href={getPhoneUrl()}
                className="hidden items-center gap-2 rounded-full bg-[#0D7A7E] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_8px_20px_-8px_rgba(13,122,126,0.6)] transition-all hover:-translate-y-0.5 hover:bg-[#0A6266] sm:inline-flex"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Call Now</span>
              </a>

              {/* Mobile menu trigger using native Popover API */}
              <button
                type="button"
                className="mobile-menu-trigger inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#DFE7EE] bg-white text-[#0B1F3A] transition-colors hover:border-[#0D7A7E]/40 hover:bg-[#ECF6F6] lg:hidden"
                aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={menuOpen}
                aria-controls="mobile-nav-menu"
                onClick={toggleFallbackClick}
                popoverTarget="mobile-nav-menu"
                popoverTargetAction="toggle"
              >
                {menuOpen ? (
                  <X className="h-5 w-5" aria-hidden="true" />
                ) : (
                  <Menu className="h-5 w-5" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          {/* Native Popover mobile navigation drawer */}
          <div
            ref={popoverRef}
            id="mobile-nav-menu"
            className="mobile-nav-popover p-4 lg:hidden"
            popover="auto"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
              {pharmacyConfig.navLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={closeMobileMenu}
                  className="flex items-center justify-between rounded-xl px-4 py-3 text-[0.98rem] font-medium text-[#0B1F3A] transition-colors hover:bg-[#ECF6F6] hover:text-[#0D7A7E]"
                >
                  <span>{item.label}</span>
                  <span className="h-1.5 w-1.5 rounded-full bg-[#0D7A7E]/40" aria-hidden="true" />
                </a>
              ))}
            </nav>

            <div className="mt-4 border-t border-[#DFE7EE] pt-4">
              <a
                href={getPhoneUrl()}
                onClick={closeMobileMenu}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#0D7A7E] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0A6266]"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Call {pharmacyConfig.phoneDisplay}</span>
              </a>
              <p className="mt-3 text-center text-xs text-[#5A6B7F]">
                {pharmacyConfig.hoursSummary}
              </p>
            </div>
          </div>
        </header>
      </div>
    </>
  );
}
