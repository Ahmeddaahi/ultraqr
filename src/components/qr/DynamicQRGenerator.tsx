'use client';

import dynamic from 'next/dynamic';

const QRGenerator = dynamic(() => import('./QRGenerator'), {
  ssr: false,
  loading: () => (
    <div
      className="w-full max-w-6xl mx-auto px-4 sm:px-6 py-8"
      aria-hidden="true"
    >
      <div
        className="bento-grid grid-cols-1 lg:grid-cols-[1fr_360px]"
        style={{ minHeight: 480, opacity: 0.4 }}
      >
        <div className="bento-flat animate-pulse" style={{ minHeight: 300 }} />
        <div className="bento-deep animate-pulse order-first lg:order-none" style={{ minHeight: 300 }} />
      </div>
    </div>
  ),
});

export default function DynamicQRGenerator() {
  return <QRGenerator />;
}
