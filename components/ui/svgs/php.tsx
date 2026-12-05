import type { SVGProps } from "react";

const PHP = (props: SVGProps<SVGSVGElement>) => (
  <svg {...props} viewBox="0 0 24 24" fill="none">
    <ellipse cx="12" cy="12" rx="11" ry="6.5" fill="#777BB4" />
    <path
      d="M4.5 15.5V9h1.8a1.8 1.8 0 0 1 0 3.6H4.5M10 8v7.5M10 11.4c0-2 3-2 3 0v4.1M15.5 15.5V9h1.8a1.8 1.8 0 0 1 0 3.6h-1.8"
      stroke="#fff"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export { PHP };