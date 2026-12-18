<template>
	<t-pagination :total="300" v-model:current-page="currentPage2" :showJump="true" />
</template>

<script setup>
import { ref } from 'vue'
const currentPage2 = ref(6)
</script>
