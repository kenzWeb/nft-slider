'use client'

import { sliderSpringTransition } from '@/constants/animations'
import {
	DRAG_ELASTIC,
	getBreakpointConfig,
	VELOCITY_THRESHOLD
} from '@/constants/slider'
import type { NftItem } from '@/types'
import { type PanInfo, useAnimation, useMotionValue } from 'framer-motion'
import { useCallback, useEffect, useRef, useState } from 'react'

interface SliderDimensions {
	cardWidth: number
	gap: number
	visibleCards: number
}

export function useSlider(items: NftItem[]) {
	const [dimensions, setDimensions] = useState<SliderDimensions>({
		cardWidth: 281,
		gap: 40,
		visibleCards: 5
	})
	const [currentIndex, setCurrentIndex] = useState(0)
	const isDragging = useRef(false)
	const x = useMotionValue(0)
	const controls = useAnimation()

	const { cardWidth, gap } = dimensions
	const step = cardWidth + gap
	const singleSetWidth = items.length * step
	const startOffset = singleSetWidth
	const tripleItems = items.length > 0 ? [...items, ...items, ...items] : []

	useEffect(() => {
		const update = () => {
			const config = getBreakpointConfig(window.innerWidth)
			setDimensions({
				cardWidth: config.cardWidth,
				gap: config.gap,
				visibleCards: config.visibleCards
			})
		}
		update()
		window.addEventListener('resize', update)
		return () => window.removeEventListener('resize', update)
	}, [])

	const snapToIndex = useCallback(
		(index: number, animated = true) => {
			const targetX = -(startOffset + index * step)
			if (animated) {
				controls.start({ x: targetX, transition: sliderSpringTransition })
			} else {
				controls.set({ x: targetX })
				x.set(targetX)
			}
		},
		[startOffset, step, controls, x]
	)

	useEffect(() => {
		if (items.length > 0) {
			snapToIndex(0, false)
		}
	}, [items, snapToIndex])

	const jumpAndSnap = useCallback(
		(index: number, offsetDirection: number) => {
			const jumpX = -(startOffset + index * step)
			const shift = offsetDirection * step
			controls.set({ x: jumpX + shift })
			x.set(jumpX + shift)
			requestAnimationFrame(() => snapToIndex(index, true))
		},
		[startOffset, step, controls, x, snapToIndex]
	)

	const handleNext = useCallback(() => {
		const nextIndex = currentIndex + 1
		if (nextIndex >= items.length) {
			setCurrentIndex(0)
			jumpAndSnap(0, 1)
		} else {
			setCurrentIndex(nextIndex)
			snapToIndex(nextIndex, true)
		}
	}, [currentIndex, items.length, jumpAndSnap, snapToIndex])

	const handlePrev = useCallback(() => {
		const prevIndex = currentIndex - 1
		if (prevIndex < 0) {
			const lastIndex = items.length - 1
			setCurrentIndex(lastIndex)
			jumpAndSnap(lastIndex, -1)
		} else {
			setCurrentIndex(prevIndex)
			snapToIndex(prevIndex, true)
		}
	}, [currentIndex, items.length, jumpAndSnap, snapToIndex])

	const handleDragStart = useCallback(() => {
		isDragging.current = true
	}, [])

	const handleDragEnd = useCallback(
		(_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
			isDragging.current = false
			const threshold = cardWidth / 3
			const { velocity, offset } = info
			let newIndex = currentIndex

			if (offset.x < -threshold || velocity.x < -VELOCITY_THRESHOLD) {
				newIndex = currentIndex + 1
			} else if (offset.x > threshold || velocity.x > VELOCITY_THRESHOLD) {
				newIndex = currentIndex - 1
			}

			if (newIndex < 0) {
				newIndex = items.length - 1
				setCurrentIndex(newIndex)
				const jumpX = -(startOffset + newIndex * step)
				const shift = offset.x > 0 ? -step : 0
				controls.set({ x: jumpX + shift })
				x.set(jumpX + shift)
				requestAnimationFrame(() => snapToIndex(newIndex, true))
				return
			}

			if (newIndex >= items.length) {
				newIndex = 0
				setCurrentIndex(newIndex)
				const jumpX = -(startOffset + newIndex * step)
				const shift = offset.x < 0 ? step : 0
				controls.set({ x: jumpX + shift })
				x.set(jumpX + shift)
				requestAnimationFrame(() => snapToIndex(newIndex, true))
				return
			}

			setCurrentIndex(newIndex)
			snapToIndex(newIndex, true)
		},
		[
			currentIndex,
			cardWidth,
			items.length,
			startOffset,
			step,
			controls,
			x,
			snapToIndex
		]
	)

	const trackMotionProps = {
		style: { x },
		animate: controls,
		drag: 'x' as const,
		dragConstraints: { left: -singleSetWidth * 3, right: 0 },
		dragElastic: DRAG_ELASTIC,
		onDragStart: handleDragStart,
		onDragEnd: handleDragEnd
	}

	return {
		tripleItems,
		trackMotionProps,
		handleNext,
		handlePrev
	}
}
