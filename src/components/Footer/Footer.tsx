import Copyright from './Copyright'
import styles from './Footer.module.scss'
import FooterLogo from './FooterLogo'
import FooterNav from './FooterNav'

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
