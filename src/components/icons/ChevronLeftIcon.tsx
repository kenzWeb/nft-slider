import { memo } from 'react'

interface ChevronLeftIconProps {
	className?: string
	width?: number
	height?: number
}

export default memo(function ChevronLeftIcon({
	className,
	width = 24,
	height = 24
}: ChevronLeftIconProps) {
	return (
		<svg
			width={width}
			height={height}
			viewBox="0 0 24 24"
			fill="none"
			xmlns="http://www.w3.org/2000/svg"
			className={className}
		>
			<path
				d="M15 6L9 12L15 18"
				stroke="currentColor"
				strokeWidth="2"
				strokeLinecap="round"
				strokeLinejoin="round"
			/>
		</svg>
	)
})
