import { NAV_ITEMS } from '@/constants/navigation'
import { memo } from 'react'
import styles from './Header.module.scss'

const DesktopNav = memo(function DesktopNav() {
	return (
		<nav className={styles.nav}>
			{NAV_ITEMS.map(item => (
				<a
					key={item}
					href={`#${item.toLowerCase()}`}
					className={styles.navLink}
				>
					{item}
				</a>
			))}
		</nav>
	)
})

export default DesktopNav
