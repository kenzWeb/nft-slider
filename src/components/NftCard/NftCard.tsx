'use client'

import { useCountdown } from '@/hooks/useCountdown'
import Image from 'next/image'
import styles from './NftCard.module.scss'

interface NftCardProps {
	name: string
	image: string
	currentBid: number
	endsAt: number
}

export default function NftCard({
	name,
	image,
	currentBid,
	endsAt
}: NftCardProps) {
	const countdown = useCountdown(endsAt)

	return (
		<div className={styles.card}>
			<div className={styles.imageWrapper}>
				<Image
					src={image}
					alt={name}
					fill
					sizes="253px"
					className={styles.image}
				/>
				<div className={styles.timer}>
					<span>{countdown.formatted}</span>
				</div>
			</div>
			<div className={styles.info}>
				<h3 className={styles.name}>{name}</h3>
				<div className={styles.bottom}>
					<div className={styles.bid}>
						<span className={styles.bidLabel}>Current bid</span>
						<div className={styles.bidValue}>
							<svg
								width="22"
								height="22"
								viewBox="0 0 22 22"
								fill="none"
								xmlns="http://www.w3.org/2000/svg"
							>
								<path
									d="M11 2L4 11L11 14.5L18 11L11 2Z"
									fill="#627EEA"
								/>
								<path
									d="M11 14.5L4 11L11 20L18 11L11 14.5Z"
									fill="#627EEA"
									fillOpacity="0.8"
								/>
								<path
									d="M11 2L4 11L11 9L18 11L11 2Z"
									fill="#627EEA"
									fillOpacity="0.6"
								/>
							</svg>
							<span>{currentBid.toFixed(2)}</span>
						</div>
					</div>
					<button className={styles.bidBtn}>PLACE BID</button>
				</div>
			</div>
		</div>
	)
}
