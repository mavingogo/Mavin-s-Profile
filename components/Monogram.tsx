export default function Monogram({ size = 32 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      role="img"
      aria-label="MG monogram"
    >
      <rect x="1.5" y="1.5" width="29" height="29" rx="7" className="fill-slate-900 stroke-sky-400" strokeWidth="1.5" />
      <path d="M6.5 22V10l4.5 6 4.5-6v12" className="stroke-emerald-400" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M26.5 12.5A5 5 0 1 0 26.5 19.5V16.5H22.9" className="stroke-violet-400" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
