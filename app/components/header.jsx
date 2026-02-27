'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { motion } from 'motion/react';

import Logo from '@/app/icons/logo';
import MaxIcon from '@/app/icons/max-icon';
import TelegramIcon from '@/app/icons/telegram-icon';
import BurgerMenuIcon from '@/app/icons/burger-menu-icon';
import CloseIcon from '@/app/icons/close-icon';

export default function Header() {
	const navLinks = [
		{ href: '#services', label: 'Услуги' },
		{ href: '#about', label: 'Доверие' },
		{ href: '#offers', label: 'Предложение' },
		{ href: '#contacts', label: 'Контакты' },
	];
	const contacts = [
		{
			ariaLabel: 'Позвонить',
			href: 'tel:+79277428975',
			text: '+7 (927) 742-89-75',
		},
		{
			Icon: MaxIcon,
			ariaLabel: 'MAX',
			href: 'https://max.ru/u/f9LHodD0cOKsnImBYO8wG-aFthkOpG_2uutXYxlvPKagbxuY5sBX7KHQENA',
		},
		{
			Icon: TelegramIcon,
			ariaLabel: 'Telegram',
			href: 'https://t.me/Fedor_Starostin',
		},
	];

	const [isMenuOpen, setIsMenuOpen] = useState(false);

	useEffect(() => {
		if (isMenuOpen) document.body.style.overflow = 'hidden';
		else document.body.style.overflow = '';
		return () => {
			document.body.style.overflow = '';
		};
	}, [isMenuOpen]);

	return (
		<header
			aria-label={'Основная навигация'}
			className={
				'sticky top-0 z-50 border-b border-gray-200 bg-white/90 backdrop-blur sm:text-sm'
			}
		>
			<div
				className={
					'relative container mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-2 sm:py-4'
				}
			>
				<Link
					aria-label={'На главную'}
					className={'group flex items-center gap-3'}
					href={'/'}
				>
					<Logo fill={'#C29D4B'} height={34} width={32} />
					<div className={'flex flex-col font-semibold text-wrap'}>
						<span>Адвокат</span>
						<span>Старостин Фёдор Николаевич</span>
						<span className={'font-normal text-neutral-500'}>г. Москва</span>
					</div>
				</Link>
				<button
					aria-expanded={isMenuOpen}
					aria-label={isMenuOpen ? 'Закрыть меню' : 'Открыть меню'}
					className={
						'relative flex h-9 w-9 items-center justify-center lg:hidden'
					}
					type={'button'}
					onClick={() => setIsMenuOpen(!isMenuOpen)}
				>
					<motion.span
						animate={
							isMenuOpen
								? { opacity: 1, rotate: 0, scale: 1 }
								: { opacity: 0, rotate: -20, scale: 0.85 }
						}
						aria-hidden={!isMenuOpen}
						className={'absolute'}
						initial={false}
						transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
					>
						<CloseIcon size={36} />
					</motion.span>
					<motion.span
						animate={
							!isMenuOpen
								? { opacity: 1, rotate: 0, scale: 1 }
								: { opacity: 0, rotate: 20, scale: 0.85 }
						}
						aria-hidden={isMenuOpen}
						className={'absolute'}
						initial={false}
						transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
					>
						<BurgerMenuIcon size={36} />
					</motion.span>
				</button>
				<motion.nav
					animate={{ opacity: 1, translateY: 0 }}
					className={
						'hidden items-center justify-center gap-6 font-medium lg:flex'
					}
					initial={{ opacity: 0, translateY: 12 }}
					transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
				>
					{navLinks.map((item) => (
						<Link
							key={item.href}
							className={'transition-opacity hover:opacity-50'}
							href={item.href}
						>
							{item.label}
						</Link>
					))}
				</motion.nav>
				<address
					aria-label={'Контакты'}
					className={'hidden items-center justify-end gap-6 not-italic lg:flex'}
				>
					{contacts.map((item) => {
						const Icon = item.Icon;

						return (
							<Link
								key={item.ariaLabel}
								aria-label={item.ariaLabel}
								className={`decoration-accent relative flex items-center gap-2 underline underline-offset-4 transition-[text-underline-offset] duration-150 ease-in-out focus-visible:underline-offset-8 ${Icon ? 'transition-transform hover:scale-115' : 'hover:underline-offset-8'} group`}
								href={item.href}
								rel={'nofollow'}
								target={'_blank'}
							>
								<span className='pointer-events-none absolute top-10 left-1/2 -translate-x-1/2 -translate-y-2 bg-neutral-800/80 px-2 py-1 text-[10px] text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100'>
									{item.ariaLabel}
								</span>
								{Icon && <Icon />}
								{item.text && <span>{item.text}</span>}
							</Link>
						);
					})}
				</address>
			</div>
			<div
				aria-hidden={!isMenuOpen}
				className={`absolute flex h-dvh w-full flex-col justify-center overflow-hidden border-t border-gray-200 bg-white px-4 text-xl shadow-lg transition-all duration-500 ease-in-out lg:hidden ${isMenuOpen ? 'translate-y-0 py-4 opacity-100' : 'pointer-events-none -translate-y-1 py-0 opacity-0'}`}
			>
				<nav className={'flex flex-col items-center gap-6 text-center'}>
					{navLinks.map((item) => (
						<Link
							key={item.href}
							className={'rounded px-2 py-2 font-semibold hover:opacity-50'}
							href={item.href}
							onClick={() => setIsMenuOpen(false)}
						>
							{item.label}
						</Link>
					))}
				</nav>
				<address
					aria-label={'Контакты'}
					className={'flex items-center justify-center gap-6 pt-4 not-italic'}
				>
					{contacts.map((item) => {
						const Icon = item.Icon;

						return (
							<Link
								key={item.ariaLabel}
								aria-label={item.ariaLabel}
								className={
									'decoration-accent flex items-center gap-2 underline underline-offset-4 transition-[text-underline-offset] duration-150 ease-in-out hover:underline-offset-8 focus-visible:underline-offset-8'
								}
								href={item.href}
								rel={'nofollow'}
								target={'_blank'}
							>
								{Icon && <Icon size={32} />}
								{item.text && <span>{item.text}</span>}
							</Link>
						);
					})}
				</address>
			</div>
		</header>
	);
}
