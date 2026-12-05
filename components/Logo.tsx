export function LogoMark({ size = 34 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 300 300"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M104 65 A97 97 0 1 0 199 65"
        fill="none"
        stroke="#1FA074"
        strokeWidth="18"
        strokeLinecap="round"
      />
      <circle cx="199" cy="65" r="14" fill="#0F6B52" />
      <circle cx="150" cy="150" r="18" fill="#0F6B52" />
    </svg>
  );
}

export default function Logo() {
  return (
    <span className="logo">
      <LogoMark />
      <span>
        Loopwise <b>Labs</b>
      </span>
    </span>
  );
}
