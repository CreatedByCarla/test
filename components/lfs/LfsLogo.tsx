interface LfsLogoProps {
  className?: string;
  showWordmark?: boolean;
}

/**
 * Stand-in recreation of the London Fire Sprinklers Ltd logo for this
 * mockup. Swap for the real logo asset (SVG or optimised PNG in /public)
 * before anything here goes near production.
 */
export default function LfsLogo({ className, showWordmark = true }: LfsLogoProps) {
  return (
    <svg
      viewBox="0 0 300 170"
      className={className}
      role="img"
      aria-label="London Fire Sprinklers Ltd"
    >
      <rect
        x="6"
        y="6"
        width="288"
        height="122"
        rx="20"
        fill="none"
        stroke="#1E1E1E"
        strokeWidth="7"
      />
      <rect x="140" y="118" width="20" height="18" fill="#1E1E1E" />
      <text
        x="150"
        y="98"
        textAnchor="middle"
        fontFamily="Mukta, 'Arial Black', sans-serif"
        fontWeight="800"
        fontSize="92"
        letterSpacing="-4"
      >
        <tspan fill="#EA1B1B">L</tspan>
        <tspan fill="#1E1E1E">F</tspan>
        <tspan fill="#EA1B1B">S</tspan>
      </text>
      {showWordmark && (
        <text
          x="150"
          y="160"
          textAnchor="middle"
          fontFamily="Mukta, Arial, sans-serif"
          fontWeight="800"
          fontSize="21"
          letterSpacing="1"
          fill="#1E1E1E"
        >
          LONDON FIRE SPRINKLERS LTD
        </text>
      )}
    </svg>
  );
}
