<template>
	<div style="margin-bottom: 10px">
		<t-button type="primary" @click="handleNextStep">下一步</t-button>
		当前节点{{ active }}
	</div>

	<t-steps :active="active">
		<t-step title="起床" icon="primary" />
		<t-step title="炒股" icon="data-view" />
		<t-step title="加仓" icon="good" />
		<t-step title="亏大了" icon="cry" />
	</t-steps>
</template>

<script setup>
import { ref } from 'vue'

const active = ref(0)
const handleNextStep = () => {
	active.value += 1
	if (active.value > 4) {
		active.value = 0
	}
}
</script>
