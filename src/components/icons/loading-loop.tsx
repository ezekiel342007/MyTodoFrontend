import React from "react";
import type { SVGProps } from "react";

export interface LineMdLoadingLoopProps extends SVGProps<SVGSVGElement> {
  size?: string | number;
}

export function LineMdLoadingLoop({
  size,
  color,
  ...rest
}: LineMdLoadingLoopProps) {
  const iconSize = size ?? 24;
  const iconColor = color ?? "none";

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={iconSize}
      height={iconSize}
      viewBox="0 0 24 24"
      {...rest}
    >
      <path
        fill={iconColor}
        stroke="#4d4d4d"
        strokeDasharray={16}
        strokeDashoffset={16}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M12 3c4.97 0 9 4.03 9 9"
      >
        <animate
          fill="freeze"
          attributeName="stroke-dashoffset"
          dur="0.2s"
          values="16;0"
        ></animate>
        <animateTransform
          attributeName="transform"
          // 🚀 Changed duration from 1.5s to 0.75s for double the speed
          dur="0.75s"
          repeatCount="indefinite"
          type="rotate"
          values="0 12 12;360 12 12"
        ></animateTransform>
      </path>
    </svg>
  );
}
