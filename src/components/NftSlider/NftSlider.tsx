'use client'

import { ChevronLeftIcon, ChevronRightIcon } from '@/components/icons'
import NftCard from '@/components/NftCard/NftCard'
import { useNfts } from '@/hooks/useNfts'
import { useSlider } from '@/hooks/useSlider'
import * as m from 'motion/react-m'
import { memo } from 'react'
import styles from './NftSlider.module.scss'

const SliderLoader = memo(function SliderLoader() {
	return (
		<div className={styles.loader}>
			<div className={styles.spinner} />
		</div>
	)
})

const SliderError = memo(function SliderError({
	message
}: {
	message: string
}) {
	return <p className={styles.error}>{message}</p>
})

const SliderNavigator = memo(function SliderNavigator({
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
})

export default function NftSlider() {
	const { items, loading, error } = useNfts()
	const { tripleItems, trackMotionProps, handleNext, handlePrev } =
		useSlider(items)

	return (
		<section className={styles.section}>
			<h2 className={styles.title}>Weekly - Top NFT</h2>
			{loading && <SliderLoader />}
			{error && <SliderError message={error} />}
			{!loading && !error && items.length > 0 && (
				<>
					<div className={styles.sliderWrapper}>
						<m.div
							className={styles.sliderTrack}
							{...trackMotionProps}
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
						</m.div>
					</div>
					<SliderNavigator
						onPrev={handlePrev}
						onNext={handleNext}
					/>
				</>
			)}
		</section>
	)
}
