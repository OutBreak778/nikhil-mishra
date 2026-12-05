import type { SVGProps } from "react";

const JQuery = (props: SVGProps<SVGSVGElement>) => (
  <svg {...props} viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="12" r="10.5" fill="#0769AD" />
    <path
      d="M6.5 7.5c-1.2 3.2.2 7.8 4.2 9.3M9.5 6.5c-.8 2.3-.2 5.3 2.3 7.2M13 5.8c-.2 1.6.5 3.3 1.8 4.4"
      stroke="#fff"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
    <circle cx="15" cy="15.5" r="3" stroke="#78CFF5" strokeWidth="1.6" />
  </svg>
);

export { JQuery };