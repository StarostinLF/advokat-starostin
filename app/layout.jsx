import './styles/tailwind.css';

import Image from 'next/image';
import Script from 'next/script';

import { BASE_URL, DESCRIPTION, KEYWORDS, SITE_NAME } from '@/lib/constants';
import { mainFont } from '@/lib/fonts';
import { structuredData } from '@/lib/structured-data';

import Footer from './components/footer';
import Header from './components/header';

export const metadata = {
	title: SITE_NAME,
	description: DESCRIPTION,
	applicationName: SITE_NAME,
	referrer: 'origin-when-cross-origin',
	keywords: KEYWORDS,
	category: 'Адвокатские услуги в Москве',
	formatDetection: {
		email: true,
		address: true,
		telephone: true,
	},
	metadataBase: new URL(BASE_URL),
	openGraph: {
		title: SITE_NAME,
		description: DESCRIPTION,
		url: BASE_URL,
		siteName: SITE_NAME,
		images: [
			{
				url: '/advokat-starostin-og-wide.png',
				width: 1200,
				height: 630,
				alt: SITE_NAME,
			},
			{
				url: '/advokat-starostin-og-square.png',
				width: 1080,
				height: 1080,
				alt: SITE_NAME,
			},
		],
		locale: 'ru_RU',
		type: 'website',
	},
	twitter: {
		card: 'summary_large_image',
		title: SITE_NAME,
		description: DESCRIPTION,
		images: '/advokat-starostin-x.png',
	},
	robots: {
		index: true,
		follow: true,
		nocache: true,
		googleBot: {
			index: true,
			follow: true,
			noimageindex: true,
			'max-video-preview': -1,
			'max-image-preview': 'none',
			'max-snippet': -1,
		},
	},
	manifest: `${BASE_URL}/manifest.webmanifest`,
	verification: {
		yandex: 'cd41e62efff90716',
		google: 'Vsgq0JcVgi16UDzteULjLJcJb8oqjCB-6ZHF7zlDvkg',
	},
	alternates: {
		canonical: BASE_URL,
		languages: {
			'ru-RU': BASE_URL,
		},
	},
};

export default function RootLayout({ children }) {
	return (
		<html className={'scroll-smooth'} lang={'ru'}>
			<body
				className={`${mainFont.className} h-full min-h-dvh text-sm text-black antialiased sm:text-base`}
			>
				<Script
					dangerouslySetInnerHTML={{
						__html: JSON.stringify(structuredData),
					}}
					id={'structured-data'}
					type={'application/ld+json'}
				/>

				<Script
					dangerouslySetInnerHTML={{
						__html: `
							(function(m,e,t,r,i,k,a){
							m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
							m[i].l=1*new Date();
							for (var j = 0; j < document.scripts.length; j++) {
								if (document.scripts[j].src === r) { return; }
							}
							k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)
							})(window, document, 'script', 'https://mc.yandex.ru/metrika/tag.js', 'ym');

							ym(106279834, 'init', {
							clickmap: true,
							trackLinks: true,
							accurateTrackBounce: true,
							webvisor: true
							});
						`,
					}}
					id={'yandex-metrika'}
					strategy={'afterInteractive'}
				/>

				<noscript>
					<div>
						<Image
							alt={''}
							height={1}
							src={'https://mc.yandex.ru/watch/106279834'}
							style={{ position: 'absolute', left: '-9999px' }}
							width={1}
							unoptimized
						/>
					</div>
				</noscript>
				<Header />
				{children}
				<Footer />
			</body>
		</html>
	);
}
