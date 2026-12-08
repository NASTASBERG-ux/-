import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

const baseProps: IconProps = {
  viewBox: "0 0 28 28",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2.2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
};

const navBaseProps: IconProps = {
  viewBox: "0 0 32 32",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2.8,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
};

export function FeedIcon(props: IconProps) {
  return (
    <svg {...navBaseProps} {...props}>
      <path d="M5.5 5.5h21M5.5 16h21M5.5 26.5h21" />
    </svg>
  );
}

export function AiIcon(props: IconProps) {
  return (
    <svg {...navBaseProps} {...props}>
      <path d="M16 2.5c1.2 7.1 4.7 10.6 11.8 11.8-7.1 1.2-10.6 4.7-11.8 11.8-1.2-7.1-4.7-10.6-11.8-11.8C11.3 13.1 14.8 9.6 16 2.5Z" />
    </svg>
  );
}

export function HomeIcon(props: IconProps) {
  return (
    <svg {...navBaseProps} {...props}>
      <path d="M5.5 9 12.5 4.5 18.5 10 26.5 5.5V24L19 28.5 13 23 5.5 27.5Z" />
    </svg>
  );
}

export function ChatIcon(props: IconProps) {
  return (
    <svg {...navBaseProps} {...props}>
      <path d="M8 5.5h16A3.5 3.5 0 0 1 27.5 9v10a3.5 3.5 0 0 1-3.5 3.5h-9.5l-5 3.5v-3.5H8A3.5 3.5 0 0 1 4.5 19V9A3.5 3.5 0 0 1 8 5.5Z" />
    </svg>
  );
}

export function ProfileIcon(props: IconProps) {
  return (
    <svg {...navBaseProps} {...props}>
      <circle cx="16" cy="10" r="5" />
      <path d="M5.5 27.5c.7-5.7 4.7-8.8 10.5-8.8s9.8 3.1 10.5 8.8" />
    </svg>
  );
}

export function CheckIcon(props: IconProps) {
  return (
    <svg {...baseProps} strokeWidth={3} {...props}>
      <path d="m6.75 14.5 5 5 9.5-11" />
    </svg>
  );
}

export function ChevronRightIcon(props: IconProps) {
  return (
    <svg {...baseProps} viewBox="0 0 24 24" {...props}>
      <path d="m9.5 5 7 7-7 7" />
    </svg>
  );
}
