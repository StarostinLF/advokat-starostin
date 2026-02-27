'use client';

import { motion } from 'motion/react';

import SectionTitle from './section-title';

export default function ServicesSection() {
	const services = [
		{
			title: 'Семейные споры',
			description: 'Расторжение брака, раздел имущества, алименты.',
		},
		{
			title: 'Жилищные споры',
			description: 'Выселение, регистрация, сопровождение сделок.',
		},
		{
			title: 'Земельные споры',
			description: 'Границы, сервитуты, оформление прав.',
		},
		{
			title: 'Наследственные споры',
			description: 'Принятие наследства, оспаривание завещаний.',
		},
		{
			title: 'Трудовые споры',
			description:
				'Невыплата зарплаты, незаконное увольнение, восстановление на работе.',
		},
		{
			title: 'Корпоративные споры',
			description: 'Доли, корпоративные конфликты, договоры.',
		},
		{
			title: 'Защита по уголовным делам',
			description: 'Защита на досудебной стадии и в суде.',
		},
		{
			title: 'Юридическая помощь призывникам и военнослужащим',
			description:
				'В том числе проведение независимой военно-врачебной экспертизы для военнослужащих.',
		},
	];

	return (
		<section
			className={'container mx-auto max-w-6xl scroll-mt-37.5 space-y-8 px-4'}
			id={'services'}
		>
			<SectionTitle title={'Мои услуги'} />
			<ul
				className={
					'grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3'
				}
			>
				{services.map((service) => (
					<motion.li
						key={service.title}
						className={
							'space-y-2 border border-neutral-300 p-4 shadow-md shadow-neutral-300 sm:min-h-30'
						}
						initial={{ opacity: 0, y: 8 }}
						transition={{ duration: 1 }}
						viewport={{ once: true, amount: 0.2 }}
						whileInView={{ opacity: 1, y: 0 }}
					>
						<h3
							className={`${service.title.includes('призывникам') ? 'sm:text-lg' : 'sm:text-xl'} text-base font-semibold`}
						>
							{service.title}
						</h3>
						<p>{service.description}</p>
					</motion.li>
				))}
			</ul>
		</section>
	);
}
