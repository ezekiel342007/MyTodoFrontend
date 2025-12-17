import React from "react";
import type { SVGProps } from "react";

export interface LineMdHomeProps extends SVGProps<SVGSVGElement> {
	size?: string | number;
}

export default function LineMdHome({ size, color, ...rest }: LineMdHomeProps) {
	return (
		<svg
			xmlns="http://www.w3.org/2000/svg"
			width={size}
			height={size}
			viewBox="0 0 24 24"
			{...rest}
		>
			<g
				fill="none"
				stroke="#fff"
				strokeLinecap="round"
				strokeLinejoin="round"
				strokeWidth={2}
			>
				<path strokeDasharray={16} strokeDashoffset={16} d="M4.5 21.5h15">
					<animate
						fill="freeze"
						attributeName="stroke-dashoffset"
						dur="0.2s"
						values="16;0"
					></animate>
				</path>
				<path
					strokeDasharray={16}
					strokeDashoffset={16}
					d="M4.5 21.5v-13.5M19.5 21.5v-13.5"
				>
					<animate
						fill="freeze"
						attributeName="stroke-dashoffset"
						begin="0.2s"
						dur="0.2s"
						values="16;0"
					></animate>
				</path>
				<path strokeDasharray={28} strokeDashoffset={28} d="M2 10l10 -8l10 8">
					<animate
						fill="freeze"
						attributeName="stroke-dashoffset"
						begin="0.4s"
						dur="0.4s"
						values="28;0"
					></animate>
				</path>
				<path strokeDasharray={24} strokeDashoffset={24} d="M9.5 21.5v-9h5v9">
					<animate
						fill="freeze"
						attributeName="stroke-dashoffset"
						begin="0.7s"
						dur="0.4s"
						values="24;0"
					></animate>
				</path>
			</g>
		</svg>
	);
}
