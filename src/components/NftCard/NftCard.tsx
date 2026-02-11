'use client'

import { EthereumIcon } from '@/components/icons'
import { useCountdown } from '@/hooks/useCountdown'
import Image from 'next/image'
import { memo } from 'react'
import styles from './NftCard.module.scss'

interface NftCardProps {
	name: string
	image: string
	currentBid: number
	endsAt: number
}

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

function CardTimer({ endsAt }: { endsAt: number }) {
	const countdown = useCountdown(endsAt)

	return (
		<div className={styles.timer}>
			<span>{countdown.formatted}</span>
		</div>
	)
}

const CardBid = memo(function CardBid({ value }: { value: number }) {
	return (
		<div className={styles.bid}>
			<span className={styles.bidLabel}>Current bid</span>
			<div className={styles.bidValue}>
				<EthereumIcon />
				<span>{value.toFixed(2)}</span>
			</div>
		</div>
	)
})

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
