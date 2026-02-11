import { ChevronLeftIcon, ChevronRightIcon } from '@/components/icons'
import { memo } from 'react'
import styles from './NftSlider.module.scss'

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

export default SliderNavigator
