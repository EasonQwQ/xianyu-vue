<template>
	<cl-crud ref="Crud">
		<cl-row>
			<cl-refresh-btn />
			<cl-flex1 />
			<cl-select :options="options.success" prop="success" :width="100" placeholder="结果" />
			<cl-search-key placeholder="搜索兑换码、ShowId" />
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
defineOptions({ name: 'xianyu-redeem-log' });
import { useCrud, useTable } from '@cool-vue/crud';
import { useCool } from '/@/cool';
import { useI18n } from 'vue-i18n';
import { reactive } from 'vue';

const { service } = useCool();
const { t } = useI18n();

const options = reactive({
	success: [
		{ label: '失败', value: 0, type: 'danger' },
		{ label: '成功', value: 1, type: 'success' }
	]
});

const Crud = useCrud({ service: service.redeem.redeem_log }, (app) => app.refresh());

const Table = useTable({
	columns: [
		{ label: '兑换码', prop: 'code', minWidth: 160 },
		{ label: 'ShowId', prop: 'showId', minWidth: 120 },
		{ label: '结果', prop: 'success', minWidth: 70, dict: options.success },
		{ label: '失败原因', prop: 'failReason', minWidth: 150 },
		{ label: '积分', prop: 'points', minWidth: 70 },
		{ label: 'IP', prop: 'ip', minWidth: 130 },
		{ label: '创建时间', prop: 'createTime', minWidth: 160 }
	]
});
</script>
