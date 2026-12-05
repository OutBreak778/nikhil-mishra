import type { SVGProps } from "react";

const Cpp = (props: SVGProps<SVGSVGElement>) => (
  <svg {...props} viewBox="0 0 24 24" fill="none">
    <path d="M12 1.5 21 6.75v10.5L12 22.5 3 17.25V6.75z" fill="#00599C" />
    <path
      d="M11 9.6a3.3 3.3 0 1 0 0 4.8"
      stroke="#fff"
      strokeWidth="1.9"
      strokeLinecap="round"
    />
    <path
      d="M14.5 12h3M16 10.5v3M18.5 12h.01M19.5 12h.01"
      stroke="#fff"
      strokeWidth="1.3"
      strokeLinecap="round"
    />
  </svg>
);

export { Cpp };