'use client'

import { LazyMotion } from 'motion/react'

const loadFeatures = () => import('@/lib/features').then(res => res.default)

export default function MotionProvider({
	children
}: {
	children: React.ReactNode
}) {
	return (
		<LazyMotion
			features={loadFeatures}
			strict
		>
			{children}
		</LazyMotion>
	)
}
