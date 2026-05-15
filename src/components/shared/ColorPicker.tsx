'use client';

interface ColorPickerProps {
  id: string;
  label: string;
  value: string;
  onChange: (color: string) => void;
  description?: string;
}

const PRESETS = [
  '#1a0a4e', // Deep Navy
  '#3b2abf', // Indigo
  '#6d28d9', // Purple
  '#0f766e', // Teal
  '#b45309', // Amber
  '#dc2626', // Red
  '#1f2937', // Dark Gray
  '#000000', // Black
];

export default function ColorPicker({ id, label, value, onChange, description }: ColorPickerProps) {
  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between">
        <label
          htmlFor={id}
          className="text-sm font-medium"
          style={{ color: 'var(--color-foreground)' }}
        >
          {label}
        </label>
        {description && (
          <span className="text-xs" style={{ color: 'var(--color-foreground-subtle)' }}>
            {description}
          </span>
        )}
      </div>

      {/* Color input row */}
      <div className="flex items-center gap-2.5">
        {/* Swatch / native picker trigger */}
        <label
          htmlFor={id}
          className="relative cursor-pointer flex-shrink-0"
          title="Click to pick color"
        >
          <div
            className="w-9 h-9 rounded-lg border-2 transition-transform hover:scale-110"
            style={{
              background: value,
              borderColor: 'var(--color-border)',
              boxShadow: '0 2px 6px oklch(0 0 0 / 0.15)',
            }}
            aria-hidden="true"
          />
          <input
            id={id}
            type="color"
            value={value}
            onChange={e => onChange(e.target.value)}
            className="sr-only"
            aria-label={label}
          />
        </label>

        {/* Hex input */}
        <input
          type="text"
          value={value.toUpperCase()}
          onChange={e => {
            const v = e.target.value;
            if (/^#[0-9A-Fa-f]{0,6}$/.test(v)) onChange(v);
          }}
          className="input-field flex-1 font-mono text-sm"
          style={{ padding: '0.5rem 0.75rem' }}
          maxLength={7}
          spellCheck={false}
          aria-label={`${label} hex value`}
        />
      </div>

      {/* Preset swatches */}
      <div className="flex gap-1.5 flex-wrap">
        {PRESETS.map(preset => (
          <button
            key={preset}
            onClick={() => onChange(preset)}
            className="w-6 h-6 rounded-md transition-transform hover:scale-125 focus-visible:ring-2"
            style={{
              background: preset,
              border: value === preset
                ? '2px solid var(--color-primary)'
                : '1px solid var(--color-border)',
              outline: 'none',
              boxShadow: value === preset ? '0 0 0 2px oklch(0.42 0.22 270 / 0.2)' : 'none',
            }}
            aria-label={`Set color to ${preset}`}
            title={preset}
          />
        ))}
      </div>
    </div>
  );
}
