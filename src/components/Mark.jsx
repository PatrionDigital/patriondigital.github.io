const WING_VEINS =
  'M47 27.5L31 19M47 27.5L12 17M47 27.5L5 21M47 27.5L11 28M47 27.5L31 30M31 19L31 30M12 17L11 28M47 34L32 34M47 34L13 39M47 34L8 44M47 34L14 47M47 34L32 43M32 34L32 43M13 39L14 47';
const UPPER = '47,25 31,19 12,17 5,21 11,28 31,30 47,30';
const LOWER = '47,32 32,34 13,39 8,44 14,47 32,43 47,36';
const MIRROR = 'translate(100 0) scale(-1 1)';
const NS = 'non-scaling-stroke';

export default function Mark({ size = 24, veins, accent = 'var(--sb-accent)', className }) {
  const showVeins = veins ?? size > 20;
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 100 100"
      width={size}
      height={size}
      fill="none"
      strokeLinejoin="round"
      strokeLinecap="round"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      {showVeins && (
        <g data-part="veins" stroke={accent} strokeWidth="0.8">
          <path vectorEffect={NS} d={WING_VEINS} />
          <path vectorEffect={NS} transform={MIRROR} d={WING_VEINS} />
          <path
            vectorEffect={NS}
            d="M46 27L54 27M50 21L50 35M48.3 44L51.7 44M48.5 52L51.5 52M48.6 60L51.4 60M48.8 68L51.2 68M48.9 76L51.1 76M49 84L51 84"
          />
        </g>
      )}
      <g data-part="outline" stroke="currentColor" strokeWidth="1.5">
        <polygon vectorEffect={NS} points={UPPER} />
        <polygon vectorEffect={NS} points={LOWER} />
        <polygon vectorEffect={NS} transform={MIRROR} points={UPPER} />
        <polygon vectorEffect={NS} transform={MIRROR} points={LOWER} />
        <polygon vectorEffect={NS} points="50,11 53.5,13 53.5,17.5 50,19.5 46.5,17.5 46.5,13" />
        <polygon vectorEffect={NS} points="50,21 54,27 50,35 46,27" />
        <polygon vectorEffect={NS} points="48.2,36 51.8,36 50.9,92 49.1,92" />
      </g>
    </svg>
  );
}
