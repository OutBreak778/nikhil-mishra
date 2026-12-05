import type { SVGProps } from "react";

const NumPy = (props: SVGProps<SVGSVGElement>) => (
  <svg {...props} viewBox="0 0 24 24" fill="none">
    <path d="M12 1.8 21 6.9 12 12 3 6.9z" fill="#4DABCF" />
    <path d="M3 6.9 12 12v10.2l-9-5.1z" fill="#4D77CF" />
    <path d="M21 6.9v10.2l-9 5.1V12z" fill="#013243" />
  </svg>
);

export { NumPy };