import MotionProvider from '@/lib/MotionProvider'
import StoreProvider from '@/store/provider'
import type { Metadata } from 'next'
import './globals.scss'

export const metadata: Metadata = {
	title: 'DiveSea - NFT Marketplace',
	description: 'Discover, collect, and sell extraordinary NFTs'
}

export default function RootLayout({
	children
}: Readonly<{
	children: React.ReactNode
}>) {
	return (
		<html lang="en">
			<body>
				<StoreProvider>
					<MotionProvider>{children}</MotionProvider>
				</StoreProvider>
			</body>
		</html>
	)
}
