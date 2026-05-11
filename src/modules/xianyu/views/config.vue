<template>
	<cl-crud ref="Crud">
		<cl-row>
			<cl-refresh-btn />
			<cl-add-btn />
			<cl-multi-delete-btn />
			<cl-flex1 />
			<cl-search-key :placeholder="$t('搜索名称')" />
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
defineOptions({ name: 'xianyu-config' });
import { useCrud, useTable, useUpsert } from '@cool-vue/crud';
import { useCool } from '/@/cool';
import { useI18n } from 'vue-i18n';

const { service } = useCool();
const { t } = useI18n();

const Crud = useCrud({ service: service.xianyu.xianyu_config }, app => app.refresh());

const Table = useTable({
	columns: [
		{ type: 'selection', width: 60 },
		{ label: t('名称'), prop: 'name', minWidth: 150 },
		{ label: 'AppKey', prop: 'appKey', minWidth: 150 },
		{ label: 'AppSecret', prop: 'appSecret', minWidth: 200 },
		{ label: '域名', prop: 'domain', minWidth: 200 },
		{
			label: t('状态'),
			prop: 'status',
			minWidth: 80,
			dict: [
				{ label: t('启用'), value: 1, type: 'success' },
				{ label: t('禁用'), value: 0, type: 'danger' }
			]
		},
		{ label: t('备注'), prop: 'remark', minWidth: 200, showOverflowTooltip: true },
		{ type: 'op' }
	]
});

const Upsert = useUpsert({
	items: [
		{
			prop: 'name',
			label: t('名称'),
			span: 12,
			required: true,
			component: { name: 'el-input' }
		},
		{
			prop: 'appKey',
			label: 'AppKey',
			span: 12,
			required: true,
			component: { name: 'el-input' }
		},
		{
			prop: 'appSecret',
			label: 'AppSecret',
			span: 12,
			required: true,
			component: { name: 'el-input' }
		},
		{ prop: 'domain', label: t('域名'), span: 12, component: { name: 'el-input' } },
		{ prop: 'status', label: t('状态'), value: 1, component: { name: 'el-switch' } },
		{
			prop: 'remark',
			label: t('备注'),
			component: { name: 'el-input', props: { type: 'textarea', rows: 3 } }
		}
	]
});
</script>
