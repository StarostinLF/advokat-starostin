'use client';

import { motion } from 'motion/react';

export default function OffersSection() {
	return (
		<section
			className={
				'sscroll-mt-37.5 relative scroll-mt-37.5 bg-[url(/images/otkrytie-arena.webp)] bg-cover bg-center bg-no-repeat'
			}
			id={'offers'}
		>
			<div className={'absolute inset-0 bg-black/50 backdrop-blur-xs'} />
			<motion.div
				className={
					'relative container mx-auto max-w-6xl space-y-4 px-4 py-10 text-center text-white sm:space-y-8 sm:py-20'
				}
				initial={{ opacity: 0, translateY: 12 }}
				transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
				viewport={{ once: true, amount: 0.2 }}
				whileInView={{ opacity: 1, translateY: 0 }}
			>
				<h2 className={'text-3xl font-semibold'}>Предложение </h2>
				<p>
					Для болельщиков и фанатов ФК «Спартак»: действуют индивидуальные
					условия и скидки на консультации и правовое сопровождение. <br />{' '}
					Подробности — при личном обращении.
				</p>
			</motion.div>
		</section>
	);
}
