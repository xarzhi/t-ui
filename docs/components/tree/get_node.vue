<template>
	<h3>获取选中节点/设置选中节点</h3>
	<t-button type="primary" @click="getCheckedNodes">获取选中的key</t-button>
	<t-button type="primary" @click="setCheckedNodes">设置选中的key</t-button>
	<t-tree
		ref="treeRef"
		:data="JSON.parse(JSON.stringify(treeData))"
		node-key="id"
		:showCheckbox="true"
		@handleClickNode="handleClickNode"
	/>
</template>

<script setup>
import { ref } from 'vue'
const treeRef = ref(null)

const getCheckedNodes = () => {
	const keys = treeRef.value?.getCheckedNodes()
	console.log('keys: ', keys)
}
const setCheckedNodes = () => {
	treeRef.value?.setCheckedNodes(['1-1', '3-3'])
}

const handleClickNode = node => {
	console.log(node)
}
const treeData = [
	{
		id: '1',
		label: 'Level one 1',
		children: [
			{
				id: '1-1',
				label: 'Level two 1-1',
				children: [
					{
						id: '1-1-1',
						label: 'Level three 1-1-1',
					},
				],
			},
		],
	},
	{
		id: '2',
		label: 'Level one 2',
		children: [
			{
				id: '2-1',
				label: 'Level two 2-1',
				children: [
					{
						id: '2-1-1',
						label: 'Level three 2-1-1',
					},
				],
			},
			{
				id: '2-2',
				label: 'Level two 2-2',
				children: [
					{
						id: '2-2-1',
						label: 'Level three 2-2-1',
					},
				],
			},
		],
	},
	{
		id: '3',
		label: 'Level one 3',
		children: [
			{
				id: '3-1',
				label: 'Level two 3-1',
				children: [
					{
						id: '3-1-1',
						label: 'Level three 3-1-1',
					},
				],
			},
			{
				id: '3-2',
				label: 'Level two 3-2',
				children: [
					{
						id: '3-2-1',
						label: 'Level three 3-2-1',
					},
				],
			},
			{
				id: '3-3',
				label: 'Level two 3-3',
			},
		],
	},
]
</script>
