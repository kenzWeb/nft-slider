'use client'

import NftCard from '@/components/NftCard/NftCard'
import { fetchNfts } from '@/store/nftSlice'
import type { AppDispatch, RootState } from '@/store/store'
import type { NftState } from '@/types'
import { motion, PanInfo, useAnimation, useMotionValue } from 'framer-motion'
import { useCallback, useEffect, useRef, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import styles from './NftSlider.module.scss'

export default function NftSlider() {
	const dispatch = useDispatch<AppDispatch>()
	const { items, loading, error } = useSelector(
		(state: RootState) => state.nft as NftState
	)
	const [cardWidth, setCardWidth] = useState(281)
	const [gap, setGap] = useState(40)
	const [visibleCards, setVisibleCards] = useState(5)
	const containerRef = useRef<HTMLDivElement>(null)
	const x = useMotionValue(0)
	const controls = useAnimation()
	const [currentIndex, setCurrentIndex] = useState(0)
	const isDragging = useRef(false)

	useEffect(() => {
		dispatch(fetchNfts())
	}, [dispatch])

	useEffect(() => {
		const updateDimensions = () => {
			const w = window.innerWidth
			if (w <= 767) {
				setCardWidth(210)
				setGap(32)
				setVisibleCards(1)
			} else if (w <= 1024) {
				setCardWidth(210)
				setGap(32)
				setVisibleCards(4)
			} else if (w <= 1440) {
				setCardWidth(281)
				setGap(40)
				setVisibleCards(5)
			} else {
				setCardWidth(281)
				setGap(40)
				setVisibleCards(5)
			}
		}
		updateDimensions()
		window.addEventListener('resize', updateDimensions)
		return () => window.removeEventListener('resize', updateDimensions)
	}, [])

	const tripleItems = items.length > 0 ? [...items, ...items, ...items] : []
	const singleSetWidth = items.length * (cardWidth + gap)
	const startOffset = singleSetWidth

	const snapToIndex = useCallback(
		(index: number, animated = true) => {
			const targetX = -(startOffset + index * (cardWidth + gap))
			if (animated) {
				controls.start({
					x: targetX,
					transition: { type: 'spring', stiffness: 300, damping: 30 }
				})
			} else {
				controls.set({ x: targetX })
				x.set(targetX)
			}
		},
		[startOffset, cardWidth, gap, controls, x]
	)

	useEffect(() => {
		if (items.length > 0) {
			snapToIndex(0, false)
		}
	}, [items, snapToIndex])

	const handleNext = () => {
		const nextIndex = currentIndex + 1
		if (nextIndex >= items.length) {
			setCurrentIndex(0)
			const jumpX = -(startOffset + 0 * (cardWidth + gap))
			controls.set({ x: jumpX + (cardWidth + gap) })
			x.set(jumpX + (cardWidth + gap))
			requestAnimationFrame(() => {
				snapToIndex(0, true)
			})
		} else {
			setCurrentIndex(nextIndex)
			snapToIndex(nextIndex, true)
		}
	}

	const handlePrev = () => {
		const prevIndex = currentIndex - 1
		if (prevIndex < 0) {
			const lastIndex = items.length - 1
			setCurrentIndex(lastIndex)
			const jumpX = -(startOffset + lastIndex * (cardWidth + gap))
			controls.set({ x: jumpX - (cardWidth + gap) })
			x.set(jumpX - (cardWidth + gap))
			requestAnimationFrame(() => {
				snapToIndex(lastIndex, true)
			})
		} else {
			setCurrentIndex(prevIndex)
			snapToIndex(prevIndex, true)
		}
	}

	const handleDragStart = () => {
		isDragging.current = true
	}

	const handleDragEnd = (
		_: MouseEvent | TouchEvent | PointerEvent,
		info: PanInfo
	) => {
		isDragging.current = false
		const threshold = cardWidth / 3
		const velocity = info.velocity.x
		const offset = info.offset.x

		let newIndex = currentIndex

		if (offset < -threshold || velocity < -500) {
			newIndex = currentIndex + 1
		} else if (offset > threshold || velocity > 500) {
			newIndex = currentIndex - 1
		}

		if (newIndex < 0) {
			newIndex = items.length - 1
			setCurrentIndex(newIndex)
			const jumpX = -(startOffset + newIndex * (cardWidth + gap))
			controls.set({ x: jumpX - (offset > 0 ? cardWidth + gap : 0) })
			x.set(jumpX - (offset > 0 ? cardWidth + gap : 0))
			requestAnimationFrame(() => {
				snapToIndex(newIndex, true)
			})
			return
		}

		if (newIndex >= items.length) {
			newIndex = 0
			setCurrentIndex(newIndex)
			const jumpX = -(startOffset + newIndex * (cardWidth + gap))
			controls.set({ x: jumpX + (offset < 0 ? cardWidth + gap : 0) })
			x.set(jumpX + (offset < 0 ? cardWidth + gap : 0))
			requestAnimationFrame(() => {
				snapToIndex(newIndex, true)
			})
			return
		}

		setCurrentIndex(newIndex)
		snapToIndex(newIndex, true)
	}

	if (loading) {
		return (
			<section className={styles.section}>
				<h2 className={styles.title}>Weekly - Top NFT</h2>
				<div className={styles.loader}>
					<div className={styles.spinner} />
				</div>
			</section>
		)
	}

	if (error) {
		return (
			<section className={styles.section}>
				<h2 className={styles.title}>Weekly - Top NFT</h2>
				<p className={styles.error}>{error}</p>
			</section>
		)
	}

	return (
		<section className={styles.section}>
			<h2 className={styles.title}>Weekly - Top NFT</h2>
			<div
				className={styles.sliderWrapper}
				ref={containerRef}
			>
				<motion.div
					className={styles.sliderTrack}
					style={{ x }}
					animate={controls}
					drag="x"
					dragConstraints={{ left: -singleSetWidth * 3, right: 0 }}
					dragElastic={0.1}
					onDragStart={handleDragStart}
					onDragEnd={handleDragEnd}
				>
					{tripleItems.map((item, index) => (
						<NftCard
							key={`${item.id}-${index}`}
							name={item.name}
							image={item.image}
							currentBid={item.currentBid}
							endsAt={item.endsAt}
						/>
					))}
				</motion.div>
			</div>
			<div className={styles.navigator}>
				<button
					className={styles.navBtn}
					onClick={handlePrev}
					aria-label="Previous"
				>
					<svg
						width="24"
						height="24"
						viewBox="0 0 24 24"
						fill="none"
						xmlns="http://www.w3.org/2000/svg"
					>
						<path
							d="M15 6L9 12L15 18"
							stroke="currentColor"
							strokeWidth="2"
							strokeLinecap="round"
							strokeLinejoin="round"
						/>
					</svg>
				</button>
				<div className={styles.navDivider} />
				<button
					className={styles.navBtn}
					onClick={handleNext}
					aria-label="Next"
				>
					<svg
						width="24"
						height="24"
						viewBox="0 0 24 24"
						fill="none"
						xmlns="http://www.w3.org/2000/svg"
					>
						<path
							d="M9 6L15 12L9 18"
							stroke="currentColor"
							strokeWidth="2"
							strokeLinecap="round"
							strokeLinejoin="round"
						/>
					</svg>
				</button>
			</div>
		</section>
	)
}
