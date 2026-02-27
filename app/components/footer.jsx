import Link from 'next/link';

import Logo from '@/app/icons/logo';

export default function Footer() {
	const navLinks = [
		{ href: '#services', label: 'Услуги' },
		{ href: '#about', label: 'Доверие' },
		{ href: '#offers', label: 'Предложение' },
		{ href: '#contacts', label: 'Контакты' },
	];

	const currentYear = new Date().getFullYear();

	return (
		<footer
			className={'mt-10 border-t border-gray-200 py-4 sm:mt-20 sm:text-sm'}
		>
			<div
				className={
					'mx-auto flex max-w-6xl flex-col items-center justify-center gap-4 px-4 text-center sm:text-left md:flex-row md:justify-between'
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
				<nav className={'flex flex-wrap items-center gap-4 font-normal'}>
					{navLinks.map((item) => (
						<Link
							key={item.href}
							className={'transition-opacity hover:opacity-50'}
							href={item.href}
						>
							{item.label}
						</Link>
					))}
				</nav>
				<span>
					© {currentYear} Адвокат Старостин Фёдор Николаевич. <br /> Все права
					защищены.
				</span>
			</div>
		</footer>
	);
}
