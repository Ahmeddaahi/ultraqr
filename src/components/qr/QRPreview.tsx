'use client';

import { RefObject } from 'react';

interface QRPreviewProps {
  containerRef: RefObject<HTMLDivElement | null>;
  isEmpty: boolean;
}

export default function QRPreview({ containerRef, isEmpty }: QRPreviewProps) {
  return (
    <div className="flex flex-col items-center justify-center w-full gap-4 py-2">
      {/* QR Container */}
      <div className="relative">
        {/* Glow ring behind QR */}
        <div
          className="absolute inset-0 rounded-2xl blur-xl"
          style={{
            background: 'radial-gradient(ellipse at center, oklch(0.42 0.22 270 / 0.18), transparent 70%)',
            transform: 'scale(1.1)',
            pointerEvents: 'none',
          }}
          aria-hidden="true"
        />

        {/* QR code output from qr-code-styling */}
        <div
          ref={containerRef}
          id="qr-preview-canvas"
          className="relative rounded-xl overflow-hidden"
          style={{
            background: '#ffffff',
            boxShadow: '0 8px 32px oklch(0.42 0.22 270 / 0.15), 0 2px 8px oklch(0 0 0 / 0.08)',
            minWidth: 280,
            minHeight: 280,
          }}
          aria-label="QR code preview"
        />

        {/* Empty state overlay */}
        {isEmpty && (
          <div
            className="absolute inset-0 rounded-xl flex flex-col items-center justify-center gap-3"
            style={{
              background: 'oklch(0.97 0.007 255 / 0.95)',
              backdropFilter: 'blur(4px)',
            }}
          >
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center"
              style={{
                background: 'oklch(0.93 0.06 270)',
                border: '1px solid oklch(0.42 0.22 270 / 0.2)',
              }}
              aria-hidden="true"
            >
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
                <rect x="4" y="4" width="10" height="10" rx="2" fill="oklch(0.42 0.22 270)" opacity="0.4" />
                <rect x="18" y="4" width="10" height="10" rx="2" fill="oklch(0.42 0.22 270)" opacity="0.4" />
                <rect x="4" y="18" width="10" height="10" rx="2" fill="oklch(0.42 0.22 270)" opacity="0.4" />
                <rect x="20" y="20" width="4" height="4" rx="1" fill="oklch(0.42 0.22 270)" opacity="0.3" />
                <rect x="26" y="20" width="4" height="4" rx="1" fill="oklch(0.42 0.22 270)" opacity="0.3" />
                <rect x="20" y="26" width="4" height="4" rx="1" fill="oklch(0.42 0.22 270)" opacity="0.3" />
                <rect x="26" y="26" width="4" height="4" rx="1" fill="oklch(0.42 0.22 270)" opacity="0.3" />
              </svg>
            </div>
            <div className="text-center">
              <p
                className="text-sm font-semibold"
                style={{ color: 'var(--color-foreground-muted)' }}
              >
                Your QR code appears here
              </p>
              <p
                className="text-xs mt-0.5"
                style={{ color: 'var(--color-foreground-subtle)' }}
              >
                Start typing a URL above
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Scannable badge */}
      {!isEmpty && (
        <div
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium"
          style={{
            background: 'oklch(0.94 0.08 145 / 0.3)',
            color: 'oklch(0.40 0.15 145)',
            border: '1px solid oklch(0.55 0.18 145 / 0.25)',
          }}
          role="status"
          aria-live="polite"
        >
          <span
            className="w-1.5 h-1.5 rounded-full"
            style={{ background: 'oklch(0.55 0.18 145)', animation: 'pulse 2s ease infinite' }}
            aria-hidden="true"
          />
          Ready to scan
        </div>
      )}
    </div>
  );
}
