import type { SVGProps } from "react";

const Pandas = (props: SVGProps<SVGSVGElement>) => (
  <svg {...props} viewBox="0 0 24 24" fill="none">
    <rect x="4" y="3" width="3.5" height="7" rx=".6" fill="#150458" />
    <rect x="4" y="12" width="3.5" height="3" rx=".6" fill="#E70488" />
    <rect x="4" y="17" width="3.5" height="4" rx=".6" fill="#150458" />
    <rect x="10.3" y="6" width="3.5" height="12" rx=".6" fill="#150458" />
    <rect x="16.5" y="3" width="3.5" height="4" rx=".6" fill="#150458" />
    <rect x="16.5" y="9" width="3.5" height="3" rx=".6" fill="#FFCA00" />
    <rect x="16.5" y="14" width="3.5" height="7" rx=".6" fill="#150458" />
  </svg>
);

export { Pandas };