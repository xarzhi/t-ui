<template>
	<t-table :columns="columnData" :dataSource="tableData" bordered />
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
		width: 200,
		align: 'center',
	},
	{
		key: 'address',
		title: 'Address',
		width: 300,
		align: 'right',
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
</script>
