import type { SVGProps } from "react";

const RestAPI = (props: SVGProps<SVGSVGElement>) => (
  <svg {...props} viewBox="0 0 24 24" fill="none" stroke="#009688" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M8 4.5c-2 0-2.5 1-2.5 2.7v2c0 1.2-.8 2.3-2 2.8 1.2.5 2 1.6 2 2.8v2c0 1.7.5 2.7 2.5 2.7" />
    <path d="M16 4.5c2 0 2.5 1 2.5 2.7v2c0 1.2.8 2.3 2 2.8-1.2.5-2 1.6-2 2.8v2c0 1.7-.5 2.7-2.5 2.7" />
    <path d="M10 10.5h4M12.5 9l1.5 1.5-1.5 1.5M14 13.5h-4M11.5 12 10 13.5l1.5 1.5" />
  </svg>
);

export { RestAPI };