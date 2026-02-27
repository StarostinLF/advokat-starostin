/** @type {import('next').NextConfig} */
const nextConfig = {
	output: 'export',
	turbopack: {},
	allowedDevOrigins: ['192.168.0.38'],
	compress: true,
	poweredByHeader: false,
	reactStrictMode: true,
	compiler: {
		removeConsole: process.env.NODE_ENV === 'production',
	},
	images: {
		unoptimized: true,
		formats: ['image/avif', 'image/webp'],
		minimumCacheTTL: 60 * 60 * 24 * 30,
	},
};

export default nextConfig;
