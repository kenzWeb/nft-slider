import { memo } from 'react'

interface LogoIconProps {
	className?: string
	width?: number
	height?: number
}

export default memo(function LogoIcon({
	className,
	width = 53,
	height = 53
}: LogoIconProps) {
	return (
		<svg
			width={width}
			height={height}
			viewBox="0 0 53 53"
			fill="none"
			xmlns="http://www.w3.org/2000/svg"
			className={className}
		>
			<path
				d="M6.5 18C6.5 18 13.5 23 26.5 23C39.5 23 46.5 18 46.5 18"
				stroke="currentColor"
				strokeWidth="3"
				strokeLinecap="round"
			/>
			<path
				d="M6.5 26C6.5 26 13.5 31 26.5 31C39.5 31 46.5 26 46.5 26"
				stroke="currentColor"
				strokeWidth="3"
				strokeLinecap="round"
			/>
			<path
				d="M6.5 34C6.5 34 13.5 39 26.5 39C39.5 39 46.5 34 46.5 34"
				stroke="currentColor"
				strokeWidth="3"
				strokeLinecap="round"
			/>
		</svg>
	)
})
