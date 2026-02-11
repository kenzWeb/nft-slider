import Image from 'next/image'
import { memo } from 'react'
import styles from './NftCard.module.scss'

const CardImage = memo(function CardImage({
	image,
	name
}: {
	image: string
	name: string
}) {
	return (
		<Image
			src={image}
			alt={name}
			fill
			sizes="253px"
			className={styles.image}
		/>
	)
})

export default CardImage
