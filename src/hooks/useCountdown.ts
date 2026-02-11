'use client'

import { useEffect, useMemo, useState } from 'react'

interface CountdownResult {
	hours: string
	minutes: string
	seconds: string
	formatted: string
}

export function useCountdown(targetTimestamp: number): CountdownResult {
	const [timeLeft, setTimeLeft] = useState(targetTimestamp - Date.now())

	useEffect(() => {
		const interval = setInterval(() => {
			const remaining = targetTimestamp - Date.now()
			setTimeLeft(remaining > 0 ? remaining : 0)
		}, 1000)

		return () => clearInterval(interval)
	}, [targetTimestamp])

	return useMemo(() => {
		const totalSeconds = Math.max(0, Math.floor(timeLeft / 1000))
		const h = String(Math.floor(totalSeconds / 3600)).padStart(2, '0')
		const m = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, '0')
		const s = String(totalSeconds % 60).padStart(2, '0')
		return { hours: h, minutes: m, seconds: s, formatted: `${h}h ${m}m ${s}s` }
	}, [timeLeft])
}
