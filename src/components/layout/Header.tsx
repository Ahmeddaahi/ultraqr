'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className="sticky top-0 z-50 transition-all duration-300"
      style={{
        background: scrolled
          ? 'oklch(1 0 0 / 0.88)'
          : 'oklch(0.98 0.005 250 / 0.6)',
        backdropFilter: 'blur(20px) saturate(160%)',
        WebkitBackdropFilter: 'blur(20px) saturate(160%)',
        borderBottom: scrolled
          ? '1px solid oklch(0.85 0.015 255 / 0.5)'
          : '1px solid transparent',
        boxShadow: scrolled
          ? '0 1px 20px oklch(0.42 0.22 270 / 0.06)'
          : 'none',
      }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2.5 group"
          id="header-logo"
          aria-label="UltraQR Home"
        >
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center transition-transform duration-200 group-hover:scale-105"
            style={{
              background: 'linear-gradient(135deg, oklch(0.42 0.22 270), oklch(0.50 0.20 255))',
              boxShadow: '0 2px 8px oklch(0.42 0.22 270 / 0.35)',
            }}
            aria-hidden="true"
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
              <rect x="2" y="2" width="5" height="5" rx="1" fill="white" />
              <rect x="11" y="2" width="5" height="5" rx="1" fill="white" />
              <rect x="2" y="11" width="5" height="5" rx="1" fill="white" />
              <rect x="11" y="11" width="2" height="2" rx="0.5" fill="white" opacity="0.7" />
              <rect x="14" y="11" width="2" height="2" rx="0.5" fill="white" opacity="0.7" />
              <rect x="11" y="14" width="2" height="2" rx="0.5" fill="white" opacity="0.7" />
              <rect x="14" y="14" width="2" height="2" rx="0.5" fill="white" opacity="0.7" />
            </svg>
          </div>
          <span
            className="text-xl font-bold tracking-tight"
            style={{
              fontFamily: 'var(--font-playfair)',
              color: 'var(--color-foreground)',
            }}
          >
            Ultra<span style={{ color: 'var(--color-primary)' }}>QR</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1" aria-label="Main navigation">
          {[
            { href: '#generator', label: 'Generator' },
            { href: '#features', label: 'Features' },
            { href: '#faq', label: 'FAQ' },
          ].map(({ href, label }) => (
            <a
              key={href}
              href={href}
              className="px-4 py-2 text-sm font-medium rounded-lg transition-colors duration-150"
              style={{ color: 'var(--color-foreground-muted)' }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLAnchorElement).style.color = 'var(--color-foreground)';
                (e.currentTarget as HTMLAnchorElement).style.background = 'oklch(0.94 0.012 270)';
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLAnchorElement).style.color = 'var(--color-foreground-muted)';
                (e.currentTarget as HTMLAnchorElement).style.background = 'transparent';
              }}
            >
              {label}
            </a>
          ))}
        </nav>

        {/* CTA */}
        <div className="flex items-center gap-3">
          <a href="#generator" className="btn-primary hidden sm:inline-flex" id="header-cta">
            Generate Free
          </a>
          {/* Mobile menu button */}
          <button
            id="mobile-menu-btn"
            className="md:hidden p-2 rounded-lg transition-colors"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            style={{ color: 'var(--color-foreground-muted)' }}
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
              {menuOpen ? (
                <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
              ) : (
                <path fillRule="evenodd" d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 15a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div
          className="md:hidden border-t px-4 py-3 flex flex-col gap-1"
          style={{
            background: 'oklch(1 0 0 / 0.95)',
            borderColor: 'var(--color-border)',
          }}
        >
          {[
            { href: '#generator', label: 'Generator' },
            { href: '#features', label: 'Features' },
            { href: '#faq', label: 'FAQ' },
          ].map(({ href, label }) => (
            <a
              key={href}
              href={href}
              className="px-4 py-3 text-sm font-medium rounded-lg"
              style={{ color: 'var(--color-foreground-muted)' }}
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </a>
          ))}
          <a
            href="#generator"
            className="btn-primary mt-2 text-center"
            onClick={() => setMenuOpen(false)}
          >
            Generate Free
          </a>
        </div>
      )}
    </header>
  );
}
