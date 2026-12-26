import { formatSize, type ShoeCategory } from "@/lib/sizes";
import { cn } from "@/lib/utils";

interface ShoeTagProps {
  /** Category code written on the tag: M, F, B, G, or P. */
  category: ShoeCategory;
  /** US shoe size, e.g. 10. */
  usSize: number | string;
  /** European shoe size, e.g. 43.5. */
  euSize: number | string;
  className?: string;
}

function displaySize(value: number | string): string {
  return typeof value === "number" ? formatSize(value) : value;
}

/**
 * Reusable shoe-size hang tag: a vertical price-tag silhouette (flat
 * bottom, vertical sides, angled top corners) with an eyelet and string
 * loop at the top, showing the category letter, US size, and European
 * size stacked inside (e.g. M / 10 / 43.5). Fixed viewBox keeps every tag
 * the same size and proportions regardless of the values shown.
 * Transparent background.
 */
export function ShoeTag({ category, usSize, euSize, className }: ShoeTagProps) {
  const us = displaySize(usSize);
  const eu = displaySize(euSize);
  const label = `Shoe tag: ${category}, US ${us}, EU ${eu}`;

  return (
    <svg
      viewBox="0 0 140 192"
      role="img"
      aria-label={label}
      className={cn("text-foreground", className)}
      fill="none"
    >
      <title>{label}</title>
      {/* String loop extending upward and to the right from the eyelet */}
      <path
        d="M70 50C63 27 76 10 94 7C108 5 120 12 119 26C117 39 95 38 70 50Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      {/* Tag body: vertical sides, angled top corners, flat bottom */}
      <path
        d="M52 36H88L118 66V172Q118 182 108 182H32Q22 182 22 172V66Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      {/* Eyelet hole near the top center */}
      <circle
        cx="70"
        cy="54"
        r="7.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="3.5"
      />
      <text
        className="shoe-tag-category"
        x="70"
        y="90"
        textAnchor="middle"
        dominantBaseline="central"
        fill="currentColor"
        fontFamily="system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif"
        fontSize="26"
        fontWeight="600"
      >
        {category}
      </text>
      <text
        className="shoe-tag-us"
        x="70"
        y="124"
        textAnchor="middle"
        dominantBaseline="central"
        fill="currentColor"
        fontFamily="system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif"
        fontSize="32"
        fontWeight="700"
      >
        {us}
      </text>
      <text
        className="shoe-tag-eu"
        x="70"
        y="158"
        textAnchor="middle"
        dominantBaseline="central"
        fill="currentColor"
        fontFamily="system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif"
        fontSize="32"
        fontWeight="700"
      >
        {eu}
      </text>
    </svg>
  );
}
