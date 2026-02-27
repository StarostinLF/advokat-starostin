import { BASE_URL, DESCRIPTION, SITE_NAME } from '@/lib/constants';

export const dynamic = 'force-static';

export default function manifest() {
	return {
		name: SITE_NAME,
		short_name: 'Адвокат Старостин Ф.Н.',
		description: DESCRIPTION,
		start_url: BASE_URL,
		display: 'standalone',
		background_color: '#fff',
		theme_color: '#fff',
		icons: [
			{
				src: '/android-chrome-192x192.png',
				sizes: '192x192',
				type: 'image/png',
			},
			{
				src: '/android-chrome-512x512.png',
				sizes: '512x512',
				type: 'image/png',
			},
		],
	};
}
