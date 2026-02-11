'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import styles from './Header.module.scss'

const NAV_ITEMS = ['Discover', 'Creators', 'Sell', 'Stats']

export default function Header() {
	const [scrolled, setScrolled] = useState(false)
	const [menuOpen, setMenuOpen] = useState(false)

	useEffect(() => {
		const handleScroll = () => {
			setScrolled(window.scrollY > 10)
		}
		window.addEventListener('scroll', handleScroll)
		return () => window.removeEventListener('scroll', handleScroll)
	}, [])

	useEffect(() => {
		if (menuOpen) {
			document.body.style.overflow = 'hidden'
		} else {
			document.body.style.overflow = ''
		}
		return () => {
			document.body.style.overflow = ''
		}
	}, [menuOpen])

	return (
		<header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
			<div className={styles.container}>
				<div className={styles.logo}>
					<svg
						width="53"
						height="53"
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
				</div>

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

				<button
					className={styles.burger}
					onClick={() => setMenuOpen(!menuOpen)}
					aria-label="Toggle menu"
				>
					<span
						className={`${styles.burgerLine} ${menuOpen ? styles.open : ''}`}
					/>
					<span
						className={`${styles.burgerLine} ${menuOpen ? styles.open : ''}`}
					/>
					<span
						className={`${styles.burgerLine} ${menuOpen ? styles.open : ''}`}
					/>
				</button>
			</div>

			<AnimatePresence>
				{menuOpen && (
					<motion.div
						className={styles.mobileMenu}
						initial={{ y: '-100%' }}
						animate={{ y: 0 }}
						exit={{ y: '-100%' }}
						transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
					>
						<div className={styles.mobileMenuHeader}>
							<div className={styles.logo}>
								<svg
									width="46"
									height="46"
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
							<button
								className={styles.closeBtn}
								onClick={() => setMenuOpen(false)}
								aria-label="Close menu"
							>
								<svg
									width="24"
									height="24"
									viewBox="0 0 24 24"
									fill="none"
									xmlns="http://www.w3.org/2000/svg"
								>
									<path
										d="M18 6L6 18M6 6L18 18"
										stroke="currentColor"
										strokeWidth="2"
										strokeLinecap="round"
										strokeLinejoin="round"
									/>
								</svg>
							</button>
						</div>
						<div className={styles.mobileMenuDivider} />
						<nav className={styles.mobileNav}>
							{NAV_ITEMS.map((item, index) => (
								<motion.a
									key={item}
									href={`#${item.toLowerCase()}`}
									className={styles.mobileNavLink}
									onClick={() => setMenuOpen(false)}
									initial={{ opacity: 0, y: 20 }}
									animate={{ opacity: 1, y: 0 }}
									transition={{ delay: 0.1 + index * 0.05 }}
								>
									{item}
								</motion.a>
							))}
						</nav>
					</motion.div>
				)}
			</AnimatePresence>
		</header>
	)
}
