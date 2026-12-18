<template>
	<t-table :columns="columnData" :dataSource="tableData" :height="500" bordered/>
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
		name: 'Tom',
		address: 'No. 189, Grove St, Los Angeles',
	},
	{
		date: '2016-05-04',
		name: 'Tom',
		address: 'No. 189, Grove St, Los Angeles',
	},
	{
		date: '2016-05-01',
		name: 'Tom',
		address: 'No. 189, Grove St, Los Angeles',
	},
]

for (let i = 0; i < 100; i++) {
	tableData.push({
		date: '2016-05-01',
		name: 'Tom',
		address: 'No. 189, Grove St, Los Angeles',
	})
}
</script>
