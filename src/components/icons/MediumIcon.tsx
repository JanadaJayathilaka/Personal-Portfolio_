import React from "react";

interface MediumIconProps extends React.SVGProps<SVGSVGElement> {
  size?: number;
}

export const MediumIcon = ({ size = 18, className, ...props }: MediumIconProps) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    className={className}
    {...props}
  >
    <circle cx="6.5" cy="12" r="5.5" />
    <ellipse cx="15.75" cy="12" rx="2.75" ry="5.1" />
    <ellipse cx="21.25" cy="12" rx="1.15" ry="4.5" />
  </svg>
);

