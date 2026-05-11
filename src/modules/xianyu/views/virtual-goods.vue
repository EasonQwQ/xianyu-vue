<template>
	<cl-crud ref="Crud">
		<cl-row>
			<cl-refresh-btn />
			<cl-add-btn />
			<cl-multi-delete-btn />
			<cl-flex1 />
			<cl-select :options="options.goodsType" prop="goodsType" :width="120" placeholder="商品类型" />
			<cl-select :options="options.status" prop="status" :width="100" placeholder="状态" />
			<cl-search-key placeholder="搜索商品名称/编码" />
		</cl-row>
		<cl-row>
			<cl-table ref="Table" />
		</cl-row>
		<cl-row>
			<cl-flex1 />
			<cl-pagination />
		</cl-row>
		<cl-upsert ref="Upsert" />
	</cl-crud>
</template>

<script lang="ts" setup>
defineOptions({ name: 'xianyu-virtual-goods' });
import { useCrud, useTable, useUpsert } from '@cool-vue/crud';
import { useCool } from '/@/cool';
import { useI18n } from 'vue-i18n';
import { reactive } from 'vue';

const { service } = useCool();
const { t } = useI18n();

const options = reactive({
	goodsType: [
		{ label: '直充', value: 1, type: 'primary' },
		{ label: '卡密', value: 2, type: 'warning' },
		{ label: '券码', value: 3, type: 'success' }
	],
	status: [
		{ label: '上架', value: 1, type: 'success' },
		{ label: '下架', value: 0, type: 'danger' }
	]
});

const Crud = useCrud({ service: service.Xianyu.xianyu_virtual_goods }, (app) => app.refresh());

const Table = useTable({
	columns: [
		{ type: 'selection', width: 60 },
		{ label: '商品编码', prop: 'goodsNo', minWidth: 130 },
		{ label: '商品名称', prop: 'goodsName', minWidth: 150 },
		{ label: '类型', prop: 'goodsType', minWidth: 80, dict: options.goodsType },
		{ label: '售价(分)', prop: 'price', minWidth: 100 },
		{ label: '库存', prop: 'stock', minWidth: 80 },
		{ label: '兑换面额', prop: 'redeemPoints', minWidth: 100 },
		{ label: '状态', prop: 'status', minWidth: 80, dict: options.status },
		{ label: '备注', prop: 'remark', minWidth: 150, showOverflowTooltip: true },
		{ type: 'op' }
	]
});

const Upsert = useUpsert({
	items: [
		{ prop: 'goodsNo', label: '商品编码', span: 12, required: true, component: { name: 'el-input' } },
		{ prop: 'goodsName', label: '商品名称', span: 12, required: true, component: { name: 'el-input' } },
		{ prop: 'goodsType', label: '商品类型', value: 2, component: { name: 'el-select', options: options.goodsType } },
		{ prop: 'price', label: '售价(分)', span: 12, required: true, component: { name: 'el-input-number', props: { min: 0 } } },
		{ prop: 'stock', label: '库存', span: 12, value: 0, component: { name: 'el-input-number', props: { min: 0 } } },
		{ prop: 'redeemPoints', label: '兑换面额', span: 12, value: 0, component: { name: 'el-input-number', props: { min: 0 } } },
		{ prop: 'status', label: '状态', value: 1, component: { name: 'el-switch' } },
		{ prop: 'remark', label: '备注', component: { name: 'el-input', props: { type: 'textarea', rows: 3 } } }
	]
});
</script>
