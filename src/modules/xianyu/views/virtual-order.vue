<template>
	<cl-crud ref="Crud">
		<cl-row>
			<cl-refresh-btn />
			<cl-flex1 />
			<cl-select :options="options.orderStatus" prop="orderStatus" :width="130" placeholder="订单状态" />
			<cl-search-key placeholder="搜索订单号" />
		</cl-row>
		<cl-row>
			<cl-table ref="Table" />
		</cl-row>
		<cl-row>
			<cl-flex1 />
			<cl-pagination />
		</cl-row>
	</cl-crud>
</template>

<script lang="ts" setup>
defineOptions({ name: 'xianyu-virtual-order' });
import { useCrud, useTable } from '@cool-vue/crud';
import { useCool } from '/@/cool';
import { useI18n } from 'vue-i18n';
import { reactive } from 'vue';

const { service } = useCool();
const { t } = useI18n();

const options = reactive({
	orderStatus: [
		{ label: '处理中', value: 10, type: 'warning' },
		{ label: '成功', value: 20, type: 'success' },
		{ label: '失败', value: 30, type: 'danger' }
	]
});

const Crud = useCrud({ service: service.Xianyu.xianyu_virtual_order }, (app) => app.refresh());

const Table = useTable({
	columns: [
		{ label: '订单号', prop: 'orderNo', minWidth: 180 },
		{ label: '外部订单', prop: 'outOrderNo', minWidth: 150 },
		{ label: '类型', prop: 'orderType', minWidth: 80, dict: [
			{ label: '直充', value: 1 }, { label: '卡密', value: 2 }, { label: '券码', value: 3 }
		] },
		{ label: '状态', prop: 'orderStatus', minWidth: 90, dict: options.orderStatus },
		{ label: '商品编码', prop: 'goodsNo', minWidth: 120 },
		{ label: '数量', prop: 'buyQuantity', minWidth: 60 },
		{ label: '金额(分)', prop: 'amount', minWidth: 100 },
		{ label: '买家账号', prop: 'buyerAccount', minWidth: 120 },
		{ label: '创建时间', prop: 'createTime', minWidth: 160 }
	]
});
</script>
