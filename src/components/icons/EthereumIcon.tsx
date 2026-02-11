import { memo } from 'react'

interface EthereumIconProps {
	className?: string
	width?: number
	height?: number
}

export default memo(function EthereumIcon({
	className,
	width = 22,
	height = 22
}: EthereumIconProps) {
	return (
		<svg
			width={width}
			height={height}
			viewBox="0 0 22 22"
			fill="none"
			xmlns="http://www.w3.org/2000/svg"
			className={className}
		>
			<path
				d="M11 2L4 11L11 14.5L18 11L11 2Z"
				fill="#627EEA"
			/>
			<path
				d="M11 14.5L4 11L11 20L18 11L11 14.5Z"
				fill="#627EEA"
				fillOpacity="0.8"
			/>
			<path
				d="M11 2L4 11L11 9L18 11L11 2Z"
				fill="#627EEA"
				fillOpacity="0.6"
			/>
		</svg>
	)
})
