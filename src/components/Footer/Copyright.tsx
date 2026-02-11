import { memo } from 'react'
import styles from './Footer.module.scss'

const Copyright = memo(function Copyright() {
	return (
		<p className={styles.copyright}>
			<span className={styles.copyrightDesktop}>© 2023</span>
			<span className={styles.copyrightMobile}>
				© 2023 DiveSea All Rights Reserved.
			</span>
		</p>
	)
})

export default Copyright
