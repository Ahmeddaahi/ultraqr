'use client';

import { useState, useCallback } from 'react';

type InputType = 'url' | 'text' | 'email' | 'phone' | 'wifi';

interface QRInputProps {
  value: string;
  onChange: (value: string) => void;
}

const INPUT_TYPES: { id: InputType; label: string; placeholder: string; prefix?: string; icon: React.ReactNode }[] = [
  {
    id: 'url',
    label: 'URL',
    placeholder: 'https://example.com',
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
        <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
      </svg>
    ),
  },
  {
    id: 'text',
    label: 'Text',
    placeholder: 'Enter any text...',
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 6.1H3" /><path d="M21 12.1H3" /><path d="M15.1 18H3" />
      </svg>
    ),
  },
  {
    id: 'email',
    label: 'Email',
    placeholder: 'hello@example.com',
    prefix: 'mailto:',
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <rect width="20" height="16" x="2" y="4" rx="2" /><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
      </svg>
    ),
  },
  {
    id: 'phone',
    label: 'Phone',
    placeholder: '+1 234 567 8900',
    prefix: 'tel:',
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
      </svg>
    ),
  },
  {
    id: 'wifi',
    label: 'WiFi',
    placeholder: 'Network name (SSID)',
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 13a10 10 0 0 1 14 0" /><path d="M8.5 16.5a5 5 0 0 1 7 0" /><path d="M2 8.82a15 15 0 0 1 20 0" /><line x1="12" x2="12.01" y1="20" y2="20" />
      </svg>
    ),
  },
];

