import type { NftApiItem, NftItem, NftState } from '@/types'
import { createAsyncThunk, createSelector, createSlice } from '@reduxjs/toolkit'
import type { RootState } from './store'

const NFT_IMAGES = [
	'/images/nft-1.png',
	'/images/nft-2.png',
	'/images/nft-3.png',
	'/images/nft-4.png',
	'/images/nft-5.png'
]

function generateRandomBid(): number {
	return parseFloat((Math.random() * 5 + 0.5).toFixed(2))
}

function generateRandomEndTime(): number {
	const hours = Math.floor(Math.random() * 24) + 1
	const minutes = Math.floor(Math.random() * 60)
	const seconds = Math.floor(Math.random() * 60)
	return Date.now() + (hours * 3600 + minutes * 60 + seconds) * 1000
}

function getRandomImage(): string {
	return NFT_IMAGES[Math.floor(Math.random() * NFT_IMAGES.length)]
}

export const fetchNfts = createAsyncThunk<
	NftItem[],
	void,
	{ state: RootState }
>('nft/fetchNfts', async () => {
	const response = await fetch('https://api.coingecko.com/api/v3/nfts/list')

	if (!response.ok) {
		throw new Error('Failed to fetch NFTs')
	}

	const data: NftApiItem[] = await response.json()

	return data.slice(0, 20).map(item => ({
		id: item.id,
		name: item.name,
		image: getRandomImage(),
		currentBid: generateRandomBid(),
		endsAt: generateRandomEndTime()
	}))
})

const initialState: NftState = {
	items: [],
	loading: false,
	error: null
}

const nftSlice = createSlice({
	name: 'nft',
	initialState,
	reducers: {},
	extraReducers: builder => {
		builder
			.addCase(fetchNfts.pending, state => {
				state.loading = true
				state.error = null
			})
			.addCase(fetchNfts.fulfilled, (state, action) => {
				state.loading = false
				state.items = action.payload
			})
			.addCase(fetchNfts.rejected, (state, action) => {
				state.loading = false
				state.error = action.error.message || 'Something went wrong'
			})
	}
})

const selectNftState = (state: RootState) => state.nft

export const selectNft = createSelector(selectNftState, nft => ({
	items: nft.items,
	loading: nft.loading,
	error: nft.error
}))

export default nftSlice.reducer
