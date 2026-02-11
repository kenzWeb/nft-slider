import { LogoIcon } from '@/components/icons'
import { FOOTER_LINKS } from '@/constants/navigation'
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

const Copyright = memo(function Copyright() {
	return (
		<p className={styles.copyright}>
			<span className={styles.copyrightDesktop}>© 2023</span>
			<span className={styles.copyrightMobile}>
				© 2023 DiveSea All Rights Reserved.
			</span>
		</p>
	)
})

export default function Footer() {
	return (
		<footer className={styles.footer}>
			<div className={styles.container}>
				<div className={styles.upper}>
					<FooterLogo />
					<FooterNav />
				</div>
				<div className={styles.divider} />
				<div className={styles.lower}>
					<Copyright />
				</div>
			</div>
		</footer>
	)
}
