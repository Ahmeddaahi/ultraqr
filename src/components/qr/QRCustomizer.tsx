'use client';

import { useState } from 'react';
import type { QRConfig, DotType, CornerSquareType, CornerDotType, ErrorCorrectionLevel } from '@/types/qr';
import ColorPicker from '@/components/shared/ColorPicker';

interface QRCustomizerProps {
  config: QRConfig;
  onChange: (partial: Partial<QRConfig>) => void;
}

type Tab = 'colors' | 'style' | 'advanced';

const DOT_TYPES: { value: DotType; label: string; preview: React.ReactNode }[] = [
  { value: 'rounded',       label: 'Rounded',        preview: <RoundedDotPreview /> },
  { value: 'dots',          label: 'Dots',           preview: <DotsPreview /> },
  { value: 'classy',        label: 'Classy',         preview: <ClassyPreview /> },
  { value: 'classy-rounded',label: 'Classy Round',   preview: <ClassyRoundedPreview /> },
  { value: 'square',        label: 'Square',         preview: <SquarePreview /> },
  { value: 'extra-rounded', label: 'Extra Round',    preview: <ExtraRoundedPreview /> },
];

const CORNER_SQUARE_TYPES: { value: CornerSquareType; label: string }[] = [
  { value: 'extra-rounded', label: 'Rounded' },
  { value: 'square',        label: 'Square'  },
  { value: 'dot',           label: 'Dot'     },
];

const CORNER_DOT_TYPES: { value: CornerDotType; label: string }[] = [
  { value: 'dot',    label: 'Dot'    },
  { value: 'square', label: 'Square' },
];

const ECL_OPTIONS: { value: ErrorCorrectionLevel; label: string; desc: string }[] = [
  { value: 'L', label: 'L — Low',      desc: '7% restoration' },
  { value: 'M', label: 'M — Medium',   desc: '15% restoration' },
  { value: 'Q', label: 'Q — Quartile', desc: '25% restoration' },
  { value: 'H', label: 'H — High',     desc: '30% restoration' },
];

function TabBtn({ id, active, onClick, children }: {
  id: string; active: boolean; onClick: () => void; children: React.ReactNode;
}) {
  return (
    <button
      id={id}
      role="tab"
      aria-selected={active}
      onClick={onClick}
      className="relative flex-1 py-2 text-sm font-medium rounded-lg transition-all duration-200"
      style={{
        color: active ? 'var(--color-primary)' : 'var(--color-foreground-subtle)',
        background: active ? 'white' : 'transparent',
        boxShadow: active ? '0 1px 4px oklch(0 0 0 / 0.1)' : 'none',
      }}
    >
      {children}
    </button>
  );
}

