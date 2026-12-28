/**
 * A small compass with the wind's arrow: its tail at the bearing the wind blows from, its head
 * pointing downwind. Calm and variable winds show the compass only.
 */
export function WindDial({ direction }: { direction: number | "VRB" | null }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden className="size-8 shrink-0 text-muted-foreground">
      <circle cx="16" cy="16" r="14" fill="none" stroke="currentColor" strokeOpacity="0.35" />
      {[0, 90, 180, 270].map((angle) => (
        <line
          key={angle}
          x1="16"
          y1="2"
          x2="16"
          y2="5"
          stroke="currentColor"
          strokeOpacity="0.6"
          transform={`rotate(${angle} 16 16)`}
        />
      ))}
      {typeof direction === "number" ? (
        <g transform={`rotate(${direction} 16 16)`} className="text-foreground">
          <line
            x1="16"
            y1="5"
            x2="16"
            y2="24"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
          <path d="M12 20l4 6 4-6" fill="none" stroke="currentColor" strokeWidth="1.75" />
        </g>
      ) : null}
    </svg>
  );
}
