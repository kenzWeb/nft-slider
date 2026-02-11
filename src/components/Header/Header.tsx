'use client'

import { CloseIcon, LogoIcon } from '@/components/icons'
import {
	getMobileNavLinkMotionProps,
	mobileMenuMotionProps
} from '@/constants/animations'
import { NAV_ITEMS } from '@/constants/navigation'
import { useBodyLock } from '@/hooks/useBodyLock'
import { useScrolled } from '@/hooks/useScrolled'
import { AnimatePresence } from 'motion/react'
import * as m from 'motion/react-m'
import { memo, useState } from 'react'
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

function MobileMenu({ onClose }: { onClose: () => void }) {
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

export default function Header() {
	const scrolled = useScrolled()
	const [menuOpen, setMenuOpen] = useState(false)

	useBodyLock(menuOpen)

	return (
		<header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
			<div className={styles.container}>
				<div className={styles.logo}>
					<LogoIcon className={styles.logoIcon} />
				</div>
				<DesktopNav />
				<BurgerButton
					open={menuOpen}
					onClick={() => setMenuOpen(!menuOpen)}
				/>
			</div>
			<AnimatePresence>
				{menuOpen && <MobileMenu onClose={() => setMenuOpen(false)} />}
			</AnimatePresence>
		</header>
	)
}
