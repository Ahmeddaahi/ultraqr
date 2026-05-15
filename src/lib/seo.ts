export const SITE_CONFIG = {
  name: 'UltraQR',
  tagline: 'Free QR Code Generator',
  description:
    'Generate beautiful, customizable QR codes instantly. Choose dot styles, colors, gradients, and corner shapes. Download as high-quality SVG or PNG — 100% free, no signup required.',
  url: 'https://ultraqr.vercel.app',
  ogImage: 'https://ultraqr.vercel.app/og-image.png',
  twitter: '@ultraqr',
  keywords: [
    'QR code generator',
    'free QR code',
    'custom QR code',
    'QR code maker',
    'QR code with logo',
    'download QR code',
    'SVG QR code',
    'PNG QR code',
    'QR code online',
  ],
} as const;

export const JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebApplication',
      '@id': `${SITE_CONFIG.url}/#webapp`,
      name: `${SITE_CONFIG.name} — ${SITE_CONFIG.tagline}`,
      url: SITE_CONFIG.url,
      applicationCategory: 'UtilityApplication',
      operatingSystem: 'All',
      browserRequirements: 'Requires JavaScript. Requires a modern web browser.',
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
      description: SITE_CONFIG.description,
      featureList: [
        'Real-time QR code generation',
        'Custom dot and corner styles',
        'Color and gradient customization',
        'SVG and PNG download',
        'No account required',
        'Mobile-friendly interface',
      ],
    },
    {
      '@type': 'Organization',
      '@id': `${SITE_CONFIG.url}/#organization`,
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.url,
    },
    {
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'Is UltraQR completely free?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes, UltraQR is 100% free to use. No account, no watermarks, no limits.',
          },
        },
        {
          '@type': 'Question',
          name: 'What file formats can I download?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'You can download your QR code as a crisp SVG (infinitely scalable) or a high-resolution PNG.',
          },
        },
        {
          '@type': 'Question',
          name: 'Are QR codes generated on the server?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'No. All QR codes are generated entirely in your browser. Your data never leaves your device.',
          },
        },
        {
          '@type': 'Question',
          name: 'What is error correction level?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Error correction allows QR codes to be scanned even if partially damaged. Level M (15%) is recommended for most uses. Level H (30%) is best when adding a logo overlay.',
          },
        },
      ],
    },
  ],
};
