import { FOOTER_LINKS } from '@/constants/navigation'
import { memo } from 'react'
import styles from './Footer.module.scss'

const FooterNav = memo(function FooterNav() {
	return (
		<nav className={styles.nav}>
			{FOOTER_LINKS.map(link => (
				<a
					key={link}
					href="#"
					className={styles.navLink}
				>
					{link}
				</a>
			))}
		</nav>
	)
})

export default FooterNav
