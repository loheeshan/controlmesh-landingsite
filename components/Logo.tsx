/**
 * Wyzban mark, traced from the brand logo (logo-fi600x.png) so it stays sharp
 * at any size and on dark or light backgrounds. `size` is the height in px.
 */
export function LogoMark({ size = 28 }: { size?: number }) {
  return (
    <svg width={Math.round((size * 793) / 478)} height={size} viewBox="0 0 793 478" aria-hidden="true">
      <defs>
        <linearGradient id="wz-pale" x1="0" y1="125" x2="249" y2="383" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#D8E2F4" />
          <stop offset="1" stopColor="#ADBFE3" />
        </linearGradient>
        <linearGradient id="wz-left" x1="137" y1="200" x2="499" y2="477" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#00C6FE" />
          <stop offset="1" stopColor="#00EAFA" />
        </linearGradient>
        <linearGradient id="wz-fold" x1="450" y1="148" x2="450" y2="476" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#0082E9" />
          <stop offset="1" stopColor="#0060D9" />
        </linearGradient>
        <linearGradient id="wz-right" x1="693" y1="48" x2="500" y2="474" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#00E8FD" />
          <stop offset="1" stopColor="#008EF1" />
        </linearGradient>
      </defs>
      <path d="M1 125 249 199 134 383Z" fill="url(#wz-pale)" />
      <path d="M327 138 425 307 499 477 300 361 137 424Z" fill="url(#wz-left)" />
      <path d="M498 148 393 252 425 307 499 476Z" fill="url(#wz-fold)" />
      <path d="M693 48 500 146 500 474 643 187Z" fill="url(#wz-right)" />
      <rect x="751" y="0" width="41" height="41" fill="#00E5FF" />
      <rect x="711.5" y="82" width="35.5" height="35" fill="#00ADEF" />
    </svg>
  );
}
