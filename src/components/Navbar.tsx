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
  { label: 'Miracle Spin', href: '#miracle-spin' },
  { label: 'Activities', href: '#activities' },
  { label: 'Pro Paddles', href: '#pro-paddles' },
  { label: 'About Us', href: '#about' },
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
  const [activeHref, setActiveHref] = useState<string>('');
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  // Scroll-spy accurately synchronized with page sections
  useEffect(() => {
    const HEADER_OFFSET = 140;
    let rafId = 0;

    const updateActive = () => {
      rafId = 0;
      const scrollY = window.scrollY;
      if (scrollY < 260) {
        setActiveHref('');
        return;
      }

      const nearBottom =
        window.innerHeight + scrollY >= document.documentElement.scrollHeight - 40;
      if (nearBottom) {
        setActiveHref(NAV_LINKS[NAV_LINKS.length - 1].href);
        return;
      }

      let current = '';
      for (const item of NAV_LINKS) {
        const el = document.getElementById(item.href.slice(1));
        if (!el) continue;
        const top = el.getBoundingClientRect().top + scrollY;
        if (scrollY + HEADER_OFFSET >= top) {
          current = item.href;
        }
      }
      setActiveHref(current);
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateActive);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    onScroll();

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* Slim Selkirk-Style Black Announcement Bar */}
      <div className="bg-[#0A0A0A] text-white border-b border-white/10">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12 py-2 flex items-center justify-between gap-4 text-[11px]">
          <p className="font-medium tracking-[0.14em] uppercase text-neutral-200 truncate">
            Thailand’s #1 Pickleball Equipment Store • Open Daily {STORE_INFO.hours}
          </p>

          <div className="flex items-center gap-2 shrink-0" aria-label="Official channels">
            {TOP_SOCIALS.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Miracle Spin ${label}`}
                title={label}
                className="w-6 h-6 rounded-full text-neutral-300 hover:text-white hover:bg-white/10 flex items-center justify-center transition-colors"
              >
                <Icon className="w-3.5 h-3.5" />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Main Crisp Selkirk Sticky Navigation */}
      <div className="relative bg-[var(--bg-nav)] backdrop-blur-md border-b border-[var(--border-subtle)] transition-colors duration-300">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12 h-16 flex items-center justify-between gap-4">
          {/* Logo + Wordmark */}
          <a
            href="#hero"
            onClick={() => setActiveHref('')}
            className="flex items-center gap-2.5 shrink-0"
          >
            <div className="relative w-9 h-9 rounded-full overflow-hidden border border-[var(--border-subtle)] bg-[#C8191E] shrink-0">
              <Image
                src="/images/miracle-spin-logo.jpg"
                alt="Miracle Spin Logo"
                fill
                sizes="36px"
                className="object-cover"
              />
            </div>
            <span
              className="text-lg font-bold tracking-[0.08em] text-[var(--text-primary)] uppercase"
              style={{ fontFamily: 'var(--font-chakra), sans-serif' }}
            >
              MIRACLE <span className="text-[var(--accent)]">SPIN</span>
            </span>
          </a>

          {/* Center Minimal Navigation */}
          <nav aria-label="Primary" className="hidden md:flex items-center gap-7">
            {NAV_LINKS.map((item) => {
              const isActive = activeHref === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setActiveHref(item.href)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative py-1 text-xs sm:text-sm font-semibold tracking-wide uppercase transition-colors ${
                    isActive
                      ? 'text-[var(--accent)] after:content-[""] after:absolute after:inset-x-0 after:-bottom-1 after:h-[2px] after:bg-[var(--accent)]'
                      : 'text-[var(--text-primary)] hover:text-[var(--accent)]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Right Controls: Theme Toggle + Shopee Button */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? 'Switch to Light Theme' : 'Switch to Dark Theme'}
              title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              className="selkirk-btn-secondary inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-sm cursor-pointer"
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
              href={STORE_INFO.shopeeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white text-xs font-bold uppercase tracking-wider px-4 py-2 rounded-sm transition-colors"
            >
              <ShopeeIcon className="w-3.5 h-3.5" />
              <span>Shopee</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="md:hidden selkirk-btn-secondary inline-flex items-center justify-center w-9 h-9 rounded-sm cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Scroll Progress Line */}
        <div
          aria-hidden="true"
          className="scroll-progress absolute bottom-0 left-0 right-0 h-[2px] bg-[var(--accent)] pointer-events-none"
        />

        {/* Mobile Menu */}
        {mobileOpen && (
          <nav
            aria-label="Mobile"
            className="md:hidden bg-[var(--bg-card)] border-t border-[var(--border-subtle)] px-4 py-4 space-y-1"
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
                  className={`block px-3 py-2.5 text-sm font-semibold uppercase tracking-wide rounded-sm transition-colors ${
                    isActive
                      ? 'bg-[var(--accent)] text-white'
                      : 'text-[var(--text-primary)] hover:bg-[var(--chip-bg)]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <a
              href={STORE_INFO.shopeeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 flex items-center justify-center gap-2 w-full bg-[var(--accent)] text-white text-sm font-bold uppercase tracking-wider py-2.5 rounded-sm"
            >
              <ShopeeIcon className="w-4 h-4" />
              <span>Shopee Official Store</span>
            </a>
          </nav>
        )}
      </div>
    </header>
  );
}
