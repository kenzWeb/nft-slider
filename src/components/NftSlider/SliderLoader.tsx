import { memo } from 'react'
import styles from './NftSlider.module.scss'

const SliderLoader = memo(function SliderLoader() {
	return (
		<div className={styles.loader}>
			<div className={styles.spinner} />
		</div>
	)
})

export default SliderLoader
