import './styles/tailwind.css';

import Script from 'next/script';
import Image from 'next/image';

import { SITE_NAME, DESCRIPTION, KEYWORDS, BASE_URL } from '@/lib/constants';
import { mainFont } from '@/lib/fonts';

import Header from './components/header';
import Footer from './components/footer';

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
						__html: JSON.stringify([
							{
								'@context': 'https://schema.org',
								'@type': 'LegalService',
								'@id': `${BASE_URL}/#services`,
								name: SITE_NAME,
								alternateName: 'Адвокат Старостин',
								description: DESCRIPTION,
								url: BASE_URL,
								logo: `${BASE_URL}/advokat-starostin-og-square.png`,
								image: `${BASE_URL}/advokat-starostin-og-wide.png`,
								telephone: '+79277428975',
								email: 'advo.starostin@yandex.ru',
								slogan:
									'Помощь по гражданским и защита по уголовным делам в Москве',
								address: {
									'@type': 'PostalAddress',
									addressLocality: 'Москва',
									addressRegion: 'Москва',
									addressCountry: 'RU',
								},
								hasMap: 'https://yandex.ru/maps/-/CDUkZNXn',
								priceRange: '$$',
								currenciesAccepted: 'RUB',
								areaServed: [
									{
										'@type': 'City',
										name: 'Москва',
										'@id': 'https://www.wikidata.org/wiki/Q649',
									},
									{
										'@type': 'State',
										name: 'Московская область',
									},
								],
								serviceArea: {
									'@type': 'GeoCircle',
									geoMidpoint: {
										'@type': 'GeoCoordinates',
										latitude: 55.7558,
										longitude: 37.6173,
									},
									geoRadius: '100000',
								},
								contactPoint: {
									'@type': 'ContactPoint',
									telephone: '+79277428975',
									contactType: 'customer service',
									email: 'advo.starostin@yandex.ru',
									availableLanguage: {
										'@type': 'Language',
										name: 'Russian',
										alternateName: 'ru',
									},
									areaServed: 'RU',
								},
								sameAs: ['https://t.me/Fedor_Starostin'],
								knowsAbout: [
									'Уголовное право',
									'Гражданское право',
									'Семейное право',
									'Трудовое право',
									'Жилищное право',
									'Земельное право',
									'Наследственное право',
									'Корпоративное право',
								],
								hasOfferCatalog: {
									'@type': 'OfferCatalog',
									name: 'Юридические услуги адвоката',
									itemListElement: [
										{
											'@type': 'Offer',
											itemOffered: {
												'@type': 'Service',
												name: 'Защита по уголовным делам',
												description:
													'Защита на досудебной стадии и в суде по уголовным делам',
											},
										},
										{
											'@type': 'Offer',
											itemOffered: {
												'@type': 'Service',
												name: 'Семейные споры',
												description:
													'Расторжение брака, раздел имущества, алименты',
											},
										},
										{
											'@type': 'Offer',
											itemOffered: {
												'@type': 'Service',
												name: 'Жилищные споры',
												description:
													'Выселение, регистрация, сопровождение сделок',
											},
										},
										{
											'@type': 'Offer',
											itemOffered: {
												'@type': 'Service',
												name: 'Земельные споры',
												description: 'Границы, сервитуты, оформление прав',
											},
										},
										{
											'@type': 'Offer',
											itemOffered: {
												'@type': 'Service',
												name: 'Наследственные споры',
												description:
													'Принятие наследства, оспаривание завещаний',
											},
										},
										{
											'@type': 'Offer',
											itemOffered: {
												'@type': 'Service',
												name: 'Трудовые споры',
												description:
													'Невыплата зарплаты, незаконное увольнение, восстановление на работе',
											},
										},
										{
											'@type': 'Offer',
											itemOffered: {
												'@type': 'Service',
												name: 'Корпоративные споры',
												description: 'Доли, корпоративные конфликты, договоры',
											},
										},
									],
								},
							},
							{
								'@context': 'https://schema.org',
								'@type': 'Person',
								'@id': `${BASE_URL}/#about`,
								name: 'Старостин Фёдор Николаевич',
								givenName: 'Фёдор',
								familyName: 'Старостин',
								additionalName: 'Николаевич',
								jobTitle: 'Адвокат',
								description:
									'Адвокат с более чем 30-летним опытом практики в судах всех инстанций. Специализация: уголовные и гражданские дела.',
								url: BASE_URL,
								image: `${BASE_URL}/advokat-starostin-og-square.png`,
								telephone: '+79277428975',
								email: 'advo.starostin@yandex.ru',
								sameAs: [
									'https://t.me/Fedor_Starostin',
									'https://max.ru/u/f9LHodD0cOKsnImBYO8wG-aFthkOpG_2uutXYxlvPKagbxuY5sBX7KHQENA',
								],
								worksFor: {
									'@id': `${BASE_URL}/#services`,
								},
								hasOccupation: {
									'@type': 'Occupation',
									name: 'Адвокат',
									occupationLocation: {
										'@type': 'City',
										name: 'Москва',
									},
									skills:
										'Более 30 лет юридической практики в судах всех инстанций',
									experienceRequirements: '30+ лет практики',
								},
								knowsAbout: [
									'Уголовное право Российской Федерации',
									'Гражданское право Российской Федерации',
									'Судебная защита',
									'Апелляционное производство',
									'Кассационное производство',
								],
								hasCredential: {
									'@type': 'EducationalOccupationalCredential',
									credentialCategory: 'Адвокатское удостоверение',
									recognizedBy: {
										'@type': 'Organization',
										name: 'Адвокатская палата города Москвы',
										url: 'https://www.advokatymoscow.ru',
									},
									identifier: '77/16239',
								},
								memberOf: {
									'@type': 'Organization',
									name: 'Адвокатская палата города Москвы',
									url: 'https://www.advokatymoscow.ru',
								},
								address: {
									'@type': 'PostalAddress',
									addressLocality: 'Москва',
									addressCountry: 'RU',
								},
							},
							{
								'@context': 'https://schema.org',
								'@type': 'WebSite',
								'@id': `${BASE_URL}/#website`,
								url: BASE_URL,
								name: SITE_NAME,
								description: DESCRIPTION,
								publisher: {
									'@id': `${BASE_URL}/#about`,
								},
								inLanguage: 'ru-RU',
							},
							{
								'@context': 'https://schema.org',
								'@type': 'BreadcrumbList',
								itemListElement: [
									{
										'@type': 'ListItem',
										position: 1,
										name: 'Услуги',
										item: `${BASE_URL}/#services`,
									},
									{
										'@type': 'ListItem',
										position: 2,
										name: 'Доверие',
										item: `${BASE_URL}/#about`,
									},
									{
										'@type': 'ListItem',
										position: 3,
										name: 'Предложение',
										item: `${BASE_URL}/#offers`,
									},
									{
										'@type': 'ListItem',
										position: 4,
										name: 'Контакты',
										item: `${BASE_URL}/#contacts`,
									},
								],
							},
						]),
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
