import { memo } from 'react'

interface ChevronRightIconProps {
	className?: string
	width?: number
	height?: number
}

export default memo(function ChevronRightIcon({
	className,
	width = 24,
	height = 24
}: ChevronRightIconProps) {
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
				d="M9 6L15 12L9 18"
				stroke="currentColor"
				strokeWidth="2"
				strokeLinecap="round"
				strokeLinejoin="round"
			/>
		</svg>
	)
})
