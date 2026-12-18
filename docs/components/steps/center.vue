<template>
	<div style="margin-bottom: 10px">
		<t-button type="primary" @click="handleNextStep">下一步</t-button>
		当前节点{{ active }}
	</div>

	<t-steps :active="active" align="center">
		<t-step title="第一步" description="打开微信扫一扫" />
		<t-step title="第二步" description="添加好友" />
		<t-step title="第三步" description="选择我的头像" />
		<t-step title="第四步" description="转款1000万" />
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
