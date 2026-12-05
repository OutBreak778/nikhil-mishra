import type { SVGProps } from "react";

const Git = (props: SVGProps<SVGSVGElement>) => (
  <svg {...props} viewBox="0 0 24 24" fill="none">
    <path d="M12 1.5 22.5 12 12 22.5 1.5 12z" fill="#F05032" />
    <path d="M12 8v8M12 11.5l3.2-2.7" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" />
    <circle cx="12" cy="7.5" r="1.7" fill="#fff" />
    <circle cx="12" cy="16.5" r="1.7" fill="#fff" />
    <circle cx="15.5" cy="8.5" r="1.7" fill="#fff" />
  </svg>
);

export { Git };