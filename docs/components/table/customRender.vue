<template>
	<t-table :columns="columnData" :dataSource="tableData">
		<template #headerCell="column">
			<template v-if="column.key === 'date'"> 📅日期 </template>
		</template>
		<template #bodyCell="{ key, date }">
			<template v-if="key === 'date'">
				{{ new Date(date).toLocaleDateString() }}
			</template>
		</template>
	</t-table>
</template>

<script setup>
const columnData = [
	{
		key: 'date',
		title: 'Date',
		width: 120,
	},
	{
		key: 'name',
		title: 'Name',
	},
	{
		key: 'address',
		title: 'Address',
	},
]

const tableData = [
	{
		date: '2016-05-03',
		name: 'Tom',
		address: 'No. 189, Grove St, Los Angeles',
	},
	{
		date: '2016-05-02',
		name: 'Tomas',
		address: 'No. 189, Grove St, Los Angeles',
	},
	{
		date: '2016-05-04',
		name: 'Mike',
		address: 'No. 189, Grove St, Los Angeles',
	},
	{
		date: '2016-05-01',
		name: 'Mask',
		address: 'No. 189, Grove St, Los Angeles',
	},
]
</script>
