import type { SVGProps } from "react";

const TensorFlow = (props: SVGProps<SVGSVGElement>) => (
  <svg {...props} viewBox="0 0 24 24" fill="#FF6F00">
    <path d="M3 6.5 10 2.5v4.2L3 10.8z" />
    <path d="M12 3.7 21 8.8v4.3l-4.5-2.6v10l-3.5 2V10.6L12 10.1z" />
    <path d="M7 11.6l3.5-2v12.2L7 23.8z" />
  </svg>
);

export { TensorFlow };