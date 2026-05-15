'use client';

import { useEffect, useRef, useCallback, useMemo } from 'react';
import type { QRConfig } from '@/types/qr';

// Dynamic import for qr-code-styling to avoid SSR issues
let QRCodeStyling: typeof import('qr-code-styling').default | null = null;

function buildQROptions(config: QRConfig) {
  return {
    width: config.width,
    height: config.height,
    data: config.data || ' ',
    margin: config.margin,
    qrOptions: config.qrOptions,
    dotsOptions: config.useGradient
      ? config.dotsOptions
      : { type: config.dotsOptions.type, color: config.dotsOptions.color },
    cornersSquareOptions: config.cornersSquareOptions,
    cornersDotOptions: config.cornersDotOptions,
    backgroundOptions: config.backgroundOptions,
    imageOptions: { crossOrigin: 'anonymous', margin: 4 },
  };
}

export function useQRCode(config: QRConfig) {
  const containerRef = useRef<HTMLDivElement>(null);
  const qrInstanceRef = useRef<InstanceType<typeof import('qr-code-styling').default> | null>(null);
  const isInitializedRef = useRef(false);

  const qrOptions = useMemo(() => buildQROptions(config), [config]);

  // Initialize qr-code-styling on first render (client only)
  useEffect(() => {
    let cancelled = false;

    async function init() {
      if (isInitializedRef.current) return;

      const mod = await import('qr-code-styling');
      QRCodeStyling = mod.default;

      if (cancelled || !containerRef.current) return;

      const instance = new QRCodeStyling({ type: 'svg', ...qrOptions });
      qrInstanceRef.current = instance;
      instance.append(containerRef.current);
      isInitializedRef.current = true;
    }

    init();
    return () => { cancelled = true; };
    // Only run once on mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Update QR code when config changes
  useEffect(() => {
    if (qrInstanceRef.current && isInitializedRef.current) {
      qrInstanceRef.current.update({ type: 'svg', ...qrOptions });
    }
  }, [qrOptions]);

  const downloadSvg = useCallback((filename = 'ultraqr') => {
    qrInstanceRef.current?.download({ extension: 'svg', name: filename });
  }, []);

  const downloadPng = useCallback((scale: 1 | 2 | 4 = 2, filename = 'ultraqr') => {
    if (!qrInstanceRef.current) return;
    const scaled = buildQROptions({ ...config, width: config.width * scale, height: config.height * scale });
    qrInstanceRef.current.update({ type: 'canvas', ...scaled });
    setTimeout(() => {
      qrInstanceRef.current?.download({ extension: 'png', name: filename });
      // Restore SVG type
      setTimeout(() => {
        qrInstanceRef.current?.update({ type: 'svg', ...qrOptions });
      }, 200);
    }, 100);
  }, [config, qrOptions]);

  return { containerRef, downloadSvg, downloadPng };
}
