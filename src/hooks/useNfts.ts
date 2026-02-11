'use client'

import { fetchNfts, selectNft } from '@/store/nftSlice'
import { useEffect } from 'react'
import { useAppDispatch, useAppSelector } from './useRedux'

export function useNfts() {
	const dispatch = useAppDispatch()
	const { items, loading, error } = useAppSelector(selectNft)

	useEffect(() => {
		if (items.length === 0 && !loading && !error) {
			dispatch(fetchNfts())
		}
	}, [dispatch, items.length, loading, error])

	return { items, loading, error }
}
