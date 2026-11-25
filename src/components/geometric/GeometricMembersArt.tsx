export function GeometricMembersArt() {
  return (
    <svg
      viewBox="0 0 320 220"
      fill="none"
      aria-hidden="true"
      focusable="false"
      style={{ width: "100%", height: "auto", display: "block" }}
    >
      <defs>
        <pattern
          id="membersHalftone"
          width="7"
          height="7"
          patternUnits="userSpaceOnUse"
        >
          <circle cx="3.5" cy="3.5" r="1.2" fill="#111318" opacity="0.2" />
        </pattern>
      </defs>

      {/* Architectural coordinate lattice */}
      <path
        d="M16 28h288M16 192h288M72 8v204M248 8v204"
        stroke="#111318"
        strokeWidth="0.7"
        opacity="0.14"
      />

      {/* Stepped halftone L-block (PV 01:03 / 02:18) */}
      <path
        d="M28 118h66v28h46v38H28Z"
        fill="url(#membersHalftone)"
        stroke="#111318"
        strokeWidth="0.85"
        opacity="0.7"
      />

      {/* Cobalt serrated geometric accent */}
      <path
        d="M84 36h44v9h-7v8h7v9h-7v8h7v9h-7v8h7v13H84Z"
        fill="#1644B8"
      />

      {/* Concentric compass circle */}
      <circle
        cx="196"
        cy="112"
        r="74"
        stroke="#111318"
        strokeWidth="0.85"
        opacity="0.34"
      />
      <circle
        cx="196"
        cy="112"
        r="52"
        stroke="#BA8C4F"
        strokeWidth="0.9"
        strokeDasharray="4 5"
        opacity="0.8"
      />

      {/* Bold Vermilion quarter-arc + white crosshair */}
      <path
        d="M242 54 A 84 84 0 0 1 236 178"
        stroke="#D62B22"
        strokeWidth="16"
      />
      <rect x="252" y="108" width="28" height="16" fill="#FFFFFF" stroke="#111318" strokeWidth="0.8" />
      <path d="M266 111v10M261 116h10" stroke="#D62B22" strokeWidth="1.4" />

      {/* Diagonal secant + 4-point star */}
      <line x1="20" y1="186" x2="304" y2="32" stroke="#111318" strokeWidth="0.85" opacity="0.48" />
      <path
        d="M196 98 L199 109 L210 112 L199 115 L196 126 L193 115 L182 112 L193 109 Z"
        fill="#111318"
      />

      {/* Coordinate pins a / b */}
      <circle cx="156" cy="46" r="7" fill="#111318" />
      <text x="156" y="49" textAnchor="middle" fill="#FFFFFF" fontFamily="IBM Plex Mono, monospace" fontSize="8.5">
        a
      </text>
      <circle cx="292" cy="170" r="7" fill="#111318" />
      <text x="292" y="173" textAnchor="middle" fill="#FFFFFF" fontFamily="IBM Plex Mono, monospace" fontSize="8.5">
        b
      </text>
    </svg>
  );
}
