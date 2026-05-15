import type { Metadata } from 'next';
import AdPlaceholder from '@/components/layout/AdPlaceholder';
import { SITE_CONFIG } from '@/lib/seo';

import DynamicQRGenerator from '@/components/qr/DynamicQRGenerator';

export const metadata: Metadata = {
  title: `${SITE_CONFIG.name} — ${SITE_CONFIG.tagline}`,
  description: SITE_CONFIG.description,
};

const FEATURES = [
  {
    id: 'feat-instant',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
      </svg>
    ),
    title: 'Real-Time Generation',
    description: 'QR codes update as you type — zero latency, zero server round-trips. Everything runs in your browser.',
  },
  {
    id: 'feat-custom',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="3" />
        <path d="M19.07 4.93a10 10 0 010 14.14" /><path d="M4.93 4.93a10 10 0 000 14.14" />
      </svg>
    ),
    title: '6 Dot Styles & Gradients',
    description: 'Choose from Rounded, Dots, Classy, Square, and Extra-Rounded. Add gradient fills and custom corner shapes.',
  },
  {
    id: 'feat-export',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" />
      </svg>
    ),
    title: 'Print-Ready Export',
    description: 'Download as infinitely scalable SVG or high-res PNG at 1×, 2×, or 4× for print. No watermarks, ever.',
  },
  {
    id: 'feat-types',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" /><rect x="14" y="14" width="7" height="7" /><rect x="3" y="14" width="7" height="7" />
      </svg>
    ),
    title: 'URL, Text, WiFi & More',
    description: 'Encode URLs, plain text, email addresses, phone numbers, and WiFi credentials with smart auto-formatting.',
  },
  {
    id: 'feat-private',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0110 0v4" />
      </svg>
    ),
    title: '100% Private',
    description: 'Your data never leaves your device. QR codes are generated entirely client-side with no server storage.',
  },
  {
    id: 'feat-mobile',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="5" y="2" width="14" height="20" rx="2" ry="2" /><line x1="12" y1="18" x2="12.01" y2="18" />
      </svg>
    ),
    title: 'Mobile-First',
    description: 'Designed for smartphones first. Works great on 3G networks. Fast even in Ethiopia and bandwidth-limited regions.',
  },
];

const FAQ = [
  {
    q: 'Is UltraQR completely free?',
    a: 'Yes. UltraQR is 100% free — no account, no watermarks, no usage limits. Generate as many QR codes as you need.',
  },
  {
    q: 'What file formats can I download?',
    a: 'SVG (infinitely scalable, perfect for print and logos) and PNG at 1×, 2× (Retina), or 4× (print-ready) resolution.',
  },
  {
    q: 'Is my data private? Does it go to a server?',
    a: 'Your data never leaves your browser. All QR code generation happens entirely on your device — no server, no tracking.',
  },
  {
    q: 'What is error correction level?',
    a: 'Error correction lets QR codes be scanned even if partially obscured or damaged. Level M (15%) suits most uses. Use H (30%) when adding a logo.',
  },
  {
    q: 'Can I use my QR codes commercially?',
    a: 'Yes. QR codes you generate with UltraQR are yours to use freely, including for commercial purposes.',
  },
  {
    q: 'Does UltraQR work offline?',
    a: 'Once the page has loaded, QR generation works without an internet connection since everything runs client-side.',
  },
];

