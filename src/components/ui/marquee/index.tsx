
/**
 * Edge-to-edge scrolling strip of tech names. The list is rendered twice so
 * the loop is seamless when the first copy has travelled its full width.
 */
export function Marquee({
  items,
  speed = 28,
  reverse = false,
}: {
  items: string[];
  speed?: number;
  reverse?: boolean;
}) {
  return (
    <div className="relative w-full overflow-hidden border-b border-line py-5">
      {/* Fade the strip into the page background at both edges */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-paper to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-paper to-transparent" />

      <div
        className="marquee-track flex w-max gap-10 whitespace-nowrap"
        style={{
          animationDuration: `${speed}s`,
          animationDirection: reverse ? "reverse" : "normal",
        }}
      >
        {[0, 1].map((copy) => (
          <div key={copy} className="flex gap-10" aria-hidden={copy === 1}>
            {items.map((item) => (
              <span
                key={`${copy}-${item}`}
                className="text-lg font-medium text-muted"
              >
                {item}
                <span className="ml-10 text-brand">◆</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
