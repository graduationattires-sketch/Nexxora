import Image from 'next/image';

/** Brand-palette world map showing the company's stated shipping regions. */
export function WorldTradeMap({ className = '' }: { className?: string }) {
  return (
    <div className={`relative w-full min-h-[220px] aspect-[16/9] overflow-hidden rounded-[var(--radius-md)] ${className}`}>
      <Image
        src="/images/export-coverage-map.png"
        alt="Nexora ships from India to North America, the United Kingdom and Europe, the Middle East, Asia-Pacific, and Australia and New Zealand."
        fill
        sizes="(max-width: 1024px) 100vw, 66vw"
        className="object-cover"
      />
    </div>
  );
}
