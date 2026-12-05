import type { SVGProps } from "react";

const MySQL = (props: SVGProps<SVGSVGElement>) => (
  <svg {...props} viewBox="0 0 24 24" fill="none">
    <g stroke="#00758F" strokeWidth="1.8" strokeLinecap="round">
      <ellipse cx="11" cy="5.5" rx="7.5" ry="3" />
      <path d="M3.5 5.5v13c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3v-13" />
      <path d="M3.5 12c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3" />
    </g>
    <path d="M17.5 10c2.5-.5 4.5 1 4.5 3.5-1-.8-2-1-3-.5z" fill="#F29111" />
  </svg>
);

export { MySQL };