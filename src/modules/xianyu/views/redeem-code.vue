<template>
	<cl-crud ref="Crud">
		<cl-row>
			<cl-refresh-btn />
			<cl-add-btn />
			<cl-multi-delete-btn />
			<cl-flex1 />
			<cl-select :options="options.status" prop="status" :width="120" placeholder="状态" />
			<cl-search-key placeholder="搜索批次号、掩码、ShowId" />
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
defineOptions({ name: 'xianyu-redeem-code' });
import { useCrud, useTable, useUpsert } from '@cool-vue/crud';
import { useCool } from '/@/cool';
import { useI18n } from 'vue-i18n';
import { reactive, ref } from 'vue';

const { service } = useCool();
const { t } = useI18n();

const options = reactive({
	status: [
		{ label: '未使用', value: 0, type: 'success' },
		{ label: '已使用', value: 1, type: 'danger' },
		{ label: '已禁用', value: 2, type: 'warning' },
		{ label: '已过期', value: 3, type: 'info' }
	]
});

const Crud = useCrud({ service: service.redeem.redeem_code }, (app) => app.refresh());

const Table = useTable({
	columns: [
		{ type: 'selection', width: 60 },
		{ label: '掩码', prop: 'codeMask', minWidth: 130 },
		{ label: '积分', prop: 'points', minWidth: 80 },
		{ label: '批次号', prop: 'batchNo', minWidth: 140 },
		{ label: '状态', prop: 'status', minWidth: 80, dict: options.status },
		{ label: '使用者', prop: 'usedShowId', minWidth: 120 },
		{ label: '使用时间', prop: 'usedTime', minWidth: 160 },
		{ label: '过期时间', prop: 'expireTime', minWidth: 160 },
		{ label: '备注', prop: 'remark', minWidth: 150, showOverflowTooltip: true }
	]
});
</script>
