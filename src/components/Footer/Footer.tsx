import styles from './Footer.module.scss'

const FOOTER_LINKS = [
	'Privacy Policy',
	'Term & Conditions',
	'About Us',
	'Contact'
]

export default function Footer() {
	return (
		<footer className={styles.footer}>
			<div className={styles.container}>
				<div className={styles.upper}>
					<div className={styles.logo}>
						<svg
							width="65"
							height="65"
							viewBox="0 0 53 53"
							fill="none"
							xmlns="http://www.w3.org/2000/svg"
							className={styles.logoIcon}
						>
							<path
								d="M6.5 18C6.5 18 13.5 23 26.5 23C39.5 23 46.5 18 46.5 18"
								stroke="currentColor"
								strokeWidth="3"
								strokeLinecap="round"
							/>
							<path
								d="M6.5 26C6.5 26 13.5 31 26.5 31C39.5 31 46.5 26 46.5 26"
								stroke="currentColor"
								strokeWidth="3"
								strokeLinecap="round"
							/>
							<path
								d="M6.5 34C6.5 34 13.5 39 26.5 39C39.5 39 46.5 34 46.5 34"
								stroke="currentColor"
								strokeWidth="3"
								strokeLinecap="round"
							/>
						</svg>
						<span className={styles.logoText}>DiveSea</span>
					</div>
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
				</div>
				<div className={styles.divider} />
				<div className={styles.lower}>
					<p className={styles.copyright}>
						<span className={styles.copyrightDesktop}>© 2023</span>
						<span className={styles.copyrightMobile}>
							© 2023 DiveSea All Rights Reserved.
						</span>
					</p>
				</div>
			</div>
		</footer>
	)
}
