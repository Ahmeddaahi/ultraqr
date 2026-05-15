interface AdPlaceholderProps {
  format?: 'leaderboard' | 'sidebar' | 'banner';
  className?: string;
  id: string;
}

const FORMAT_HEIGHTS: Record<NonNullable<AdPlaceholderProps['format']>, number> = {
  leaderboard: 90,
  sidebar: 250,
  banner: 60,
};

/**
 * AdPlaceholder — reserves layout space for Google AdSense slots.
 * Space is ALWAYS reserved (prevents CLS). The visible ad content
 * is only rendered in production when NEXT_PUBLIC_ADSENSE_CLIENT is set.
 */
export default function AdPlaceholder({
  format = 'leaderboard',
  className = '',
  id,
}: AdPlaceholderProps) {
  const minHeight = FORMAT_HEIGHTS[format];
  const isProduction = process.env.NODE_ENV === 'production';
  const adClient = process.env.NEXT_PUBLIC_ADSENSE_CLIENT;
  const showAd = isProduction && Boolean(adClient);

  return (
    <div
      id={id}
      className={`ad-slot w-full ${className}`}
      style={{ minHeight: `${minHeight}px` }}
      aria-label="Advertisement"
      role="complementary"
    >
      {showAd ? (
        <ins
          className="adsbygoogle"
          style={{ display: 'block', width: '100%', minHeight: `${minHeight}px` }}
          data-ad-client={adClient}
          data-ad-slot="TODO_REPLACE_WITH_AD_SLOT_ID"
          data-ad-format="auto"
          data-full-width-responsive="true"
        />
      ) : (
        /* Dev indicator — invisible in production */
        <div
          className="hidden"
          aria-hidden="true"
          data-ad-format={format}
          data-ad-height={minHeight}
        />
      )}
    </div>
  );
}
