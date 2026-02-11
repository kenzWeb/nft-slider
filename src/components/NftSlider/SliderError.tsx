import { memo } from 'react'
import styles from './NftSlider.module.scss'

const SliderError = memo(function SliderError({
	message
}: {
	message: string
}) {
	return <p className={styles.error}>{message}</p>
})

export default SliderError
