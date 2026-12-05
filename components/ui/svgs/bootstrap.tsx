import type { SVGProps } from "react";

const Bootstrap = (props: SVGProps<SVGSVGElement>) => (
  <svg {...props} viewBox="0 0 24 24" fill="none">
    <rect x="1.5" y="1.5" width="21" height="21" rx="5" fill="#7952B3" />
    <path
      d="M9.5 7.5v9h4a2.3 2.3 0 0 0 0-4.5h-4m0 0h3.5a2.2 2.2 0 0 0 0-4.5h-3.5"
      stroke="#fff"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export { Bootstrap };