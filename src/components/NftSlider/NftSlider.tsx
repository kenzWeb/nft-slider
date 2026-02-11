'use client'

import NftCard from '@/components/NftCard/NftCard'
import { useNfts } from '@/hooks/useNfts'
import { useSlider } from '@/hooks/useSlider'
import * as m from 'motion/react-m'
import styles from './NftSlider.module.scss'
import SliderError from './SliderError'
import SliderLoader from './SliderLoader'
import SliderNavigator from './SliderNavigator'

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
