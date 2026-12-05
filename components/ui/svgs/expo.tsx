import type { SVGProps } from "react";

const Expo = (props: SVGProps<SVGSVGElement>) => (
  <svg {...props} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12.2 5.2c.3-.4.7-.4 1 0l8.3 12.3c.4.6.1 1.2-.6 1.2h-2.4c-.4 0-.7-.2-.9-.5L12.7 11l-.6-.9z" />
    <path d="M10.6 8.1c-.2-.3-.6-.3-.8 0L2.5 18.4c-.4.6-.1 1.2.5 1.2h2.2c.4 0 .7-.2.9-.5l5.2-7.6c.2-.3.2-.6 0-.9z" />
  </svg>
);

export { Expo };