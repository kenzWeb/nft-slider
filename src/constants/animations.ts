export const mobileMenuVariants = {
	hidden: { y: '-100%' },
	visible: { y: 0 },
	exit: { y: '-100%' }
}

export const mobileMenuTransition = {
	duration: 0.4,
	ease: [0.4, 0, 0.2, 1] as [number, number, number, number]
}

export const mobileNavLinkVariants = {
	hidden: { opacity: 0, y: 20 },
	visible: { opacity: 1, y: 0 }
}

export const getMobileNavLinkTransition = (index: number) => ({
	delay: 0.1 + index * 0.05
})

export const sliderSpringTransition = {
	type: 'spring' as const,
	stiffness: 300,
	damping: 30
}
