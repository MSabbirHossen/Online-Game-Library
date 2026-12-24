// Original artwork for each game, drawn from what you do in it. No publisher
// logos, characters or screenshots are used.
const Y = "#ffc73a";
const W = "#ffffff";
const K = "#10242b";

const ART = {
  1: (
    <>
      <path d="M14 42a36 34 0 0 1 72 0c-8-6-16-6-24 0-8-6-16-6-24 0-8-6-16-6-24 0Z" fill={Y} />
      <path d="M38 42a12 34 0 0 1 24 0c-8-6-16-6-24 0Z" fill={W} />
      <path d="M14 42l28 26M38 42l6 26M62 42l-6 26M86 42L58 68" stroke={W} strokeWidth="2" />
      <path d="M37 68h26v22H37z" fill={K} />
      <path d="M37 76h26M50 68v22" stroke={Y} strokeWidth="3" />
    </>
  ),
  2: (
    <>
      <circle cx="50" cy="50" r="30" fill={K} />
      <circle cx="50" cy="50" r="30" fill="none" stroke={W} strokeWidth="6" />
      <path d="M50 8v26M50 66v26M8 50h26M66 50h26" stroke={Y} strokeWidth="6" />
      <circle cx="50" cy="50" r="5" fill={Y} />
    </>
  ),
  3: (
    <>
      <path d="M52 6c4 20 28 28 28 54a30 30 0 0 1-60 0c0-14 8-20 12-32 4 6 6 10 7 16 8-10 14-22 13-38Z" fill={Y} />
      <path d="M50 48c2 12 14 16 14 28a14 14 0 0 1-28 0c0-12 12-16 14-28Z" fill={W} />
    </>
  ),
  4: (
    <>
      <path d="M8 88V46h8v8h8v-8h8v42ZM68 88V46h8v8h8v-8h8v42Z" fill={W} />
      <path d="M30 88V28h10v9h7v-9h6v9h7v-9h10v60Z" fill={Y} />
      <path d="M42 88V72a8 8 0 0 1 16 0v16Z" fill={K} />
      <path d="M50 28V8l18 7-18 7" fill={W} stroke={W} strokeWidth="2" />
    </>
  ),
  5: (
    <>
      <path d="M50 6c4 26 12 34 38 38-26 4-34 12-38 38-4-26-12-34-38-38 26-4 34-12 38-38Z" fill={Y} />
      <path d="M0 100l28-34 18 20 22-28 32 42Z" fill={W} />
      <path d="M46 86l22-28 32 42H57Z" fill={K} />
    </>
  ),
  6: (
    <>
      <path d="M50 6c18 14 24 34 20 60H30C26 40 32 20 50 6Z" fill={W} />
      <circle cx="50" cy="38" r="11" fill={K} />
      <path d="M31 48L14 72v10l19-10ZM69 48l17 24v10L67 72Z" fill={K} />
      <path d="M38 70h24l-12 26Z" fill={Y} />
    </>
  ),
  7: (
    <>
      <path d="M50 8l38 21-38 21-38-21Z" fill={Y} />
      <path d="M12 29l38 21v42L12 71Z" fill={W} />
      <path d="M88 29L50 50v42l38-21Z" fill={K} />
      <path d="M12 43l12 7v14l13 7v14" fill="none" stroke={K} strokeWidth="3" />
    </>
  ),
  8: (
    <>
      <path d="M8 92V56h24V32h24V10h36v82Z" fill={W} />
      <path d="M8 92L92 10v82Z" fill={Y} />
      <path d="M8 92h84M32 92V56h60M56 92V32h36M92 10v82" stroke={K} strokeWidth="4" fill="none" />
    </>
  ),
  9: (
    <>
      <path d="M50 4l11 18 20-7-2 21 19 10-17 13 8 20-21 1-5 21-17-13-17 13-5-21-21-1 8-20L-6 46l19-10-2-21 20 7Z" fill={W} transform="translate(4 4) scale(.92)" />
      <path d="M50 26l7 16 17 2-13 11 4 17-15-9-15 9 4-17-13-11 17-2Z" fill={K} />
    </>
  ),
  11: (
    <>
      <path d="M42 10h16l36 84H6Z" fill={K} />
      <path d="M46 10L28 94M54 10l18 84" stroke={W} strokeWidth="4" />
      <path d="M41 24h18M37 40h26M31 58h38M25 78h50" stroke={Y} strokeWidth="5" />
    </>
  ),
  12: (
    <>
      <path d="M6 66l10-14 20-4 14-14h22l12 16 10 4v14Z" fill={Y} />
      <path d="M44 48l10-9h15l7 9Z" fill={K} />
      <circle cx="26" cy="68" r="10" fill={K} />
      <circle cx="76" cy="68" r="10" fill={K} />
      <circle cx="26" cy="68" r="4" fill={W} />
      <circle cx="76" cy="68" r="4" fill={W} />
      <path d="M4 88l22-6h72M10 24h30M2 36h24" stroke={W} strokeWidth="4" fill="none" />
    </>
  ),
  13: (
    <>
      <rect x="14" y="20" width="40" height="58" rx="5" fill={W} transform="rotate(-12 34 49)" />
      <rect x="46" y="20" width="40" height="58" rx="5" fill={Y} transform="rotate(12 66 49)" />
      <path d="M53 62l3-24 9 10 9-14 5 16 11-6-3 24Z" fill={K} transform="rotate(6 70 50)" />
    </>
  ),
  14: (
    <>
      <rect x="10" y="58" width="32" height="32" fill={W} />
      <rect x="46" y="58" width="32" height="32" fill={Y} />
      <rect x="27" y="22" width="32" height="32" fill={K} />
      <rect x="64" y="14" width="26" height="26" fill={W} transform="rotate(18 77 27)" />
    </>
  ),
  15: (
    <>
      <circle cx="68" cy="28" r="16" fill={Y} />
      <path d="M4 52h10V30h12v22h8V20h12v32h50v6H4Z" fill={K} />
      <path d="M44 58h12l40 40H4Z" fill={K} />
      <path d="M50 60v8M50 73v9M50 87v11" stroke={W} strokeWidth="4" />
    </>
  ),
  17: (
    <>
      <path d="M50 6l44 44-44 44L6 50Z" fill={K} />
      <path d="M16 50l34-34 34 34M16 50l34 34 34-34M16 50h68" stroke={W} strokeWidth="5" fill="none" />
      <circle cx="16" cy="50" r="9" fill={Y} />
      <circle cx="84" cy="50" r="9" fill={W} />
      <circle cx="50" cy="50" r="6" fill={Y} />
    </>
  ),
  18: (
    <>
      <path d="M4 90V74h20V58h20V42h20V26h32v64Z" fill={W} />
      <circle cx="28" cy="36" r="13" fill={Y} />
      <circle cx="58" cy="16" r="9" fill={K} />
      <path d="M64 58h32M44 74h52" stroke={K} strokeWidth="4" />
    </>
  ),
  19: (
    <>
      <circle cx="50" cy="46" r="36" fill={W} />
      <path d="M18 10l54 58-6 6L12 16ZM82 10L28 68l6 6 54-58Z" fill={K} />
      <path d="M60 80l18-18M40 80L22 62" stroke={Y} strokeWidth="6" />
      <path d="M70 72l14 16M30 72L16 88" stroke={K} strokeWidth="7" />
    </>
  ),
  20: (
    <>
      <circle cx="50" cy="50" r="40" fill={W} />
      <path d="M50 34l15 11-6 18H41l-6-18Z" fill={K} />
      <path d="M50 34V12M65 45l22-8M59 63l13 19M41 63L28 82M35 45l-22-8" stroke={K} strokeWidth="4" />
      <circle cx="50" cy="50" r="40" fill="none" stroke={K} strokeWidth="4" />
    </>
  ),
  21: (
    <>
      <rect x="10" y="8" width="80" height="84" fill="#267346" />
      <path d="M10 8h80v84H10ZM10 50h80M32 8v16h36V8M32 92V76h36v16" fill="none" stroke={W} strokeWidth="4" />
      <circle cx="50" cy="50" r="12" fill="none" stroke={W} strokeWidth="4" />
      <path d="M26 66l20-8 26-24" stroke={Y} strokeWidth="5" fill="none" />
      <circle cx="74" cy="32" r="6" fill={Y} />
    </>
  ),
  22: (
    <>
      <path d="M14 94V44a36 36 0 0 1 72 0v50Z" fill={K} />
      <path d="M50 22c3 12 14 16 14 28a14 14 0 0 1-28 0c0-10 11-16 14-28Z" fill={Y} />
      <path d="M44 62h12l-3 32h-6Z" fill={W} />
      <path d="M28 20v74M72 20v74" stroke={W} strokeWidth="4" />
    </>
  ),
  24: (
    <>
      <rect x="24" y="12" width="22" height="46" rx="10" fill={W} />
      <rect x="54" y="12" width="22" height="46" rx="10" fill={W} />
      <path d="M46 24h8v22h-8Z" fill={K} />
      <path d="M26 62h18l-9 32ZM56 62h18l-9 32Z" fill={Y} />
      <path d="M24 34h22M54 34h22" stroke={K} strokeWidth="5" />
    </>
  ),
  25: (
    <>
      <path d="M0 96V80c22 0 28-34 50-34s26 26 50 20v30Z" fill={K} />
      <g transform="rotate(-24 34 46)">
        <path d="M14 42h16l6-14h16l4 14h6v12H14Z" fill={Y} />
        <circle cx="25" cy="56" r="9" fill={W} />
        <circle cx="52" cy="56" r="9" fill={W} />
      </g>
      <circle cx="80" cy="22" r="10" fill={W} />
    </>
  ),
};

export default function GameArt({ id }) {
  return (
    <svg viewBox="0 0 100 100" fill="none" aria-hidden="true" focusable="false">
      {ART[id]}
    </svg>
  );
}
