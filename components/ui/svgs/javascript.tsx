import type { SVGProps } from "react";

const JavaScript = (props: SVGProps<SVGSVGElement>) => (
  <svg {...props} viewBox="0 0 24 24" fill="none">
    <rect x="1.5" y="1.5" width="21" height="21" rx="2" fill="#F7DF1E" />
    <path
      d="M10.5 10.5v4.6a1.6 1.6 0 0 1-3.2.3M18.8 11.6c-.4-.9-3-1.2-3 .5 0 1.9 3.2 1.1 3.2 3.1 0 1.8-2.9 1.9-3.6.4"
      stroke="#000"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
  </svg>
);

export { JavaScript };