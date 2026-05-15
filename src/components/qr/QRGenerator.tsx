'use client';

import { useState, useCallback } from 'react';
import type { QRConfig } from '@/types/qr';
import { DEFAULT_QR_CONFIG } from '@/types/qr';
import QRPreview from './QRPreview';
import QRInput from './QRInput';
import QRCustomizer from './QRCustomizer';
import QRExportBar from './QRExportBar';
import { useQRCode } from './useQRCode';

export default function QRGenerator() {
  const [config, setConfig] = useState<QRConfig>(DEFAULT_QR_CONFIG);

  const updateConfig = useCallback((partial: Partial<QRConfig>) => {
    setConfig(prev => ({ ...prev, ...partial }));
  }, []);

  const { containerRef, downloadSvg, downloadPng } = useQRCode(config);

  const isEmpty = !config.data.trim();

  return (
    <section id="generator" className="w-full max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      {/* Bento Grid — responsive: stack on mobile, 2-col on desktop */}
      <div className="bento-grid grid-cols-1 lg:grid-cols-[1fr_360px] xl:grid-cols-[1fr_400px]">

        {/* === Left Column: Input + Customizer === */}
        <div className="bento-grid grid-cols-1 gap-4">

          {/* Input Box — flat bento */}
          <div className="bento-flat">
            <QRInput
              value={config.data}
              onChange={data => updateConfig({ data })}
            />
          </div>

          {/* Customizer Box — flat bento */}
          <div className="bento-flat">
            <QRCustomizer
              config={config}
              onChange={updateConfig}
            />
          </div>
        </div>

        {/* === Right Column: Preview + Export === */}
        <div className="bento-grid grid-cols-1 gap-4 order-first lg:order-none">

          {/* QR Preview — deep bento (frosted glass, floating) */}
          <div className="bento-deep flex flex-col items-center justify-center gap-4 min-h-[320px]">
            <QRPreview
              containerRef={containerRef}
              isEmpty={isEmpty}
            />
          </div>

          {/* Export Bar — raised bento */}
          <div className="bento-raised">
            <QRExportBar
              onDownloadSvg={() => downloadSvg('ultraqr-code')}
              onDownloadPng={scale => downloadPng(scale, 'ultraqr-code')}
              disabled={isEmpty}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
