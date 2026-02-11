import { EthereumIcon } from '@/components/icons'
import { memo } from 'react'
import styles from './NftCard.module.scss'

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

export default CardBid
