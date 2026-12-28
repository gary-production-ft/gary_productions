export function BrandMark({ size = 34 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="shrink-0"
    >
      <defs>
        <linearGradient id="gp-chrome" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="30%" stopColor="#C7C9CC" />
          <stop offset="55%" stopColor="#6F7378" />
          <stop offset="80%" stopColor="#E9EBEE" />
          <stop offset="100%" stopColor="#9A9DA2" />
        </linearGradient>
      </defs>
      {/* Precision chamfered frame */}
      <polygon
        points="12,2 52,2 62,12 62,52 52,62 12,62 2,52 2,12"
        fill="#000000"
        stroke="url(#gp-chrome)"
        strokeWidth="2.5"
      />
      {/* Architectural G */}
      <path
        d="M30 20H18C15.8 20 14 21.8 14 24V40C14 42.2 15.8 44 18 44H30V32H23"
        stroke="url(#gp-chrome)"
        strokeWidth="3.5"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      {/* Interlocking P */}
      <path
        d="M36 44V20H46C48.8 20 51 22.2 51 25V29C51 31.8 48.8 34 46 34H36"
        stroke="#FFFFFF"
        strokeWidth="3.5"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
    </svg>
  );
}
