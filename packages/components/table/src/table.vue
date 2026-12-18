<template>
	<div
		:class="{
			't-table': true,
			't-table__bordered': props.bordered,
		}"
		ref="tableRef"
	>
		<div class="t-table__thead-wrapper">
			<table class="t-table__thead">
				<colgroup>
					<col
						v-for="colItme in props.columns"
						:key="`table_col_${colItme.key}`"
						:width="colItme.width || averageWidth"
					/>
					<col width="8" v-if="isOverflow" />
				</colgroup>
				<thead>
					<tr>
						<th v-for="(theadItem, theadIndex) in props.columns" :key="theadItem.key">
							<div
								class="cell"
								:style="{
									textAlign: theadItem.align || 'left',
								}"
							>
								<slot name="headerCell" v-bind="theadItem" :column="theadItem" :index="theadIndex">
									{{ theadItem.title }}
								</slot>
							</div>
						</th>
					</tr>
				</thead>
			</table>
		</div>
		<div
			class="t-table__tbody-wrapper"
			ref="tbodyWrapperRef"
			:style="{
				height: props.height ? props.height + 'px' : 'auto',
				overflow: props.height ? 'auto' : 'hidden',
			}"
		>
			<table class="t-table__tbody">
				<colgroup>
					<col
						v-for="colItem in props.columns"
						:key="`table_col_${colItem.key}`"
						:width="colItem.width || averageWidth"
					/>
				</colgroup>
				<tbody>
					<tr
						v-for="(row, rowIndex) in dataSource"
						:key="`table_row_${rowIndex}`"
						:class="{
							't-table__tbody--stripe': props.stripe && rowIndex % 2 === 1,
						}"
					>
						<td v-for="(column, columnIndex) in props.columns" :key="`table_col_${columnIndex}`">
							<div
								class="cell"
								:style="{
									textAlign: column.align || 'left',
									justifyContent: column.align ? justifyContentMap[column.align] : 'flex-start',
								}"
							>
								<slot name="bodyCell" v-bind="row" :index="rowIndex" :column="column" :key="column.key">
									{{ row[column.key] }}
								</slot>
							</div>
						</td>
					</tr>
				</tbody>
			</table>
		</div>
	</div>
</template>

<script setup>
import { computed, nextTick, ref, watch, onMounted, onUnmounted } from 'vue'
import { TableProps } from './table'
import { useSlots } from 'vue'
const slots = useSlots()
const justifyContentMap = {
	left: 'flex-start',
	center: 'center',
	right: 'flex-end',
}
defineOptions({
	name: 't-table',
})
const props = defineProps(TableProps)

const tableRef = ref(null)
const isOverflow = ref(false)
const tbodyWrapperRef = ref(null)

const averageWidth = ref(0)

const calcColumnWidth = () => {
	const tableWrapperWidth = tbodyWrapperRef.value.offsetWidth
	const tbodyWrapperHeight = tbodyWrapperRef.value.offsetHeight
	const scrollHeight = tbodyWrapperRef.value.scrollHeight
	isOverflow.value = scrollHeight > tbodyWrapperHeight

	const columnWidthArrs = props.columns.filter(item => item.width).map(item => Number(item.width))
	const sumOfColumnWidth = columnWidthArrs.reduce((x, y) => x + y, 0)

	// 这里我们-8是因为滚动条的宽度是8px我们需要减掉再平均
	averageWidth.value = isOverflow.value
		? (tableWrapperWidth - sumOfColumnWidth - 8) / (props.columns.length - columnWidthArrs.length)
		: (tableWrapperWidth - sumOfColumnWidth) / (props.columns.length - columnWidthArrs.length)
}

watch(
	() => props.columns,
	() => {
		nextTick(() => {
			calcColumnWidth()
		})
	},
	{
		immediate: true,
	}
)

onMounted(() => {
	window.addEventListener('resize', calcColumnWidth)
})

onUnmounted(() => {
	window.removeEventListener('resize', calcColumnWidth)
})
</script>

<style lang="scss" scoped></style>
