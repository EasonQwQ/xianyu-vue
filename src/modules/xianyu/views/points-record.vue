<template>
	<cl-crud ref="Crud">
		<cl-row>
			<cl-refresh-btn />
			<cl-flex1 />
			<cl-select :options="options.changeType" prop="changeType" :width="130" placeholder="变动类型" />
			<cl-search-key placeholder="搜索 ShowId" />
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
defineOptions({ name: 'xianyu-points-record' });
import { useCrud, useTable } from '@cool-vue/crud';
import { useCool } from '/@/cool';
import { useI18n } from 'vue-i18n';
import { reactive } from 'vue';

const { service } = useCool();
const { t } = useI18n();

const options = reactive({
	changeType: [
		{ label: '兑换充值', value: 'exchange', type: 'success' },
		{ label: '后台调整', value: 'adjust', type: 'warning' },
		{ label: '消费扣除', value: 'consume', type: 'danger' }
	]
});

const Crud = useCrud({ service: service.redeem.points_record }, (app) => app.refresh());

const Table = useTable({
	columns: [
		{ label: 'ShowId', prop: 'showId', minWidth: 120 },
		{ label: '变动类型', prop: 'changeType', minWidth: 100, dict: options.changeType },
		{ label: '变动积分', prop: 'changePoints', minWidth: 100 },
		{ label: '变动前', prop: 'beforeBalance', minWidth: 100 },
		{ label: '变动后', prop: 'afterBalance', minWidth: 100 },
		{ label: '业务类型', prop: 'bizType', minWidth: 100 },
		{ label: '备注', prop: 'remark', minWidth: 150, showOverflowTooltip: true },
		{ label: '创建时间', prop: 'createTime', minWidth: 160 }
	]
});
</script>
