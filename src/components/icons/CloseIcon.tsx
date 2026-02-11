import { memo } from 'react'

interface CloseIconProps {
	className?: string
	width?: number
	height?: number
}

export default memo(function CloseIcon({
	className,
	width = 24,
	height = 24
}: CloseIconProps) {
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
				d="M18 6L6 18M6 6L18 18"
				stroke="currentColor"
				strokeWidth="2"
				strokeLinecap="round"
				strokeLinejoin="round"
			/>
		</svg>
	)
})
