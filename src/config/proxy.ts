const proxy = {
	'/dev/': {
		target: 'http://127.0.0.1:9010',
		changeOrigin: true,
		rewrite: (path: string) => path.replace(/^\/dev/, '')
	},

	'/prod/': {
		target: 'https://show.cool-admin.com',
		changeOrigin: true,
		rewrite: (path: string) => path.replace(/^\/prod/, '/api')
	}
};

// 动态切换：如果是生产环境（构建或运行），让 dev 配置指向 prod，
// 这样既能满足插件必须匹配 "const value = 'dev'" 的正则要求，
// 又能确保在生产环境构建时能访问到正确的后端地址。
try {
	const isProd =
		(typeof process !== 'undefined' && process.env.NODE_ENV === 'production') ||
		(typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.PROD);

	if (isProd) {
		proxy['/dev/'] = {
			target: proxy['/prod/'].target,
			changeOrigin: true,
			rewrite: (path: string) => path.replace(/^\/dev/, '')
		};
	}
} catch (e) {
	// 默认 dev
}

// 兼容 Vite 配置加载阶段（Node 环境）与浏览器运行时
// 注意：此处必须使用 const 且保持格式，因为 EPS 插件会使用正则静态分析此文件
const value = 'dev';
const host = proxy[`/${value}/`]?.target;

export { proxy, host, value };
