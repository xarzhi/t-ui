<template>
	<div
		:class="{
			't-table': true,
			't-table__bordered': props.bordered,
		}"
	>
		<div class="t-table__thead-wrapper">
			<table class="t-table__thead">
				<colgroup>
					<col
						v-for="colItme in props.columns"
						:key="`table_col_${colItme.key}`"
						:style="colItme.width ? { width: `${colItme.width}px` } : undefined"
					/>
				</colgroup>
				<thead>
					<tr>
						<th v-for="(theadItem, theadIndex) in props.columns" :key="theadItem.key">
							<div class="cell">
								<slot name="headerCell" v-bind="theadItem" :column="theadItem" :index="theadIndex">
									{{ theadItem.title }}
								</slot>
							</div>
						</th>
					</tr>
				</thead>
			</table>
		</div>
		<div class="t-table__tbody-wrapper">
			<table class="t-table__tbody">
				<colgroup>
					<col
						v-for="colItem in props.columns"
						:key="`table_col_${colItem.key}`"
						:style="colItem.width ? { width: `${colItem.width}px` } : undefined"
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
							<div class="cell">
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
import { TableProps } from './table'
import { useSlots } from 'vue'
const slots = useSlots()
console.log(slots)
defineOptions({
	name: 't-table',
})
const props = defineProps(TableProps)
</script>

<style lang="scss" scoped></style>
