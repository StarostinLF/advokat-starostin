'use client';

import { motion } from 'motion/react';

import Image from 'next/image';
import Link from 'next/link';

export default function HeroSection() {
	return (
		<section
			className={
				'relative bg-[url(/images/court.webp)] bg-cover bg-center bg-no-repeat'
			}
		>
			<div className={'absolute inset-0 bg-black/10 backdrop-blur-sm'} />
			<div
				className={
					'relative container mx-auto flex max-w-6xl flex-col items-center gap-2 overflow-hidden px-4 pt-5 md:flex-row md:items-center md:gap-10 md:pt-0'
				}
			>
				<motion.article
					className={
						'self-center bg-white p-4 text-center shadow-md shadow-neutral-600 sm:p-6 md:text-left'
					}
					initial={{ opacity: 0, x: -40 }}
					transition={{ duration: 0.5, ease: 'easeOut' }}
					viewport={{ once: true, amount: 0.2 }}
					whileInView={{ opacity: 1, x: 0 }}
				>
					<h1 className={`flex flex-col text-2xl font-semibold sm:text-4xl`}>
						<span className={'text-lg font-normal sm:text-xl'}>Адвокат</span>{' '}
						<span>Старостин Фёдор Николаевич</span>
					</h1>
					<p className={'mt-2 mb-6 sm:mt-4 sm:mb-10'}>
						Профессиональная адвокатская помощь в Москве по гражданским делам и
						надёжная защита при уголовном преследовании.
					</p>
					<div className={'flex justify-center gap-3 text-lg md:justify-start'}>
						<Link
							className={
								'bg-accent flex px-2 py-1 text-white transition hover:bg-amber-700 sm:px-4 sm:py-2'
							}
							href={'#contacts'}
							rel={'nofollow'}
						>
							Связаться со мной
						</Link>
						<Link
							className={
								'flex border border-gray-400 px-2 py-1 transition hover:bg-gray-100 sm:px-4 sm:py-2'
							}
							href={'#services'}
						>
							Посмотреть услуги
						</Link>
					</div>
				</motion.article>
				<motion.div
					className={
						'mx-auto h-auto w-full max-w-50 pt-0 md:max-w-105 md:pt-16'
					}
					initial={{ opacity: 0, y: 40 }}
					transition={{ duration: 0.5, ease: 'easeOut' }}
					viewport={{ once: true, amount: 0.2 }}
					whileInView={{ opacity: 1, y: 0 }}
				>
					<Image
						alt={'Адвокат Старостин Федор Николаевич'}
						className={'h-auto w-full'}
						height={480}
						sizes={'(max-width: 768px) 80vw, 420px'}
						src={'/images/advokat-starostin-photo.webp'}
						width={420}
						priority
					/>
				</motion.div>
			</div>
		</section>
	);
}
