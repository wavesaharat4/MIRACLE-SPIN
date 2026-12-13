'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { Menu, X, Sun, Moon } from 'lucide-react';
import { STORE_INFO } from '@/data/store';
import {
  FacebookIcon,
  GoogleMapsIcon,
  InstagramIcon,
  ShopeeIcon,
  TikTokIcon,
} from './BrandIcons';
import { useTheme } from './ThemeContext';

const NAV_LINKS = [
  { label: 'Home', href: '#hero' },
  { label: 'Highlights', href: '#highlights' },
  { label: 'Our Products', href: '#products' },
  { label: 'About Us', href: '#about' },
  { label: 'Visit Store', href: '#location' },
];

const TOP_SOCIALS = [
  { label: 'Facebook', href: STORE_INFO.facebookUrl, Icon: FacebookIcon },
  { label: 'Instagram', href: STORE_INFO.instagramUrl, Icon: InstagramIcon },
  { label: 'TikTok', href: STORE_INFO.tiktokUrl, Icon: TikTokIcon },
  { label: 'Shopee', href: STORE_INFO.shopeeUrl, Icon: ShopeeIcon },
  { label: 'Google Maps', href: STORE_INFO.mapsUrl, Icon: GoogleMapsIcon },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHref, setActiveHref] = useState<string>('#hero');
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  // Scroll-spy: update active red nav pill as sections enter view
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;

    const sectionIds = NAV_LINKS.map((item) => item.href.slice(1));
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target?.id) {
          setActiveHref(`#${visible[0].target.id}`);
        }
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: [0.1, 0.25, 0.5] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* Top Frosted Crimson Utility Bar */}
      <div className="bg-[var(--bg-topbar)] backdrop-blur-md text-[var(--text-topbar)] border-b border-white/15 transition-colors duration-300">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-2 flex items-center justify-between gap-4 text-xs">
          <p className="font-bold tracking-wider uppercase flex items-center gap-2">
            <span className="inline-block w-2 h-2 rounded-full bg-yellow-300 shrink-0" />
            <span>Pickleball for Everyone</span>
          </p>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5" aria-label="Official channels">
              {TOP_SOCIALS.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Miracle Spin ${label}`}
                  title={label}
                  className="w-6 h-6 rounded-full bg-white/15 hover:bg-white/30 text-white border border-white/25 backdrop-blur-sm flex items-center justify-center transition-colors"
                >
                  <Icon className="w-3.5 h-3.5" />
                </a>
              ))}
            </div>

            <span className="hidden sm:inline-block h-3.5 w-[1px] bg-white/30" aria-hidden="true" />

            <span className="hidden sm:inline font-semibold tracking-wide opacity-95">
              Store Hours : {STORE_INFO.hours}
            </span>
          </div>
        </div>
      </div>

      {/* Main Frosted Glass Navbar */}
      <div className="relative bg-[var(--bg-nav)] backdrop-blur-xl border-b border-[var(--border-subtle)] transition-colors duration-300">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-4">
          {/* Logo + Italic Wordmark */}
          <a
            href="#hero"
            onClick={() => setActiveHref('#hero')}
            className="flex items-center gap-3 shrink-0 group"
          >
            <div className="relative w-10 h-10 sm:w-11 sm:h-11 rounded-full overflow-hidden border border-[var(--border-subtle)] bg-[#C8191E] shrink-0">
              <Image
                src="/images/miracle-spin-logo.jpg"
                alt="Miracle Spin Logo"
                fill
                sizes="44px"
                className="object-cover"
              />
            </div>
            <div className="flex flex-col leading-none">
              <span
                className="text-lg sm:text-xl font-bold italic tracking-[0.06em] text-[var(--text-primary)] uppercase"
                style={{ fontFamily: 'var(--font-chakra), sans-serif' }}
              >
                MIRACLE <span className="text-[var(--accent)]">SPIN</span>
              </span>
              <span className="text-[10px] tracking-[0.22em] text-[var(--text-muted)] uppercase mt-0.5">
                PRO PICKLEBALL ARENA
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav aria-label="Primary" className="hidden lg:flex items-center gap-2">
            {NAV_LINKS.map((item) => {
              const isActive = activeHref === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setActiveHref(item.href)}
                  aria-current={isActive ? 'page' : undefined}
                  style={{ borderRadius: 'var(--btn-radius)' }}
                  className={
                    isActive
                      ? 'bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[var(--accent-text)] text-xs sm:text-sm font-bold uppercase tracking-wider px-5 py-2 shadow-sm transition-colors'
                      : 'text-xs sm:text-sm font-semibold uppercase tracking-wider text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--glass-btn-bg)] px-4 py-2 transition-colors'
                  }
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Right Theme Toggle, Store Badge & Mobile Toggle */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? 'Switch to Light Theme' : 'Switch to Dark Theme'}
              title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              style={{ borderRadius: 'var(--btn-radius)' }}
              className="glass-btn inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider px-3 py-2 cursor-pointer"
            >
              {isDark ? (
                <>
                  <Sun className="w-3.5 h-3.5 text-amber-400" aria-hidden="true" />
                  <span className="hidden sm:inline">Light</span>
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">Dark</span>
                </>
              )}
            </button>

            <a
              href="#location"
              onClick={() => setActiveHref('#location')}
              style={{ borderRadius: 'var(--btn-radius)' }}
              className="glass-btn hidden sm:inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider px-4 py-2"
            >
              <span>CU Sport Complex</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              style={{ borderRadius: 'var(--btn-radius)' }}
              className="glass-btn lg:hidden inline-flex items-center justify-center w-10 h-10 cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Scroll Progress Accent Bar */}
        <div
          aria-hidden="true"
          className="scroll-progress absolute bottom-0 left-0 right-0 h-[2px] bg-[var(--accent)] pointer-events-none"
        />

        {/* Mobile Drawer Menu */}
        {mobileOpen && (
          <nav
            aria-label="Mobile"
            className="lg:hidden glass-elevated border-t border-[var(--border-subtle)] px-4 py-4 space-y-1.5"
          >
            {NAV_LINKS.map((item) => {
              const isActive = activeHref === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => {
                    setActiveHref(item.href);
                    setMobileOpen(false);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  style={{ borderRadius: 'var(--btn-radius)' }}
                  className={`block px-4 py-2.5 text-sm font-bold uppercase tracking-wider transition-colors ${
                    isActive
                      ? 'bg-[var(--accent)] text-[var(--accent-text)]'
                      : 'text-[var(--text-primary)] hover:bg-[var(--accent-soft)]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
        )}
      </div>
    </header>
  );
}
