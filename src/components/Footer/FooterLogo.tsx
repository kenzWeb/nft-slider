import { LogoIcon } from '@/components/icons'
import { memo } from 'react'
import styles from './Footer.module.scss'

const FooterLogo = memo(function FooterLogo() {
	return (
		<div className={styles.logo}>
			<LogoIcon
				className={styles.logoIcon}
				width={65}
				height={65}
			/>
			<span className={styles.logoText}>DiveSea</span>
		</div>
	)
})

export default FooterLogo