export default function QRCustomizer({ config, onChange }: QRCustomizerProps) {
  const [tab, setTab] = useState<Tab>('colors');
  const [showAdvanced, setShowAdvanced] = useState(false);

  return (
    <div className="space-y-4">
      {/* Header */}
      <div>
        <h2
          className="text-base font-semibold"
          style={{ color: 'var(--color-foreground)', fontFamily: 'var(--font-sans)' }}
        >
          Customize
        </h2>
        <p className="text-xs mt-0.5" style={{ color: 'var(--color-foreground-subtle)' }}>
          Style your QR code to match your brand
        </p>
      </div>

      {/* Tab bar */}
      <div
        className="flex gap-1 p-1 rounded-xl"
        style={{ background: 'var(--color-input)' }}
        role="tablist"
        aria-label="Customization options"
      >
        <TabBtn id="tab-colors" active={tab === 'colors'} onClick={() => setTab('colors')}>Colors</TabBtn>
        <TabBtn id="tab-style"  active={tab === 'style'}  onClick={() => setTab('style')}>Style</TabBtn>
        <TabBtn id="tab-advanced" active={tab === 'advanced'} onClick={() => setTab('advanced')}>Advanced</TabBtn>
      </div>

      {/* === COLORS TAB === */}
      {tab === 'colors' && (
        <div className="space-y-5">
          <ColorPicker
            id="color-dots"
            label="Dot Color"
            value={config.dotsOptions.color}
            onChange={color => onChange({ dotsOptions: { ...config.dotsOptions, color } })}
          />

          <div className="divider" aria-hidden="true" />

          <ColorPicker
            id="color-bg"
            label="Background"
            value={config.backgroundOptions.color}
            onChange={color => onChange({ backgroundOptions: { color } })}
          />

          <div className="divider" aria-hidden="true" />

          <ColorPicker
            id="color-corners"
            label="Corner Color"
            value={config.cornersSquareOptions.color}
            description="Eye frames"
            onChange={color => onChange({
              cornersSquareOptions: { ...config.cornersSquareOptions, color },
              cornersDotOptions:    { ...config.cornersDotOptions, color },
            })}
          />

          {/* Gradient toggle */}
          <div className="divider" aria-hidden="true" />
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium" style={{ color: 'var(--color-foreground)' }}>
                Gradient Dots
              </p>
              <p className="text-xs mt-0.5" style={{ color: 'var(--color-foreground-subtle)' }}>
                Apply a gradient across dot color
              </p>
            </div>
            <button
              id="toggle-gradient"
              role="switch"
              aria-checked={config.useGradient}
              onClick={() => onChange({ useGradient: !config.useGradient })}
              className="relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-offset-1"
              style={{
                background: config.useGradient
                  ? 'linear-gradient(90deg, oklch(0.42 0.22 270), oklch(0.50 0.20 255))'
                  : 'var(--color-border)',
              }}
              aria-label="Toggle gradient"
            >
              <span
                className="inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform duration-200"
                style={{ transform: config.useGradient ? 'translateX(1.375rem)' : 'translateX(0.25rem)' }}
              />
            </button>
          </div>

          {config.useGradient && (
            <div className="grid grid-cols-2 gap-3 pt-1">
              <ColorPicker
                id="gradient-start"
                label="Start color"
                value={config.dotsOptions.gradient?.colorStops[0].color ?? '#3b2abf'}
                onChange={color => onChange({
                  dotsOptions: {
                    ...config.dotsOptions,
                    gradient: {
                      type: 'linear',
                      rotation: 45,
                      colorStops: [
                        { offset: 0, color },
                        config.dotsOptions.gradient?.colorStops[1] ?? { offset: 1, color: '#6d28d9' },
                      ],
                    },
                  },
                })}
              />
              <ColorPicker
                id="gradient-end"
                label="End color"
                value={config.dotsOptions.gradient?.colorStops[1].color ?? '#6d28d9'}
                onChange={color => onChange({
                  dotsOptions: {
                    ...config.dotsOptions,
                    gradient: {
                      type: 'linear',
                      rotation: 45,
                      colorStops: [
                        config.dotsOptions.gradient?.colorStops[0] ?? { offset: 0, color: '#3b2abf' },
                        { offset: 1, color },
                      ],
                    },
                  },
                })}
              />
            </div>
          )}
        </div>
      )}

      {/* === STYLE TAB === */}
      {tab === 'style' && (
        <div className="space-y-5">
          {/* Dot Style */}
          <div>
            <p className="text-sm font-medium mb-3" style={{ color: 'var(--color-foreground)' }}>
              Dot Shape
            </p>
            <div className="grid grid-cols-3 gap-2">
              {DOT_TYPES.map(({ value, label, preview }) => (
                <button
                  key={value}
                  id={`dot-type-${value}`}
                  onClick={() => onChange({ dotsOptions: { ...config.dotsOptions, type: value } })}
                  className="flex flex-col items-center gap-1.5 p-2.5 rounded-xl transition-all duration-150"
                  style={{
                    background: config.dotsOptions.type === value
                      ? 'var(--color-primary-light)'
                      : 'var(--color-input)',
                    border: `1.5px solid ${config.dotsOptions.type === value
                      ? 'oklch(0.42 0.22 270 / 0.4)'
                      : 'var(--color-border)'}`,
                    boxShadow: config.dotsOptions.type === value
                      ? '0 0 0 3px oklch(0.42 0.22 270 / 0.1)'
                      : 'none',
                  }}
                  aria-pressed={config.dotsOptions.type === value}
                  aria-label={`${label} dot style`}
                >
                  <div className="w-10 h-10 flex items-center justify-center" aria-hidden="true">
                    {preview}
                  </div>
                  <span
                    className="text-xs font-medium leading-tight text-center"
                    style={{
                      color: config.dotsOptions.type === value
                        ? 'var(--color-primary)'
                        : 'var(--color-foreground-muted)',
                    }}
                  >
                    {label}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="divider" aria-hidden="true" />

          {/* Corner Square */}
          <div>
            <p className="text-sm font-medium mb-3" style={{ color: 'var(--color-foreground)' }}>
              Eye Frame Shape
            </p>
            <div className="flex gap-2">
              {CORNER_SQUARE_TYPES.map(({ value, label }) => (
                <button
                  key={value}
                  id={`corner-sq-${value}`}
                  onClick={() => onChange({ cornersSquareOptions: { ...config.cornersSquareOptions, type: value } })}
                  className="flex-1 py-2 text-sm font-medium rounded-lg transition-all duration-150"
                  style={{
                    background: config.cornersSquareOptions.type === value
                      ? 'var(--color-primary-light)'
                      : 'var(--color-input)',
                    border: `1.5px solid ${config.cornersSquareOptions.type === value
                      ? 'oklch(0.42 0.22 270 / 0.4)'
                      : 'var(--color-border)'}`,
                    color: config.cornersSquareOptions.type === value
                      ? 'var(--color-primary)'
                      : 'var(--color-foreground-muted)',
                  }}
                  aria-pressed={config.cornersSquareOptions.type === value}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="divider" aria-hidden="true" />

          {/* Corner Dot */}
          <div>
            <p className="text-sm font-medium mb-3" style={{ color: 'var(--color-foreground)' }}>
              Eye Center Shape
            </p>
            <div className="flex gap-2">
              {CORNER_DOT_TYPES.map(({ value, label }) => (
                <button
                  key={value}
                  id={`corner-dot-${value}`}
                  onClick={() => onChange({ cornersDotOptions: { ...config.cornersDotOptions, type: value } })}
                  className="flex-1 py-2 text-sm font-medium rounded-lg transition-all duration-150"
                  style={{
                    background: config.cornersDotOptions.type === value
                      ? 'var(--color-primary-light)'
                      : 'var(--color-input)',
                    border: `1.5px solid ${config.cornersDotOptions.type === value
                      ? 'oklch(0.42 0.22 270 / 0.4)'
                      : 'var(--color-border)'}`,
                    color: config.cornersDotOptions.type === value
                      ? 'var(--color-primary)'
                      : 'var(--color-foreground-muted)',
                  }}
                  aria-pressed={config.cornersDotOptions.type === value}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* === ADVANCED TAB === */}
      {tab === 'advanced' && (
        <div className="space-y-5">
          {/* Error Correction */}
          <div>
            <p className="text-sm font-medium mb-1" style={{ color: 'var(--color-foreground)' }}>
              Error Correction Level
            </p>
            <p className="text-xs mb-3" style={{ color: 'var(--color-foreground-subtle)' }}>
              Higher = more resilient, but denser QR code
            </p>
            <div className="grid grid-cols-4 gap-1.5">
              {ECL_OPTIONS.map(({ value, label, desc }) => (
                <button
                  key={value}
                  id={`ecl-${value}`}
                  onClick={() => onChange({ qrOptions: { errorCorrectionLevel: value } })}
                  className="flex flex-col items-center p-2 rounded-lg transition-all duration-150"
                  style={{
                    background: config.qrOptions.errorCorrectionLevel === value
                      ? 'var(--color-primary-light)'
                      : 'var(--color-input)',
                    border: `1.5px solid ${config.qrOptions.errorCorrectionLevel === value
                      ? 'oklch(0.42 0.22 270 / 0.4)'
                      : 'var(--color-border)'}`,
                  }}
                  aria-pressed={config.qrOptions.errorCorrectionLevel === value}
                  title={desc}
                >
                  <span
                    className="text-sm font-bold"
                    style={{
                      color: config.qrOptions.errorCorrectionLevel === value
                        ? 'var(--color-primary)'
                        : 'var(--color-foreground-muted)',
                    }}
                  >
                    {value}
                  </span>
                  <span
                    className="text-xs mt-0.5"
                    style={{ color: 'var(--color-foreground-subtle)', fontSize: '0.65rem' }}
                  >
                    {value === 'L' ? '7%' : value === 'M' ? '15%' : value === 'Q' ? '25%' : '30%'}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="divider" aria-hidden="true" />

          {/* Size slider */}
          <div>
            <div className="flex justify-between mb-2">
              <p className="text-sm font-medium" style={{ color: 'var(--color-foreground)' }}>QR Size</p>
              <span className="text-xs tabular-nums" style={{ color: 'var(--color-foreground-subtle)' }}>
                {config.width}px
              </span>
            </div>
            <input
              id="slider-size"
              type="range"
              min={128}
              max={512}
              step={8}
              value={config.width}
              onChange={e => {
                const v = Number(e.target.value);
                onChange({ width: v, height: v });
              }}
              className="w-full h-1.5 rounded-full appearance-none cursor-pointer"
              style={{
                background: `linear-gradient(to right, var(--color-primary) 0%, var(--color-primary) ${((config.width - 128) / (512 - 128)) * 100}%, var(--color-border) ${((config.width - 128) / (512 - 128)) * 100}%, var(--color-border) 100%)`,
                accentColor: 'var(--color-primary)',
              }}
              aria-label="QR code size"
            />
            <div className="flex justify-between mt-1">
              <span className="text-xs" style={{ color: 'var(--color-foreground-subtle)' }}>128</span>
              <span className="text-xs" style={{ color: 'var(--color-foreground-subtle)' }}>512</span>
            </div>
          </div>

          <div className="divider" aria-hidden="true" />

          {/* Margin slider */}
          <div>
            <div className="flex justify-between mb-2">
              <p className="text-sm font-medium" style={{ color: 'var(--color-foreground)' }}>Quiet Zone (Margin)</p>
              <span className="text-xs tabular-nums" style={{ color: 'var(--color-foreground-subtle)' }}>
                {config.margin} modules
              </span>
            </div>
            <input
              id="slider-margin"
              type="range"
              min={0}
              max={8}
              step={1}
              value={config.margin}
              onChange={e => onChange({ margin: Number(e.target.value) })}
              className="w-full h-1.5 rounded-full appearance-none cursor-pointer"
              style={{
                background: `linear-gradient(to right, var(--color-primary) 0%, var(--color-primary) ${(config.margin / 8) * 100}%, var(--color-border) ${(config.margin / 8) * 100}%, var(--color-border) 100%)`,
                accentColor: 'var(--color-primary)',
              }}
              aria-label="QR code margin"
            />
            <div className="flex justify-between mt-1">
              <span className="text-xs" style={{ color: 'var(--color-foreground-subtle)' }}>0</span>
              <span className="text-xs" style={{ color: 'var(--color-foreground-subtle)' }}>8</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ─── Dot Style SVG Previews ─── */
function RoundedDotPreview() {
  return (
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true">
      {[4,14,24].map(x => [4,14,24].map(y => (
        <rect key={`${x}-${y}`} x={x} y={y} width="8" height="8" rx="3" fill="oklch(0.42 0.22 270)" />
      )))}
    </svg>
  );
}
function DotsPreview() {
  return (
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true">
      {[8,18,28].map(cx => [8,18,28].map(cy => (
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="4" fill="oklch(0.42 0.22 270)" />
      )))}
    </svg>
  );
}
function ClassyPreview() {
  return (
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true">
      {[4,14,24].map(x => [4,14,24].map(y => (
        <rect key={`${x}-${y}`} x={x} y={y} width="8" height="8" rx="1" fill="oklch(0.42 0.22 270)" />
      )))}
    </svg>
  );
}
function ClassyRoundedPreview() {
  return (
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true">
      {[4,14,24].map(x => [4,14,24].map(y => (
        <rect key={`${x}-${y}`} x={x} y={y} width="8" height="8" rx="2.5" fill="oklch(0.42 0.22 270)" />
      )))}
    </svg>
  );
}
function SquarePreview() {
  return (
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true">
      {[4,14,24].map(x => [4,14,24].map(y => (
        <rect key={`${x}-${y}`} x={x} y={y} width="8" height="8" fill="oklch(0.42 0.22 270)" />
      )))}
    </svg>
  );
}
function ExtraRoundedPreview() {
  return (
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true">
      {[8,18,28].map(cx => [8,18,28].map(cy => (
        <rect key={`${cx}-${cy}`} x={cx - 4} y={cy - 4} width="8" height="8" rx="4" fill="oklch(0.42 0.22 270)" />
      )))}
    </svg>
  );
}
