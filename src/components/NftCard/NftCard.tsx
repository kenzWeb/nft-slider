'use client'

import { memo } from 'react'
import CardBid from './CardBid'
import CardImage from './CardImage'
import CardTimer from './CardTimer'
import styles from './NftCard.module.scss'

interface NftCardProps {
	name: string
	image: string
	currentBid: number
	endsAt: number
}

const NftCard = memo(function NftCard({
	name,
	image,
	currentBid,
	endsAt
}: NftCardProps) {
	return (
		<div className={styles.card}>
			<div className={styles.imageWrapper}>
				<CardImage
					image={image}
					name={name}
				/>
				<CardTimer endsAt={endsAt} />
			</div>
			<div className={styles.info}>
				<h3 className={styles.name}>{name}</h3>
				<div className={styles.bottom}>
					<CardBid value={currentBid} />
					<button className={styles.bidBtn}>PLACE BID</button>
				</div>
			</div>
		</div>
	)
})

export default NftCard
