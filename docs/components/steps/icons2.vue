<template>
	<div style="margin-bottom: 10px">
		<t-button type="primary" @click="handleNextStep">下一步</t-button>
		当前节点{{ active }}
	</div>

	<t-steps :active="active" align="center">
		<t-step title="起床">
			<template #icon> &#127774; </template>
		</t-step>
		<t-step title="又亏了">
			<template #icon> &#128201;</template>
		</t-step>
		<t-step title="继续加仓">
			<template #icon> + </template>
		</t-step>
		<t-step title="亏成狗">
			<template #icon> &#128021; </template>
		</t-step>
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
