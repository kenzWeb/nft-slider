'use client'

import { fetchNfts } from '@/store/nftSlice'
import type { NftState } from '@/types'
import { useEffect } from 'react'
import { useAppDispatch, useAppSelector } from './useRedux'

export function useNfts() {
	const dispatch = useAppDispatch()
	const { items, loading, error } = useAppSelector(
		state => state.nft as NftState
	)

	useEffect(() => {
		dispatch(fetchNfts())
	}, [dispatch])

	return { items, loading, error }
}
