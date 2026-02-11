import Footer from '@/components/Footer/Footer'
import Header from '@/components/Header/Header'
import NftSlider from '@/components/NftSlider/NftSlider'
import styles from './page.module.scss'

export default function Home() {
	return (
		<div className={styles.page}>
			<div className={styles.scaleWrapper}>
				<Header />
				<main>
					<NftSlider />
				</main>
				<Footer />
			</div>
		</div>
	)
}
