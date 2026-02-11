'use client'

import { useCountdown } from '@/hooks/useCountdown'
import styles from './NftCard.module.scss'

export default function CardTimer({ endsAt }: { endsAt: number }) {
	const countdown = useCountdown(endsAt)

	return (
		<div className={styles.timer}>
			<span>{countdown.formatted}</span>
		</div>
	)
}
