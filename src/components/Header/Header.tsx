'use client'

import { LogoIcon } from '@/components/icons'
import { useBodyLock } from '@/hooks/useBodyLock'
import { useScrolled } from '@/hooks/useScrolled'
import { AnimatePresence } from 'motion/react'
import { useState } from 'react'
import BurgerButton from './BurgerButton'
import DesktopNav from './DesktopNav'
import styles from './Header.module.scss'
import MobileMenu from './MobileMenu'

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
