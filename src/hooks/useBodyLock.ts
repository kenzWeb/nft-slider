'use client'

import { useEffect } from 'react'

export function useBodyLock(locked: boolean) {
	useEffect(() => {
		document.body.style.overflow = locked ? 'hidden' : ''
		return () => {
			document.body.style.overflow = ''
		}
	}, [locked])
}
