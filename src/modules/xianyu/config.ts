import { type ModuleConfig } from '/@/cool';

export default (): ModuleConfig => {
	return {
		views: [
			{
				path: '/xianyu/config',
				meta: {
					label: '闲管家配置'
				},
				component: () => import('./views/config.vue')
			},
			{
				path: '/xianyu/virtual-goods',
				meta: {
					label: '虚拟商品管理'
				},
				component: () => import('./views/virtual-goods.vue')
			},
			{
				path: '/xianyu/virtual-order',
				meta: {
					label: '虚拟订单管理'
				},
				component: () => import('./views/virtual-order.vue')
			},
			{
				path: '/xianyu/redeem-code',
				meta: {
					label: '兑换码管理'
				},
				component: () => import('./views/redeem-code.vue')
			},
			{
				path: '/xianyu/redeem-log',
				meta: {
					label: '兑换日志'
				},
				component: () => import('./views/redeem-log.vue')
			},
			{
				path: '/xianyu/points-record',
				meta: {
					label: '积分流水'
				},
				component: () => import('./views/points-record.vue')
			}
		]
	};
};
