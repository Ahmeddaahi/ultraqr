'use client';

import { useState } from 'react';

interface QRExportBarProps {
  onDownloadSvg: () => void;
  onDownloadPng: (scale: 1 | 2 | 4) => void;
  disabled: boolean;
}

const PNG_SCALES: { value: 1 | 2 | 4; label: string; desc: string }[] = [
  { value: 1, label: '1×', desc: 'Standard' },
  { value: 2, label: '2×', desc: 'Retina'   },
  { value: 4, label: '4×', desc: 'Print'    },
];

export default function QRExportBar({ onDownloadSvg, onDownloadPng, disabled }: QRExportBarProps) {
  const [pngScale, setPngScale] = useState<1 | 2 | 4>(2);
  const [svgPressed, setSvgPressed] = useState(false);
  const [pngPressed, setPngPressed] = useState(false);

  const handleSvg = () => {
    if (disabled) return;
    setSvgPressed(true);
    setTimeout(() => setSvgPressed(false), 300);
    onDownloadSvg();
  };

  const handlePng = () => {
    if (disabled) return;
    setPngPressed(true);
    setTimeout(() => setPngPressed(false), 300);
    onDownloadPng(pngScale);
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold" style={{ color: 'var(--color-foreground)' }}>
          Download
        </h3>
        {disabled && (
          <span className="text-xs" style={{ color: 'var(--color-foreground-subtle)' }}>
            Enter content to enable
          </span>
        )}
      </div>

      {/* PNG scale selector */}
      <div className="flex gap-1.5 items-center">
        <span className="text-xs mr-1" style={{ color: 'var(--color-foreground-subtle)' }}>PNG size:</span>
        {PNG_SCALES.map(({ value, label, desc }) => (
          <button
            key={value}
            id={`png-scale-${value}`}
            onClick={() => setPngScale(value)}
            className="flex flex-col items-center px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-150"
            style={{
              background: pngScale === value ? 'var(--color-primary-light)' : 'var(--color-input)',
              border: `1.5px solid ${pngScale === value ? 'oklch(0.42 0.22 270 / 0.35)' : 'var(--color-border)'}`,
              color: pngScale === value ? 'var(--color-primary)' : 'var(--color-foreground-muted)',
            }}
            aria-pressed={pngScale === value}
            aria-label={`PNG ${label} — ${desc}`}
            title={desc}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Action buttons */}
      <div className="grid grid-cols-2 gap-2.5">
        {/* SVG Download */}
        <button
          id="btn-download-svg"
          onClick={handleSvg}
          disabled={disabled}
          aria-label="Download QR code as SVG"
          className="btn-secondary flex items-center justify-center gap-2 transition-all"
          style={{
            opacity: disabled ? 0.45 : 1,
            cursor: disabled ? 'not-allowed' : 'pointer',
            transform: svgPressed ? 'scale(0.96)' : 'scale(1)',
          }}
        >
          <svg width="15" height="15" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
            <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
          </svg>
          SVG
        </button>

        {/* PNG Download */}
        <button
          id="btn-download-png"
          onClick={handlePng}
          disabled={disabled}
          aria-label={`Download QR code as PNG at ${pngScale}x scale`}
          className="btn-primary flex items-center justify-center gap-2 transition-all"
          style={{
            opacity: disabled ? 0.45 : 1,
            cursor: disabled ? 'not-allowed' : 'pointer',
            transform: pngPressed ? 'scale(0.96)' : 'scale(1)',
          }}
        >
          <svg width="15" height="15" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
            <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
          </svg>
          PNG {pngScale}×
        </button>
      </div>

      {/* Tip */}
      <p className="text-xs leading-relaxed" style={{ color: 'var(--color-foreground-subtle)' }}>
        <strong style={{ color: 'var(--color-foreground-muted)' }}>SVG</strong> is infinitely scalable — ideal for print.{' '}
        <strong style={{ color: 'var(--color-foreground-muted)' }}>PNG 4×</strong> outputs at print-ready resolution.
      </p>
    </div>
  );
}
