'use client';

import { motion } from 'motion/react';

import SectionTitle from './section-title';

export default function AboutSection() {
	const strengths = [
		'Представляю интересы доверителей в судах всех инстанций.',
		'Комбинирую судебную стратегию и переговоры, чтобы экономить время клиента.',
		'Работаю конфиденциально, строго в рамках законодательства Российской Федерации.',
		'Беру ограниченное число дел, чтобы держать фокус на результате.',
		'Предупреждаю риски заранее: анализирую документы, выстраиваю доказательную базу.',
	];

	return (
		<motion.section
			className={
				'container mx-auto max-w-6xl scroll-mt-37.5 gap-4 space-y-8 px-4'
			}
			id={'about'}
			initial={{ opacity: 0, translateY: 12 }}
			transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
			viewport={{ once: true, amount: 0.2 }}
			whileInView={{ opacity: 1, translateY: 0 }}
		>
			<SectionTitle title={'Почему мне доверяют'} />
			<div className={'space-y-4'}>
				<motion.p
					className={'text-justify'}
					initial={{ opacity: 0, y: 8 }}
					transition={{ duration: 1 }}
					viewport={{ once: true, amount: 0.2 }}
					whileInView={{ opacity: 1, y: 0 }}
				>
					Опора на более чем 30-летний опыт юридической практики, чёткая
					процессуальная дисциплина и индивидуальный подход к каждому делу. Все
					шаги согласуются заранее, сроки и бюджет фиксируются в договоре,
					коммуникация прозрачна.
				</motion.p>
				<ul className={'space-y-3'}>
					{strengths.map((point, i) => (
						<motion.li
							key={point}
							className={'flex items-center gap-3'}
							initial={{ opacity: 0, y: 8 }}
							transition={{ duration: 1, delay: i * 0.06 }}
							viewport={{ once: true, amount: 0.2 }}
							whileInView={{ opacity: 1, y: 0 }}
						>
							<span
								className={'bg-accent mt-1 h-2.5 w-2.5 shrink-0 rounded-full'}
							/>

							<span className={'flex-1'}>{point}</span>
						</motion.li>
					))}
				</ul>
			</div>
		</motion.section>
	);
}