export default function HomePage() {
  return (
    <>
      {/* ── TOP LEADERBOARD AD ── */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-4">
        <AdPlaceholder id="ad-top-leaderboard" format="leaderboard" />
      </div>

      {/* ════════════════════ HERO ════════════════════ */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 pb-6 text-center">
        {/* Eyebrow badge */}
        <div className="flex justify-center mb-5">
          <span
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold"
            style={{
              background: 'var(--color-primary-light)',
              color: 'var(--color-primary)',
              border: '1px solid oklch(0.42 0.22 270 / 0.2)',
            }}
          >
            <span
              className="w-1.5 h-1.5 rounded-full"
              style={{ background: 'var(--color-primary)', animation: 'pulse 2s ease infinite' }}
              aria-hidden="true"
            />
            Free · No signup · No watermarks
          </span>
        </div>

        {/* Headline */}
        <h1 className="heading-display text-4xl sm:text-5xl lg:text-6xl mb-4 max-w-3xl mx-auto">
          Generate{' '}
          <span className="gradient-text">Beautiful QR Codes</span>
          <br />
          <span style={{ color: 'var(--color-foreground)' }}>Instantly</span>
        </h1>

        {/* Sub-headline */}
        <p
          className="text-lg sm:text-xl max-w-2xl mx-auto mb-8 leading-relaxed"
          style={{ color: 'var(--color-foreground-muted)' }}
        >
          Customize dot styles, gradients, and corner shapes. Download as print-ready SVG or PNG.
          Everything runs in your browser — private & instant.
        </p>

        {/* CTA */}
        <div className="flex flex-wrap gap-3 justify-center">
          <a href="#generator" className="btn-primary text-base px-7 py-3.5" id="hero-cta-primary">
            Create My QR Code
            <svg width="16" height="16" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
              <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </a>
          <a href="#features" className="btn-secondary text-base px-6 py-3.5" id="hero-cta-secondary">
            See Features
          </a>
        </div>

        {/* Trust row */}
        <div
          className="flex flex-wrap gap-x-6 gap-y-2 justify-center mt-8 text-xs"
          style={{ color: 'var(--color-foreground-subtle)' }}
        >
          {['SVG & PNG export', '6 dot styles', 'WiFi QR codes', 'Error correction control', 'Works offline'].map(item => (
            <span key={item} className="flex items-center gap-1.5">
              <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor" style={{ color: 'var(--color-success)' }} aria-hidden="true">
                <path fillRule="evenodd" d="M10.22 3.22a.75.75 0 010 1.06l-5 5a.75.75 0 01-1.06 0l-2-2a.75.75 0 011.06-1.06L4.75 7.69l4.47-4.47a.75.75 0 011.06 0z" clipRule="evenodd" />
              </svg>
              {item}
            </span>
          ))}
        </div>
      </section>

      {/* ════════════════════ GENERATOR ════════════════════ */}
      <DynamicQRGenerator />

      {/* ════════════════════ FEATURES ════════════════════ */}
      <section id="features" className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <div className="text-center mb-10">
          <h2 className="heading-serif text-3xl sm:text-4xl mb-3">
            Everything you need,{' '}
            <span className="gradient-text">nothing you don&apos;t</span>
          </h2>
          <p className="text-base max-w-xl mx-auto" style={{ color: 'var(--color-foreground-muted)' }}>
            A calm, focused tool built for results — not complexity.
          </p>
        </div>

        {/* Bento feature grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {FEATURES.map((feat, i) => (
            <div
              key={feat.id}
              id={feat.id}
              className={i === 0 ? 'bento-deep' : 'bento-raised'}
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
                style={{
                  background: i === 0
                    ? 'linear-gradient(135deg, oklch(0.42 0.22 270), oklch(0.50 0.20 255))'
                    : 'var(--color-primary-light)',
                  color: i === 0 ? 'white' : 'var(--color-primary)',
                }}
                aria-hidden="true"
              >
                {feat.icon}
              </div>
              <h3
                className="text-base font-semibold mb-2"
                style={{
                  fontFamily: 'var(--font-sans)',
                  color: 'var(--color-foreground)',
                }}
              >
                {feat.title}
              </h3>
              <p
                className="text-sm leading-relaxed"
                style={{ color: 'var(--color-foreground-muted)' }}
              >
                {feat.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ════════════════════ BANNER AD ════════════════════ */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 mb-12">
        <AdPlaceholder id="ad-mid-banner" format="sidebar" />
      </div>

      {/* ════════════════════ FAQ ════════════════════ */}
      <section id="faq" className="max-w-3xl mx-auto px-4 sm:px-6 pb-20">
        <div className="text-center mb-10">
          <h2 className="heading-serif text-3xl sm:text-4xl mb-3">
            Frequently Asked Questions
          </h2>
          <p className="text-base" style={{ color: 'var(--color-foreground-muted)' }}>
            Everything you need to know about UltraQR.
          </p>
        </div>

        <div className="space-y-3">
          {FAQ.map(({ q, a }, i) => (
            <details
              key={i}
              className="bento-raised group"
              style={{ padding: '1rem 1.25rem' }}
            >
              <summary
                className="flex items-center justify-between cursor-pointer list-none gap-3 text-sm font-semibold select-none"
                style={{ color: 'var(--color-foreground)' }}
              >
                <span>{q}</span>
                <span
                  className="flex-shrink-0 transition-transform duration-200 group-open:rotate-180"
                  style={{ color: 'var(--color-primary)' }}
                  aria-hidden="true"
                >
                  <svg width="16" height="16" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </span>
              </summary>
              <p
                className="mt-3 text-sm leading-relaxed"
                style={{ color: 'var(--color-foreground-muted)' }}
              >
                {a}
              </p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
