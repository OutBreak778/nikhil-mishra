import type { SVGProps } from "react";

const OpenCV = (props: SVGProps<SVGSVGElement>) => (
  <svg {...props} viewBox="0 0 24 24" fill="none" strokeWidth="3.4">
    <path d="M9 11.5A5 5 0 1 1 15 11.5" stroke="#E5312B" transform="translate(0 -1)" />
    <path d="M6.5 13.5A5 5 0 1 0 11 20" stroke="#5CB947" transform="translate(-1 0)" />
    <path d="M17.5 13.5A5 5 0 1 1 13 20" stroke="#2F82C3" transform="translate(1 0)" />
  </svg>
);

export { OpenCV };