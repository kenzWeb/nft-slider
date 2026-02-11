import { CloseIcon, LogoIcon } from '@/components/icons'
import {
	getMobileNavLinkMotionProps,
	mobileMenuMotionProps
} from '@/constants/animations'
import { NAV_ITEMS } from '@/constants/navigation'
import * as m from 'motion/react-m'
import styles from './Header.module.scss'

export default function MobileMenu({ onClose }: { onClose: () => void }) {
	return (
		<m.div
			className={styles.mobileMenu}
			{...mobileMenuMotionProps}
		>
			<div className={styles.mobileMenuHeader}>
				<div className={styles.logo}>
					<LogoIcon
						className={styles.logoIcon}
						width={46}
						height={46}
					/>
					<span className={styles.logoText}>DiveSea</span>
				</div>
				<button
					className={styles.closeBtn}
					onClick={onClose}
					aria-label="Close menu"
				>
					<CloseIcon />
				</button>
			</div>
			<div className={styles.mobileMenuDivider} />
			<nav className={styles.mobileNav}>
				{NAV_ITEMS.map((item, index) => (
					<m.a
						key={item}
						href={`#${item.toLowerCase()}`}
						className={styles.mobileNavLink}
						onClick={onClose}
						{...getMobileNavLinkMotionProps(index)}
					>
						{item}
					</m.a>
				))}
			</nav>
		</m.div>
	)
}
