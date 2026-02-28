/** @type {import('next').NextConfig} */
const nextConfig = {
	output: 'export',
	turbopack: {},
	compress: true,
	poweredByHeader: false,
	reactStrictMode: true,
	compiler: {
		removeConsole: process.env.NODE_ENV === 'production',
	},
	images: {
		unoptimized: true,
	},
};

export default nextConfig;
