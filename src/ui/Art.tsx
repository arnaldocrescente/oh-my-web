/** Inline SVG artwork: inlined so that it picks up the theme's CSS variables. */
export function Art({ svg, className }: { svg: string; className?: string }) {
  return (
    <div
      className={className}
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}
