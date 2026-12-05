import type { SVGProps } from "react";

const C = (props: SVGProps<SVGSVGElement>) => (
  <svg {...props} viewBox="0 0 24 24" fill="none">
    <path d="M12 1.5 21 6.75v10.5L12 22.5 3 17.25V6.75z" fill="#00599C" />
    <path
      d="M15.8 9.2a4.5 4.5 0 1 0 0 5.6"
      stroke="#fff"
      strokeWidth="2.2"
      strokeLinecap="round"
    />
  </svg>
);

export { C };