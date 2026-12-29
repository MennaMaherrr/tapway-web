export function TapWayLogo({ light = false, size = 36 }) {
  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <svg
        width={size}
        height={size}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect width="40" height="40" rx="11" fill="#57DCC5" />
        <path
          d="M11 12.5H29M20 12.5V28.5"
          stroke="#162A3B"
          strokeWidth="3.4"
          strokeLinecap="round"
        />
        <path
          d="M25.5 18.8C27.4 20.6 27.4 23.8 25.5 25.6"
          stroke="#162A3B"
          strokeWidth="3.1"
          strokeLinecap="round"
        />
      </svg>
      <span
        className={`text-xl font-bold tracking-tight ${
          light ? 'text-white' : 'text-[#162A3B]'
        }`}
      >
        TapWay
      </span>
    </span>
  );
}