export default function QRInput({ value, onChange }: QRInputProps) {
  const [activeType, setActiveType] = useState<InputType>('url');
  const [wifiPass, setWifiPass] = useState('');
  const [wifiSecurity, setWifiSecurity] = useState<'WPA' | 'WEP' | 'nopass'>('WPA');

  const handleTypeChange = useCallback((type: InputType) => {
    setActiveType(type);
    onChange('');
    setWifiPass('');
  }, [onChange]);

  const handleMainInput = useCallback((raw: string) => {
    if (activeType === 'wifi') {
      const ssid = raw;
      const wifi = `WIFI:T:${wifiSecurity};S:${ssid};P:${wifiPass};;`;
      onChange(wifi);
      return;
    }
    const active = INPUT_TYPES.find(t => t.id === activeType);
    const prefix = active?.prefix ?? '';
    if (prefix && raw && !raw.startsWith(prefix)) {
      onChange(prefix + raw);
    } else {
      onChange(raw);
    }
  }, [activeType, onChange, wifiPass, wifiSecurity]);

  const handleWifiPassChange = useCallback((pass: string) => {
    setWifiPass(pass);
    // Re-derive SSID from current value
    const ssidMatch = value.match(/S:([^;]*)/);
    const ssid = ssidMatch ? ssidMatch[1] : '';
    onChange(`WIFI:T:${wifiSecurity};S:${ssid};P:${pass};;`);
  }, [value, wifiSecurity, onChange]);

  const displayValue = (() => {
    if (activeType === 'wifi') {
      const match = value.match(/S:([^;]*)/);
      return match ? match[1] : '';
    }
    const active = INPUT_TYPES.find(t => t.id === activeType);
    const prefix = active?.prefix ?? '';
    return prefix && value.startsWith(prefix) ? value.slice(prefix.length) : value;
  })();

  const charCount = value.length;
  const maxChars = 2953; // QR v40 binary max

  return (
    <div className="space-y-4">
      {/* Header */}
      <div>
        <h2
          className="text-base font-semibold mb-0.5"
          style={{ color: 'var(--color-foreground)', fontFamily: 'var(--font-sans)' }}
        >
          Content
        </h2>
        <p className="text-xs" style={{ color: 'var(--color-foreground-subtle)' }}>
          Enter the data to encode into your QR code
        </p>
      </div>

      {/* Type Selector */}
      <div
        className="flex gap-1.5 p-1.5 rounded-2xl"
        style={{ background: 'var(--color-input)', border: '1px solid var(--color-input-border)' }}
        role="tablist"
        aria-label="QR code content type"
      >
        {INPUT_TYPES.map(({ id, label, icon }) => (
          <button
            key={id}
            id={`qr-type-${id}`}
            role="tab"
            aria-selected={activeType === id}
            onClick={() => handleTypeChange(id)}
            className="flex-1 flex flex-col items-center justify-center gap-2 text-sm font-medium py-3 rounded-xl transition-all duration-300"
            style={{
              background: activeType === id
                ? 'white'
                : 'transparent',
              color: activeType === id
                ? 'var(--color-primary)'
                : 'var(--color-foreground-subtle)',
              boxShadow: activeType === id
                ? '0 6px 16px oklch(0.42 0.22 270 / 0.14), 0 1px 2px oklch(0.42 0.22 270 / 0.1)'
                : 'none',
              transform: activeType === id ? 'translateY(-2px)' : 'none',
              border: activeType === id ? '1px solid oklch(0.42 0.22 270 / 0.1)' : '1px solid transparent',
            }}
          >
            <span
              className="flex items-center justify-center w-8 h-8 rounded-full transition-all duration-300"
              style={{
                background: activeType === id ? 'var(--color-primary-light)' : 'transparent',
                color: activeType === id ? 'var(--color-primary)' : 'inherit',
                transform: activeType === id ? 'scale(1.15)' : 'scale(1)',
              }}
            >
              {/* Force SVG size */}
              <span className="[&>svg]:w-4.5 [&>svg]:h-4.5">
                {icon}
              </span>
            </span>
            <span className={activeType === id ? 'font-bold' : 'font-medium'}>
              {label}
            </span>
          </button>
        ))}
      </div>

      {/* Main Input */}
      <div className="space-y-2">
        <input
          id="qr-main-input"
          type={activeType === 'email' ? 'email' : activeType === 'phone' ? 'tel' : 'text'}
          className="input-field"
          placeholder={INPUT_TYPES.find(t => t.id === activeType)?.placeholder}
          value={displayValue}
          onChange={e => handleMainInput(e.target.value)}
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
          spellCheck={false}
          aria-label={`QR code ${activeType} input`}
          maxLength={maxChars}
          inputMode={activeType === 'phone' ? 'tel' : activeType === 'url' ? 'url' : 'text'}
        />

        {/* WiFi extra fields */}
        {activeType === 'wifi' && (
          <div className="grid grid-cols-[1fr_auto] gap-2">
            <input
              id="qr-wifi-password"
              type="password"
              className="input-field"
              placeholder="WiFi password"
              value={wifiPass}
              onChange={e => handleWifiPassChange(e.target.value)}
              aria-label="WiFi password"
              autoComplete="off"
            />
            <select
              id="qr-wifi-security"
              className="input-field w-auto pr-8"
              value={wifiSecurity}
              onChange={e => setWifiSecurity(e.target.value as 'WPA' | 'WEP' | 'nopass')}
              aria-label="WiFi security type"
            >
              <option value="WPA">WPA</option>
              <option value="WEP">WEP</option>
              <option value="nopass">Open</option>
            </select>
          </div>
        )}

        {/* Character counter */}
        <div className="flex justify-between items-center px-0.5">
          <p className="text-xs" style={{ color: 'var(--color-foreground-subtle)' }}>
            {activeType === 'url' && 'Include https:// for best compatibility'}
            {activeType === 'wifi' && 'WiFi QR codes work on iOS 11+ & Android 9+'}
            {activeType === 'email' && 'Opens mail app when scanned'}
            {activeType === 'phone' && 'Opens dialer when scanned'}
          </p>
          <span
            className="text-xs tabular-nums"
            style={{
              color: charCount > maxChars * 0.85
                ? 'var(--color-destructive)'
                : 'var(--color-foreground-subtle)',
            }}
          >
            {charCount}/{maxChars}
          </span>
        </div>
      </div>
    </div>
  );
}
