'use client'

import { CloseIcon, LogoIcon } from '@/components/icons'
import {
	getMobileNavLinkTransition,
	mobileMenuTransition,
	mobileMenuVariants,
	mobileNavLinkVariants
} from '@/constants/animations'
import { NAV_ITEMS } from '@/constants/navigation'
import { useBodyLock } from '@/hooks/useBodyLock'
import { useScrolled } from '@/hooks/useScrolled'
import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import styles from './Header.module.scss'

function DesktopNav() {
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
}

function BurgerButton({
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
}

function MobileMenu({ onClose }: { onClose: () => void }) {
	return (
		<motion.div
			className={styles.mobileMenu}
			variants={mobileMenuVariants}
			initial="hidden"
			animate="visible"
			exit="exit"
			transition={mobileMenuTransition}
		>
			<div className={styles.mobileMenuHeader}>
				<div className={styles.logo}>
					<LogoIcon className={styles.logoIcon} width={46} height={46} />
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
					<motion.a
						key={item}
						href={`#${item.toLowerCase()}`}
						className={styles.mobileNavLink}
						onClick={onClose}
						variants={mobileNavLinkVariants}
						initial="hidden"
						animate="visible"
						transition={getMobileNavLinkTransition(index)}
					>
						{item}
					</motion.a>
				))}
			</nav>
		</motion.div>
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
