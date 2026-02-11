export interface NftItem {
	id: string
	name: string
	image: string
	currentBid: number
	endsAt: number
}

export interface NftApiItem {
	id: string
	contract_address: string
	name: string
	asset_platform_id: string
	symbol: string
}

export interface NftState {
	items: NftItem[]
	loading: boolean
	error: string | null
}
