'use client';

import Link from 'next/link';
import { motion } from 'motion/react';

import SectionTitle from './section-title';

import MaxIcon from '@/app/icons/max-icon';
import TelegramIcon from '@/app/icons/telegram-icon';

export default function ContactsSection() {
	const contacts = [
		{
			id: 'status',
			title: 'Статус',
			href: 'https://www.advokatymoscow.ru/reestr/members/?q%5Bnum%5D=77%2F16239&q%5Bname%5D=',
			label:
				'Регистрационный номер 77/16239 (Адвокатская палата города Москвы)',
		},
		{
			id: 'phone',
			title: 'Телефон',
			href: 'tel:+79277428975',
			label: '+7 (927) 742-89-75',
		},
		{
			id: 'email',
			title: 'Почта',
			href: 'mailto:advo.starostin@yandex.ru',
			label: 'advo.starostin@yandex.ru',
		},
		{
			id: 'max',
			title: 'MAX',
			href: 'https://max.ru/u/f9LHodD0cOKsnImBYO8wG-aFthkOpG_2uutXYxlvPKagbxuY5sBX7KHQENA',
			label: 'Собщение в MAX',
			Icon: MaxIcon,
		},
		{
			id: 'telegram',
			title: 'Телеграм',
			href: 'https://t.me/Fedor_Starostin',
			label: 'Написать в Telegram',
			Icon: TelegramIcon,
		},
	];

	return (
		<motion.section
			className={
				'container mx-auto max-w-6xl scroll-mt-37.5 gap-4 space-y-8 px-4'
			}
			id={'contacts'}
			initial={{ opacity: 0, y: 12 }}
			transition={{ duration: 1 }}
			viewport={{ once: true, amount: 0.18 }}
			whileInView={{ opacity: 1, y: 0 }}
		>
			<SectionTitle title={'Контакты'} />
			<div className={'space-y-6'}>
				<p className={''}>
					Свяжитесь удобным способом. Время отклика — в пределах рабочего дня.
				</p>
				<address
					className={'mt-4 grid grid-cols-2 gap-4 not-italic sm:grid-cols-3'}
				>
					{contacts.map((item, i) => {
						const Icon = item.Icon;

						return (
							<motion.div
								key={item.id}
								className={'space-y-1'}
								initial={{ opacity: 0, y: 8 }}
								transition={{ duration: 0.45, delay: 0.04 * i }}
								viewport={{ once: true, amount: 0.15 }}
								whileInView={{ opacity: 1, y: 0 }}
							>
								<h3 className={'text-xl font-semibold'}>{item.title}</h3>
								<Link
									className={
										'decoration-accent/60 hover:decoration-accent flex items-center gap-2 underline underline-offset-4 transition-[text-underline-offset] duration-150 ease-in-out hover:underline-offset-8 focus-visible:underline-offset-8'
									}
									href={item.href}
									rel={'nofollow'}
									target={'_blank'}
								>
									{Icon ? (
										<>
											<Icon />
											<span>{item.label}</span>
										</>
									) : (
										item.label
									)}
								</Link>
							</motion.div>
						);
					})}
				</address>
			</div>
		</motion.section>
	);
}
