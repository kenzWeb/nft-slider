'use client'

import { ChevronLeftIcon, ChevronRightIcon } from '@/components/icons'
import NftCard from '@/components/NftCard/NftCard'
import { useSlider } from '@/hooks/useSlider'
import { fetchNfts } from '@/store/nftSlice'
import type { AppDispatch, RootState } from '@/store/store'
import type { NftState } from '@/types'
import { motion } from 'framer-motion'
import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import styles from './NftSlider.module.scss'

function SliderLoader() {
	return (
		<div className={styles.loader}>
			<div className={styles.spinner} />
		</div>
	)
}

function SliderError({ message }: { message: string }) {
	return <p className={styles.error}>{message}</p>
}

function SliderNavigator({
	onPrev,
	onNext
}: {
	onPrev: () => void
	onNext: () => void
}) {
	return (
		<div className={styles.navigator}>
			<button
				className={styles.navBtn}
				onClick={onPrev}
				aria-label="Previous"
			>
				<ChevronLeftIcon />
			</button>
			<div className={styles.navDivider} />
			<button
				className={styles.navBtn}
				onClick={onNext}
				aria-label="Next"
			>
				<ChevronRightIcon />
			</button>
		</div>
	)
}

export default function NftSlider() {
	const dispatch = useDispatch<AppDispatch>()
	const { items, loading, error } = useSelector(
		(state: RootState) => state.nft as NftState
	)

	const {
		tripleItems,
		x,
		controls,
		dragConstraints,
		dragElastic,
		handleNext,
		handlePrev,
		handleDragStart,
		handleDragEnd
	} = useSlider(items)

	useEffect(() => {
		dispatch(fetchNfts())
	}, [dispatch])

	const renderContent = () => {
		if (loading) return <SliderLoader />
		if (error) return <SliderError message={error} />

		return (
			<>
				<div className={styles.sliderWrapper}>
					<motion.div
						className={styles.sliderTrack}
						style={{ x }}
						animate={controls}
						drag="x"
						dragConstraints={dragConstraints}
						dragElastic={dragElastic}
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
				<SliderNavigator onPrev={handlePrev} onNext={handleNext} />
			</>
		)
	}

	return (
		<section className={styles.section}>
			<h2 className={styles.title}>Weekly - Top NFT</h2>
			{renderContent()}
		</section>
	)
}
