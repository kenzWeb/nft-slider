const mobileMenuVariants = {
	hidden: { transform: 'translateY(-100%)' },
	visible: { transform: 'translateY(0%)' },
	exit: { transform: 'translateY(-100%)' }
}

const mobileMenuTransition = {
	duration: 0.4,
	ease: [0.4, 0, 0.2, 1] as [number, number, number, number]
}

const mobileNavLinkVariants = {
	hidden: { opacity: 0, transform: 'translateY(20px)' },
	visible: { opacity: 1, transform: 'translateY(0px)' }
}

const getMobileNavLinkTransition = (index: number) => ({
	delay: 0.1 + index * 0.05
})

export const sliderSpringTransition = {
	type: 'spring' as const,
	stiffness: 300,
	damping: 30
}

export const mobileMenuMotionProps = {
	variants: mobileMenuVariants,
	initial: 'hidden' as const,
	animate: 'visible' as const,
	exit: 'exit' as const,
	transition: mobileMenuTransition
}

export const getMobileNavLinkMotionProps = (index: number) => ({
	variants: mobileNavLinkVariants,
	initial: 'hidden' as const,
	animate: 'visible' as const,
	transition: getMobileNavLinkTransition(index)
})
