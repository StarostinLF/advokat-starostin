import { BASE_URL } from '@/lib/constants';

export const dynamic = 'force-static';

export default function robots() {
	return {
		rules: {
			userAgent: '*',
			allow: '/',
			disallow: [],
		},
		sitemap: `${BASE_URL}/sitemap.xml`,
	};
}
