import BalanceIcon from '@/app/icons/balance-icon';
import ContactIcon from '@/app/icons/contact-icon';
import InfoIcon from '@/app/icons/info-icon';

export default function SectionTitle({ title }) {
	return (
		<div className={'flex items-center gap-2 sm:gap-4'}>
			{title === 'Мои услуги' && <BalanceIcon fill={'#d96e30'} size={32} />}
			{title === 'Контакты' && <ContactIcon fill={'#d96e30'} size={32} />}
			{title === 'Почему мне доверяют' && (
				<InfoIcon fill={'#d96e30'} size={32} />
			)}
			<h2 className={'text-3xl font-semibold'}>{title}</h2>
			<span
				aria-hidden={'true'}
				className={'from-accent h-1 flex-1 bg-linear-to-r to-transparent'}
			/>
		</div>
	);
}
