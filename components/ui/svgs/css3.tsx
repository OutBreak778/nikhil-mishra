import type { SVGProps } from "react";

const CSS3 = (props: SVGProps<SVGSVGElement>) => (
  <svg {...props} viewBox="0 0 24 24" fill="none">
    <path d="M3 2h18l-1.6 18L12 22l-7.4-2z" fill="#1572B6" />
    <path d="M12 4v16.2l5.8-1.6L19.2 4z" fill="#33A9DC" />
    <path
      d="M16.2 8H8.8l.3 3.2h6.2l-.4 4-2.9.8-2.9-.8-.2-1.8"
      stroke="#fff"
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export { CSS3 };