const brass = "url(#kr-brass)";
const edge = "oklch(0.46 0.08 82)";

const keys = [
  "translate(296 168) rotate(18)",
  "translate(316 178) rotate(8)",
  "translate(336 180) rotate(-2)",
  "translate(356 176) rotate(-12)",
  "translate(372 166) rotate(-22)",
];

const doors = [
  "Acquirers",
  "Merchants",
  "Regulated retail",
  "Stablecoin rails",
  "Capital markets",
];

export default function KeyRingArt() {
  return (
    <svg
      className="block h-auto w-full"
      viewBox="0 0 520 440"
      role="img"
      aria-label="A corner shop door with a ring of five keys, each for a door the gatekeeper can open: acquirers, merchants, regulated retail, stablecoin rails and capital markets"
    >
      <defs>
        <linearGradient id="kr-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="oklch(0.44 0.07 205)" />
          <stop offset="1" stopColor="oklch(0.31 0.045 205)" />
        </linearGradient>
        <linearGradient id="kr-brass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="oklch(0.88 0.1 87)" />
          <stop offset=".55" stopColor="oklch(0.73 0.11 85)" />
          <stop offset="1" stopColor="oklch(0.54 0.09 82)" />
        </linearGradient>
        <linearGradient id="kr-glow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="oklch(0.93 0.09 88)" />
          <stop offset="1" stopColor="oklch(0.82 0.13 73)" />
        </linearGradient>
        <g id="kr-key">
          <circle r="16" fill={brass} stroke={edge} strokeWidth="2" />
          <circle r="6" fill="oklch(0.31 0.045 205)" />
          <rect
            x="-4"
            y="14"
            width="8"
            height="70"
            rx="3"
            fill={brass}
            stroke={edge}
            strokeWidth="1.5"
          />
          <path
            d="M4 62h12v6H4zM4 74h9v6H4z"
            fill={brass}
            stroke={edge}
            strokeWidth="1.2"
          />
        </g>
      </defs>
      <rect width="520" height="440" rx="18" fill="url(#kr-sky)" />
      <rect
        x="40"
        y="70"
        width="220"
        height="330"
        rx="6"
        fill="oklch(0.27 0.015 210)"
      />
      <rect
        x="40"
        y="56"
        width="220"
        height="34"
        rx="4"
        fill="oklch(0.53 0.21 24)"
      />
      <text
        x="150"
        y="79"
        textAnchor="middle"
        className="font-display"
        fontSize="17"
        fill="white"
      >
        Corner Shop
      </text>
      <rect
        x="70"
        y="110"
        width="160"
        height="290"
        rx="4"
        fill="url(#kr-glow)"
      />
      <rect
        x="84"
        y="126"
        width="132"
        height="120"
        rx="3"
        fill="oklch(0.97 0.035 90)"
        opacity=".7"
      />
      <path
        d="M84 186h132M150 126v120"
        stroke="oklch(0.79 0.11 78)"
        strokeWidth="3"
      />
      <circle cx="210" cy="300" r="7" fill="oklch(0.54 0.09 82)" />
      <rect
        x="96"
        y="262"
        width="80"
        height="28"
        rx="4"
        fill="white"
        opacity=".85"
      />
      <text
        x="136"
        y="281"
        textAnchor="middle"
        className="font-body"
        fontSize="13"
        fill="oklch(0.2 0.008 265)"
      >
        Open
      </text>
      <rect
        x="30"
        y="398"
        width="240"
        height="10"
        rx="3"
        fill="oklch(0.21 0.03 210)"
      />
      <path d="M330 40v46" stroke="oklch(0.73 0.11 85)" strokeWidth="4" />
      <circle
        cx="330"
        cy="120"
        r="36"
        fill="none"
        stroke={brass}
        strokeWidth="7"
      />
      {keys.map((t) => (
        <use key={t} href="#kr-key" transform={t} />
      ))}
      <g className="font-body" fontSize="13" fill="oklch(0.955 0.004 220)">
        {doors.map((d, i) => (
          <text key={d} x="408" y={226 + i * 26}>
            {d}
          </text>
        ))}
      </g>
      <path
        d="M402 222h-12M402 248h-14M402 274h-16M402 300h-18M402 326h-20"
        stroke="oklch(0.88 0.1 87)"
        strokeWidth="1.5"
      />
    </svg>
  );
}
