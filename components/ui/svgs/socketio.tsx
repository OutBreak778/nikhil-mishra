import type { SVGProps } from "react";

const SocketIO = (props: SVGProps<SVGSVGElement>) => (
  <svg {...props} viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="12" r="10.5" fill="#010101" />
    <path d="M13.5 4.5 7.5 13h4l-1 6.5 6-8.5h-4z" fill="#fff" />
  </svg>
);

export { SocketIO };