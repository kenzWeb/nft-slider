export interface SliderBreakpoint {
	maxWidth: number
	cardWidth: number
	gap: number
	visibleCards: number
}

export const SLIDER_BREAKPOINTS: SliderBreakpoint[] = [
	{ maxWidth: 767, cardWidth: 210, gap: 32, visibleCards: 1 },
	{ maxWidth: 1024, cardWidth: 210, gap: 32, visibleCards: 4 },
	{ maxWidth: 1440, cardWidth: 281, gap: 40, visibleCards: 5 },
	{ maxWidth: Infinity, cardWidth: 281, gap: 40, visibleCards: 5 }
]

export const DRAG_ELASTIC = 0.1

export const VELOCITY_THRESHOLD = 500

export const getBreakpointConfig = (width: number) => {
	for (const bp of SLIDER_BREAKPOINTS) {
		if (width <= bp.maxWidth) {
			return bp
		}
	}
	return SLIDER_BREAKPOINTS[SLIDER_BREAKPOINTS.length - 1]
}
