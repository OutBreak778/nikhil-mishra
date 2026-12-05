import type { SVGProps } from "react";

const HTML5 = (props: SVGProps<SVGSVGElement>) => (
  <svg {...props} viewBox="0 0 24 24" fill="none">
    <path d="M3 2h18l-1.6 18L12 22l-7.4-2z" fill="#E34F26" />
    <path d="M12 4v16.2l5.8-1.6L19.2 4z" fill="#EF652A" />
    <path
      d="M16.2 8H8.8l.3 3.4h6.5l-.4 4-3.2.9-3.2-.9-.2-2.2"
      stroke="#fff"
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export { HTML5 };