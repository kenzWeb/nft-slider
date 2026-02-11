import { memo } from 'react'
import styles from './Header.module.scss'

const BurgerButton = memo(function BurgerButton({
	open,
	onClick
}: {
	open: boolean
	onClick: () => void
}) {
	return (
		<button
			className={styles.burger}
			onClick={onClick}
			aria-label="Toggle menu"
		>
			<span className={`${styles.burgerLine} ${open ? styles.open : ''}`} />
			<span className={`${styles.burgerLine} ${open ? styles.open : ''}`} />
			<span className={`${styles.burgerLine} ${open ? styles.open : ''}`} />
		</button>
	)
})

export default BurgerButton
