import Link from 'next/link';
import { SITE_CONFIG } from '@/lib/seo';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="relative z-10 mt-auto border-t"
      style={{ borderColor: 'var(--color-border)' }}
    >
      <div
        className="py-2"
        style={{ background: 'oklch(0.96 0.008 255 / 0.7)' }}
      >
        {/* Top divider shimmer */}
        <div
          className="h-px mb-8 mx-6 rounded-full"
          style={{
            background: 'linear-gradient(to right, transparent, oklch(0.42 0.22 270 / 0.3), oklch(0.72 0.18 55 / 0.3), transparent)',
          }}
          aria-hidden="true"
        />

        <div className="max-w-6xl mx-auto px-4 sm:px-6 pb-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            {/* Brand */}
            <div className="md:col-span-1">
              <Link href="/" className="inline-flex items-center gap-2 mb-3 group" aria-label="UltraQR Home">
                <div
                  className="w-7 h-7 rounded-md flex items-center justify-center"
                  style={{
                    background: 'linear-gradient(135deg, oklch(0.42 0.22 270), oklch(0.50 0.20 255))',
                  }}
                  aria-hidden="true"
                >
                  <svg width="15" height="15" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                    <rect x="2" y="2" width="5" height="5" rx="1" fill="white" />
                    <rect x="11" y="2" width="5" height="5" rx="1" fill="white" />
                    <rect x="2" y="11" width="5" height="5" rx="1" fill="white" />
                    <rect x="11" y="11" width="2" height="2" rx="0.5" fill="white" opacity="0.8" />
                    <rect x="14" y="11" width="2" height="2" rx="0.5" fill="white" opacity="0.8" />
                    <rect x="11" y="14" width="2" height="2" rx="0.5" fill="white" opacity="0.8" />
                    <rect x="14" y="14" width="2" height="2" rx="0.5" fill="white" opacity="0.8" />
                  </svg>
                </div>
                <span
                  className="text-lg font-bold"
                  style={{ fontFamily: 'var(--font-playfair)', color: 'var(--color-foreground)' }}
                >
                  Ultra<span style={{ color: 'var(--color-primary)' }}>QR</span>
                </span>
              </Link>
              <p
                className="text-sm leading-relaxed max-w-xs"
                style={{ color: 'var(--color-foreground-subtle)' }}
              >
                Beautiful QR codes, generated instantly in your browser. Free forever. No account required.
              </p>
            </div>

            {/* Links */}
            <div>
              <h3
                className="text-xs font-semibold uppercase tracking-widest mb-4"
                style={{ color: 'var(--color-foreground-subtle)' }}
              >
                Product
              </h3>
              <ul className="space-y-2.5">
                {[
                  { href: '#generator', label: 'QR Generator' },
                  { href: '#features', label: 'Features' },
                  { href: '#faq', label: 'FAQ' },
                ].map(({ href, label }) => (
                  <li key={href}>
                    <a
                      href={href}
                      className="text-sm footer-link"
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3
                className="text-xs font-semibold uppercase tracking-widest mb-4"
                style={{ color: 'var(--color-foreground-subtle)' }}
              >
                Legal
              </h3>
              <ul className="space-y-2.5">
                {[
                  { href: '/privacy', label: 'Privacy Policy' },
                  { href: '/terms', label: 'Terms of Use' },
                ].map(({ href, label }) => (
                  <li key={href}>
                    <Link
                      href={href}
                      className="text-sm footer-link"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Bottom bar */}
          <div
            className="pt-6 border-t flex flex-col sm:flex-row items-center justify-between gap-3 text-xs"
            style={{
              borderColor: 'var(--color-border)',
              color: 'var(--color-foreground-subtle)',
            }}
          >
            <p>© {year} {SITE_CONFIG.name}. All rights reserved.</p>
            <p className="flex items-center gap-1">
              Made with
              <span style={{ color: 'oklch(0.55 0.22 25)' }} aria-hidden="true">♥</span>
              for the world
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
